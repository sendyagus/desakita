<?php

namespace App\Services;

use App\Models\Destination;
use Illuminate\Support\Collection;

class SpkService
{
    /** @var array<string, string> */
    private const CRITERIA_TYPES = [
        'harga' => 'cost',
        'rating' => 'benefit',
        'fasilitas' => 'benefit',
        'jarak' => 'cost',
        'popularitas' => 'benefit',
    ];

    /** @var array<string, string> */
    private const CRITERIA_LABELS = [
        'harga' => 'Harga Tiket',
        'rating' => 'Rating Pengunjung',
        'fasilitas' => 'Fasilitas',
        'jarak' => 'Jarak Lokasi',
        'popularitas' => 'Popularitas',
    ];

    /**
     * @param  array<string, int>  $userWeights  keys: harga, rating, fasilitas, jarak, popularitas (1-5)
     * @return array<string, mixed>
     */
    public function recommend(array $userWeights, ?string $category = null, ?string $search = null): array
    {
        $criteriaKeys = array_keys(self::CRITERIA_TYPES);

        foreach ($criteriaKeys as $key) {
            if (! isset($userWeights[$key]) || $userWeights[$key] < 1 || $userWeights[$key] > 5) {
                throw new \InvalidArgumentException("Bobot kriteria {$key} harus antara 1 dan 5.");
            }
        }

        $query = Destination::query();

        if ($category && $category !== 'semua') {
            $query->where('category', $category);
        }

        if ($search && trim($search) !== '') {
            $s = trim($search);
            $query->where(function ($q) use ($s) {
                $q->where('name', 'like', "%{$s}%")
                    ->orWhere('description', 'like', "%{$s}%")
                    ->orWhere('location', 'like', "%{$s}%");
            });
        }

        /** @var Collection<int, Destination> $destinations */
        $destinations = $query->get();

        if ($destinations->isEmpty()) {
            return [
                'empty' => true,
                'rankings' => [],
                'calculation' => $this->emptyCalculation($userWeights),
            ];
        }

        $matrix = $destinations->map(fn (Destination $d) => [
            'id' => $d->id,
            'name' => $d->name,
            'location' => $d->location,
            'image' => $d->image,
            'rating' => (float) $d->rating,
            'price' => $d->price,
            'price_value' => (int) $d->price_value,
            'distance_km' => (float) $d->distance_km,
            'facilities' => $d->facilities,
            'facilities_score' => (int) $d->facilities_score,
            'reviews' => (int) $d->reviews,
            'category' => $d->category,
            'values' => [
                'harga' => (float) max(1, $d->price_value),
                'rating' => (float) $d->rating,
                'fasilitas' => (float) $d->facilities_score,
                'jarak' => (float) max(0.1, $d->distance_km),
                'popularitas' => (float) $d->reviews,
            ],
        ])->values()->all();

        $normalizedWeights = $this->normalizeWeights($userWeights);
        $normalizedMatrix = $this->normalizeMatrix($matrix, $criteriaKeys);
        $sawScores = $this->calculateSaw($normalizedMatrix, $normalizedWeights, $criteriaKeys);
        $wpScores = $this->calculateWp($normalizedMatrix, $normalizedWeights, $criteriaKeys);

        $rankings = collect($matrix)->map(function ($row, $index) use ($sawScores, $wpScores) {
            return array_merge($row, [
                'saw_score' => round($sawScores[$index], 6),
                'wp_score' => round($wpScores[$index], 6),
            ]);
        });

        $sawRanking = $rankings->sortByDesc('saw_score')->values();
        $wpRanking = $rankings->sortByDesc('wp_score')->values();

        $combined = $rankings->map(function ($row) use ($sawRanking, $wpRanking) {
            $sawRank = $sawRanking->search(fn ($r) => $r['id'] === $row['id']) + 1;
            $wpRank = $wpRanking->search(fn ($r) => $r['id'] === $row['id']) + 1;
            $combinedRank = ($sawRank + $wpRank) / 2;

            return array_merge($row, [
                'saw_rank' => $sawRank,
                'wp_rank' => $wpRank,
                'combined_rank_score' => round($combinedRank, 4),
            ]);
        })->sortBy('combined_rank_score')->values();

        $finalRankings = $combined->values()->map(function ($item, $idx) {
            return array_merge($item, ['rank' => $idx + 1]);
        });

        return [
            'empty' => false,
            'rankings' => $finalRankings->all(),
            'calculation' => [
                'criteria' => collect($criteriaKeys)->map(fn ($k) => [
                    'key' => $k,
                    'label' => self::CRITERIA_LABELS[$k],
                    'type' => self::CRITERIA_TYPES[$k],
                ])->values()->all(),
                'user_weights' => $userWeights,
                'normalized_weights' => $normalizedWeights,
                'decision_matrix' => collect($matrix)->map(fn ($r) => [
                    'id' => $r['id'],
                    'name' => $r['name'],
                    'values' => $r['values'],
                ])->values()->all(),
                'normalized_matrix_saw' => $normalizedMatrix,
                'saw_scores' => collect($sawScores)->map(fn ($s, $i) => [
                    'id' => $matrix[$i]['id'],
                    'name' => $matrix[$i]['name'],
                    'score' => round($s, 6),
                ])->values()->all(),
                'wp_scores' => collect($wpScores)->map(fn ($s, $i) => [
                    'id' => $matrix[$i]['id'],
                    'name' => $matrix[$i]['name'],
                    'score' => round($s, 6),
                ])->values()->all(),
                'saw_ranking' => $sawRanking->values()->map(fn ($r, $i) => [
                    'rank' => $i + 1,
                    'id' => $r['id'],
                    'name' => $r['name'],
                    'score' => $r['saw_score'],
                ])->all(),
                'wp_ranking' => $wpRanking->values()->map(fn ($r, $i) => [
                    'rank' => $i + 1,
                    'id' => $r['id'],
                    'name' => $r['name'],
                    'score' => $r['wp_score'],
                ])->all(),
            ],
        ];
    }

    /** @param array<string, int> $weights */
    private function normalizeWeights(array $weights): array
    {
        $sum = array_sum($weights);

        return collect($weights)->map(fn ($w) => round($w / $sum, 6))->all();
    }

    /**
     * @param  array<int, array<string, mixed>>  $matrix
     * @param  array<int, string>  $criteriaKeys
     * @return array<int, array<string, float>>
     */
    private function normalizeMatrix(array $matrix, array $criteriaKeys): array
    {
        $normalized = [];

        foreach ($criteriaKeys as $key) {
            $column = array_column(array_column($matrix, 'values'), $key);
            $max = max($column);
            $min = min($column);

            foreach ($matrix as $i => $row) {
                $value = $row['values'][$key];
                if (self::CRITERIA_TYPES[$key] === 'benefit') {
                    $normalized[$i][$key] = $max > 0 ? $value / $max : 0;
                } else {
                    $normalized[$i][$key] = $value > 0 ? $min / $value : 0;
                }
            }
        }

        return $normalized;
    }

    /**
     * @param  array<int, array<string, float>>  $normalizedMatrix
     * @param  array<string, float>  $weights
     * @param  array<int, string>  $criteriaKeys
     * @return array<int, float>
     */
    private function calculateSaw(array $normalizedMatrix, array $weights, array $criteriaKeys): array
    {
        $scores = [];

        foreach ($normalizedMatrix as $i => $row) {
            $sum = 0;
            foreach ($criteriaKeys as $key) {
                $sum += $weights[$key] * $row[$key];
            }
            $scores[$i] = $sum;
        }

        return $scores;
    }

    /**
     * @param  array<int, array<string, float>>  $normalizedMatrix
     * @param  array<string, float>  $weights
     * @param  array<int, string>  $criteriaKeys
     * @return array<int, float>
     */
    private function calculateWp(array $normalizedMatrix, array $weights, array $criteriaKeys): array
    {
        $scores = [];

        foreach ($normalizedMatrix as $i => $row) {
            $product = 1;
            foreach ($criteriaKeys as $key) {
                $product *= pow(max($row[$key], 0.000001), $weights[$key]);
            }
            $scores[$i] = $product;
        }

        return $scores;
    }

    /** @param array<string, int> $userWeights */
    private function emptyCalculation(array $userWeights): array
    {
        return [
            'criteria' => [],
            'user_weights' => $userWeights,
            'normalized_weights' => [],
            'decision_matrix' => [],
            'normalized_matrix_saw' => [],
            'saw_scores' => [],
            'wp_scores' => [],
            'saw_ranking' => [],
            'wp_ranking' => [],
        ];
    }
}

<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Destination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DestinationController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Destination::query();

        $search = trim((string) $request->input('search', ''));
        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%")
                    ->orWhere('location', 'like', "%{$search}%");
            });
        }

        $category = trim((string) $request->input('category', ''));
        if ($category !== '' && $category !== 'semua') {
            $query->where('category', $category);
        }

        $location = trim((string) $request->input('location', ''));
        if ($location !== '' && $location !== 'semua') {
            $query->where('location', 'like', "%{$location}%");
        }

        $sort = (string) $request->input('sort', 'popular');
        match ($sort) {
            'rating' => $query->orderByDesc('rating'),
            'price_low' => $query->orderBy('price'),
            'price_high' => $query->orderByDesc('price'),
            default => $query->orderByDesc('reviews'),
        };

        return response()->json([
            'data' => $query->get(),
        ]);
    }

    public function show(Destination $destination): JsonResponse
    {
        return response()->json([
            'data' => $destination,
        ]);
    }

    public function nearbyLodgings(Destination $destination, Request $request): JsonResponse
    {
        $maxKm = min(10, max(0.1, (float) $request->query('max_km', 10)));

        if ($destination->category === 'penginapan') {
            $attractions = $destination->nearbyAttractions()
                ->where('category', '!=', 'penginapan')
                ->wherePivot('distance_km', '<=', $maxKm)
                ->orderByPivot('distance_km')
                ->get()
                ->map(fn (Destination $d) => $this->formatLodgingRow($d, (float) $d->pivot->distance_km, true));

            return response()->json(['data' => $attractions, 'type' => 'attractions']);
        }

        $lodgings = $destination->nearbyLodgings()
            ->where('category', 'penginapan')
            ->wherePivot('distance_km', '<=', $maxKm)
            ->orderByPivot('distance_km')
            ->get()
            ->map(fn (Destination $l) => $this->formatLodgingRow($l, (float) $l->pivot->distance_km, false));

        return response()->json(['data' => $lodgings, 'type' => 'lodgings']);
    }

    /** @return array<string, mixed> */
    private function formatLodgingRow(Destination $row, float $distanceKm, bool $isAttraction): array
    {
        return [
            'id' => $row->id,
            'name' => $row->name,
            'type' => $isAttraction ? ucfirst($row->category) : ($row->lodging_type ?? 'Penginapan'),
            'image' => $row->image,
            'price' => $row->price,
            'price_per_day_per_person' => (int) $row->price_value,
            'rating' => (float) $row->rating,
            'distance_km' => $distanceKm,
            'distance_label' => number_format($distanceKm, 1, ',', '.').' km dari lokasi',
            'facilities' => $row->facilities ?? [],
            'location' => $row->location,
            'is_attraction' => $isAttraction,
        ];
    }
}

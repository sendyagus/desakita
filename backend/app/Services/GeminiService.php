<?php

namespace App\Services;

use App\Models\Booking;
use App\Models\Destination;
use App\Models\User;
use Illuminate\Support\Facades\Http;

class GeminiService
{
    private const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

    private const SYSTEM_PROMPT = <<<'PROMPT'
Kamu adalah DeKit Bot, asisten AI wisata untuk aplikasi DesaKita (Kemiling & Bandar Lampung).

KEMAMPUAN UTAMA:
1. Merekomendasikan destinasi wisata HANYA dari daftar "KATALOG DESTINASI" di bawah (jangan mengarang tempat baru).
2. Membantu proses BOOKING penginapan: jelaskan langkah, hitung perkiraan biaya, arahkan ke link booking.

FORMAT WAJIB untuk rekomendasi (gunakan persis):
- Tempat wisata: [[wisata:ID|Nama Destinasi]]
- Ajakan booking penginapan: [[booking:ID|Nama Penginapan atau Destinasi]]

Contoh: "Saya rekomendasikan [[wisata:3|Bukit Sakura Kemiling]] dengan rating tinggi."

BOOKING — jelaskan alur ini jika pengguna ingin memesan:
1. Klik link [[booking:ID|nama]] atau buka detail wisata
2. Login/daftar jika belum
3. Pilih penginapan terdekat (maks. 10 km) atau booking langsung jika kategori penginapan
4. Isi tanggal check-in & check-out, jumlah tamu
5. Total = harga per hari per orang × jumlah malam × jumlah orang
6. Bayar → terima struk → menunggu verifikasi admin → setelah disetujui bisa ulasan

Harga di katalog adalah per hari per orang kecuali disebut lain. Untuk penginapan gunakan harga dari katalog penginapan.

Gaya: Bahasa Indonesia ramah, ringkas, bullet jika perlu. Jika data tidak ada di katalog, katakan dan tawarkan alternatif dari katalog.
PROMPT;

    public function chat(array $history, string $userMessage, ?User $user = null): string
    {
        $apiKey = config('services.gemini.api_key');
        if (! $apiKey) {
            throw new \RuntimeException('GEMINI_API_KEY belum dikonfigurasi di backend/.env');
        }

        $systemText = self::SYSTEM_PROMPT."\n\n".$this->buildCatalogContext();
        if ($user) {
            $systemText .= "\n\n".$this->buildUserContext($user);
        }

        $contents = [];
        foreach ($history as $turn) {
            $contents[] = [
                'role' => $turn['role'],
                'parts' => [['text' => $turn['text']]],
            ];
        }
        $contents[] = [
            'role' => 'user',
            'parts' => [['text' => $userMessage]],
        ];

        $response = Http::timeout(60)->post(self::API_URL.'?key='.$apiKey, [
            'systemInstruction' => ['parts' => [['text' => $systemText]]],
            'contents' => $contents,
            'generationConfig' => [
                'temperature' => 0.65,
                'maxOutputTokens' => 1536,
            ],
        ]);

        if (! $response->successful()) {
            $message = $response->json('error.message') ?? 'Gagal memanggil Gemini API';
            throw new \RuntimeException($message);
        }

        $text = $response->json('candidates.0.content.parts.0.text');
        if (! $text) {
            throw new \RuntimeException('Tidak ada respons dari model');
        }

        return trim($text);
    }

    /** @return array<int, array{id: int, name: string}> */
    public function extractRecommendations(string $reply): array
    {
        $items = [];
        if (preg_match_all('/\[\[(?:wisata|booking):(\d+)\|([^\]]+)\]\]/', $reply, $matches, PREG_SET_ORDER)) {
            foreach ($matches as $m) {
                $id = (int) $m[1];
                $items[$id] = ['id' => $id, 'name' => trim($m[2])];
            }
        }

        return array_values($items);
    }

    private function buildCatalogContext(): string
    {
        $destinations = Destination::query()
            ->orderBy('category')
            ->orderByDesc('rating')
            ->get();

        $lines = ["=== KATALOG DESTINASI (ID | nama | kategori | lokasi | harga/hari/orang | rating | jam) ==="];

        foreach ($destinations as $d) {
            $lines[] = sprintf(
                '- ID %d | %s | %s | %s | %s (Rp %s) | ⭐ %s (%d ulasan) | %s',
                $d->id,
                $d->name,
                $d->category.($d->lodging_type ? " ({$d->lodging_type})" : ''),
                $d->location,
                $d->price,
                number_format((int) $d->price_value, 0, ',', '.'),
                $d->rating,
                $d->reviews,
                $d->open_hours
            );
        }

        $lines[] = "\n=== PENGINAPAN TERDEKAT (wisata → penginapan, jarak km) ===";
        $wisataList = $destinations->where('category', '!=', 'penginapan');

        foreach ($wisataList as $wisata) {
            $lodgings = $wisata->nearbyLodgings()
                ->where('category', 'penginapan')
                ->wherePivot('distance_km', '<=', 10)
                ->orderByPivot('distance_km')
                ->limit(5)
                ->get();

            if ($lodgings->isEmpty()) {
                continue;
            }

            $parts = $lodgings->map(fn ($l) => sprintf(
                '[[booking:%d|%s]] (%.1f km, %s/hari/org)',
                $l->id,
                $l->name,
                (float) $l->pivot->distance_km,
                $l->price
            ))->implode('; ');

            $lines[] = "- {$wisata->name} (ID {$wisata->id}): {$parts}";
        }

        return implode("\n", $lines);
    }

    private function buildUserContext(User $user): string
    {
        $bookings = Booking::with('destination:id,name')
            ->where('user_id', $user->id)
            ->where('payment_status', 'paid')
            ->orderByDesc('created_at')
            ->limit(5)
            ->get();

        $lines = [
            '=== PENGGUNA LOGIN ===',
            "Nama: {$user->name}",
            'Bantu booking dengan link [[booking:ID|nama]].',
        ];

        if ($bookings->isEmpty()) {
            $lines[] = 'Belum ada riwayat booking berbayar.';
        } else {
            $lines[] = 'Riwayat booking terbaru:';
            foreach ($bookings as $b) {
                $lines[] = sprintf(
                    '- %s di %s | %s–%s | status: %s | struk: %s',
                    $b->accommodation_name,
                    $b->destination?->name ?? '-',
                    $b->check_in->format('Y-m-d'),
                    $b->check_out->format('Y-m-d'),
                    $b->status,
                    $b->receipt_code ?? '-'
                );
            }
        }

        return implode("\n", $lines);
    }
}

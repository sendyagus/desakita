<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class GeminiService
{
    private const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

    private const SYSTEM_PROMPT = <<<'PROMPT'
Kamu adalah DeKit Bot, asisten AI wisata untuk aplikasi DesaKita.
Fokusmu: wisata di Kemiling, Bandar Lampung, dan sekitarnya (misalnya Bukit Sakura Kemiling, Pantai, Danau Biru Kemiling).
Jawab dalam Bahasa Indonesia yang ramah dan ringkas.
Berikan rekomendasi praktis: lokasi, jam buka jika relevan, estimasi biaya, tips kunjungan, dan aktivitas keluarga.
Jika ditanya hal di luar wisata Lampung, arahkan kembali ke topik wisata lokal dengan sopan.
Jangan mengarang data spesifik (harga/jam) jika tidak yakin—katakan perkiraan umum dan sarankan cek langsung di lokasi.
PROMPT;

    public function chat(array $history, string $userMessage): string
    {
        $apiKey = config('services.gemini.api_key');
        if (! $apiKey) {
            throw new \RuntimeException('GEMINI_API_KEY belum dikonfigurasi di backend/.env');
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
            'systemInstruction' => ['parts' => [['text' => self::SYSTEM_PROMPT]]],
            'contents' => $contents,
            'generationConfig' => [
                'temperature' => 0.7,
                'maxOutputTokens' => 1024,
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
}

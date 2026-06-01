<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\SpkService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SpkController extends Controller
{
    public function __construct(private SpkService $spk) {}

    public function recommend(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'weights.harga' => ['required', 'integer', 'min:1', 'max:5'],
            'weights.rating' => ['required', 'integer', 'min:1', 'max:5'],
            'weights.fasilitas' => ['required', 'integer', 'min:1', 'max:5'],
            'weights.jarak' => ['required', 'integer', 'min:1', 'max:5'],
            'weights.popularitas' => ['required', 'integer', 'min:1', 'max:5'],
            'category' => ['nullable', 'string'],
            'search' => ['nullable', 'string'],
        ]);

        try {
            $result = $this->spk->recommend(
                $validated['weights'],
                $validated['category'] ?? null,
                $validated['search'] ?? null
            );

            return response()->json($result);
        } catch (\InvalidArgumentException $e) {
            return response()->json(['message' => $e->getMessage()], 422);
        }
    }
}

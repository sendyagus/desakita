<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\GeminiService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ChatController extends Controller
{
    public function __construct(private GeminiService $gemini) {}

    public function send(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'message' => ['required', 'string', 'max:4000'],
            'history' => ['nullable', 'array'],
            'history.*.role' => ['required', 'in:user,model'],
            'history.*.text' => ['required', 'string', 'max:4000'],
        ]);

        try {
            $user = $request->user('sanctum');
            $reply = $this->gemini->chat(
                $validated['history'] ?? [],
                $validated['message'],
                $user
            );

            return response()->json([
                'reply' => $reply,
                'recommendations' => $this->gemini->extractRecommendations($reply),
            ]);
        } catch (\Throwable $e) {
            return response()->json([
                'message' => $e->getMessage(),
            ], 502);
        }
    }
}

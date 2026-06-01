<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Destination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DestinationAdminController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => Destination::orderByDesc('id')->get(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $this->validated($request);
        $destination = Destination::create([
            ...$validated,
            'rating' => 0,
            'reviews' => 0,
        ]);

        return response()->json(['data' => $destination], 201);
    }

    public function update(Request $request, Destination $destination): JsonResponse
    {
        $destination->update($this->validated($request));

        return response()->json(['data' => $destination->fresh()]);
    }

    public function destroy(Destination $destination): JsonResponse
    {
        $destination->delete();

        return response()->json(['message' => 'Destinasi dihapus']);
    }

    private function validated(Request $request): array
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'full_description' => ['nullable', 'string'],
            'image' => ['required', 'string', 'max:2048'],
            'location' => ['required', 'string', 'max:255'],
            'maps_url' => ['nullable', 'string', 'max:2048'],
            'category' => ['required', 'string', 'max:100'],
            'lodging_type' => ['nullable', 'string', 'max:50'],
            'price' => ['required', 'string', 'max:50'],
            'price_value' => ['required', 'integer', 'min:0'],
            'distance_km' => ['required', 'numeric', 'min:0'],
            'facilities_score' => ['required', 'integer', 'min:1', 'max:5'],
            'facilities' => ['required', 'array'],
            'facilities.*' => ['string'],
            'open_hours' => ['required', 'string', 'max:50'],
            'gallery' => ['nullable', 'array'],
            'gallery.*' => ['url'],
        ]);

        if (! isset($data['price_value']) && isset($data['price'])) {
            $data['price_value'] = (int) preg_replace('/\D/', '', $data['price']);
        }

        return $data;
    }
}

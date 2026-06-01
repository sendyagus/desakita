<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Destination;
use App\Models\DestinationReview;
use Illuminate\Http\JsonResponse;

class DestinationReviewAdminController extends Controller
{
    public function index(Destination $destination): JsonResponse
    {
        $reviews = DestinationReview::with('user:id,name,email')
            ->where('destination_id', $destination->id)
            ->orderByDesc('created_at')
            ->get();

        return response()->json([
            'data' => $reviews,
            'stats' => [
                'rating' => (float) $destination->rating,
                'reviews' => (int) $destination->reviews,
            ],
        ]);
    }
}

<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Destination;
use App\Models\DestinationReview;
use App\Services\DestinationReviewStatsService;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function __construct(
        private DestinationReviewStatsService $statsService
    ) {}

    public function index(Destination $destination): JsonResponse
    {
        $reviews = DestinationReview::with('user:id,name')
            ->where('destination_id', $destination->id)
            ->orderByDesc('created_at')
            ->get();

        return response()->json(['data' => $reviews]);
    }

    public function reviewable(Request $request): JsonResponse
    {
        $today = Carbon::today();

        $bookings = Booking::with(['destination:id,name,image'])
            ->where('user_id', $request->user()->id)
            ->where('status', 'approved')
            ->where('payment_status', 'paid')
            ->whereDate('check_out', '<=', $today)
            ->whereDoesntHave('review')
            ->orderByDesc('check_out')
            ->get();

        return response()->json(['data' => $bookings]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'booking_id' => ['required', 'exists:bookings,id'],
            'rating' => ['required', 'integer', 'min:1', 'max:5'],
            'comment' => ['required', 'string', 'min:10', 'max:2000'],
        ]);

        $booking = Booking::where('id', $validated['booking_id'])
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        if ($booking->status !== 'approved') {
            return response()->json(['message' => 'Booking belum disetujui admin'], 422);
        }

        if (Carbon::parse($booking->check_out)->startOfDay()->gt(Carbon::today())) {
            return response()->json(['message' => 'Ulasan dapat diberikan setelah tanggal check-out'], 422);
        }

        if (DestinationReview::where('booking_id', $booking->id)->exists()) {
            return response()->json(['message' => 'Anda sudah memberikan ulasan untuk booking ini'], 422);
        }

        $review = DestinationReview::create([
            'user_id' => $request->user()->id,
            'destination_id' => $booking->destination_id,
            'booking_id' => $booking->id,
            'rating' => $validated['rating'],
            'comment' => $validated['comment'],
        ]);

        $this->statsService->sync($booking->destination);

        $review->load('user:id,name', 'destination:id,name');

        return response()->json(['data' => $review], 201);
    }
}

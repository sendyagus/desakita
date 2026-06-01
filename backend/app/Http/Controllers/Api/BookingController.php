<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BookingController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $bookings = Booking::with(['destination:id,name,image,location'])
            ->where('user_id', $request->user()->id)
            ->where('payment_status', 'paid')
            ->orderByDesc('created_at')
            ->get();

        return response()->json(['data' => $bookings]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'destination_id' => ['required', 'exists:destinations,id'],
            'accommodation_name' => ['required', 'string', 'max:255'],
            'accommodation_type' => ['nullable', 'string', 'max:100'],
            'price_per_day_per_person' => ['required', 'integer', 'min:1'],
            'guest_name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:30'],
            'check_in' => ['required', 'date', 'after_or_equal:today'],
            'check_out' => ['required', 'date', 'after:check_in'],
            'guests_count' => ['required', 'integer', 'min:1', 'max:20'],
            'confirm_payment' => ['required', 'boolean', 'accepted'],
        ]);

        $checkIn = Carbon::parse($validated['check_in'])->startOfDay();
        $checkOut = Carbon::parse($validated['check_out'])->startOfDay();
        $nights = max(1, $checkIn->diffInDays($checkOut));
        $total = $validated['price_per_day_per_person'] * $nights * $validated['guests_count'];

        $booking = Booking::create([
            'user_id' => $request->user()->id,
            'destination_id' => $validated['destination_id'],
            'accommodation_name' => $validated['accommodation_name'],
            'accommodation_type' => $validated['accommodation_type'] ?? null,
            'guest_name' => $validated['guest_name'],
            'phone' => $validated['phone'],
            'check_in' => $validated['check_in'],
            'check_out' => $validated['check_out'],
            'guests_count' => $validated['guests_count'],
            'nights' => $nights,
            'price_per_day_per_person' => $validated['price_per_day_per_person'],
            'total_amount' => $total,
            'price_display' => 'Rp '.number_format($total, 0, ',', '.'),
            'payment_status' => 'paid',
            'receipt_code' => 'DSK-'.strtoupper(Str::random(8)),
            'status' => 'pending',
        ]);

        $booking->load('destination:id,name,image,location');

        return response()->json(['data' => $booking], 201);
    }

    public function show(Request $request, Booking $booking): JsonResponse
    {
        if ($booking->user_id !== $request->user()->id) {
            abort(403);
        }

        $booking->load('destination:id,name,image,location');

        return response()->json(['data' => $booking]);
    }
}

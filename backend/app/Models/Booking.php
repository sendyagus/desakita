<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Booking extends Model
{
    protected $fillable = [
        'user_id',
        'destination_id',
        'accommodation_name',
        'accommodation_type',
        'price_display',
        'guest_name',
        'phone',
        'check_in',
        'check_out',
        'guests_count',
        'nights',
        'price_per_day_per_person',
        'total_amount',
        'payment_status',
        'receipt_code',
        'status',
        'admin_note',
    ];

    protected function casts(): array
    {
        return [
            'check_in' => 'date',
            'check_out' => 'date',
            'guests_count' => 'integer',
            'nights' => 'integer',
            'price_per_day_per_person' => 'integer',
            'total_amount' => 'integer',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function destination(): BelongsTo
    {
        return $this->belongsTo(Destination::class);
    }

    public function review(): HasOne
    {
        return $this->hasOne(DestinationReview::class);
    }
}

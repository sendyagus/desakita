<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DestinationNearbyLodging extends Model
{
    protected $fillable = [
        'destination_id',
        'lodging_id',
        'distance_km',
    ];

    protected function casts(): array
    {
        return [
            'distance_km' => 'float',
        ];
    }

    public function destination(): BelongsTo
    {
        return $this->belongsTo(Destination::class, 'destination_id');
    }

    public function lodging(): BelongsTo
    {
        return $this->belongsTo(Destination::class, 'lodging_id');
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Destination extends Model
{
    protected $fillable = [
        'name',
        'description',
        'full_description',
        'image',
        'location',
        'maps_url',
        'category',
        'lodging_type',
        'rating',
        'reviews',
        'price',
        'price_value',
        'distance_km',
        'facilities_score',
        'facilities',
        'open_hours',
        'gallery',
    ];

    protected function casts(): array
    {
        return [
            'rating' => 'float',
            'reviews' => 'integer',
            'price_value' => 'integer',
            'distance_km' => 'float',
            'facilities_score' => 'integer',
            'facilities' => 'array',
            'gallery' => 'array',
        ];
    }

    public function destinationReviews(): HasMany
    {
        return $this->hasMany(DestinationReview::class);
    }

    /** Penginapan terdekat dari destinasi wisata (max jarak di query) */
    public function nearbyLodgings(): BelongsToMany
    {
        return $this->belongsToMany(
            Destination::class,
            'destination_nearby_lodgings',
            'destination_id',
            'lodging_id'
        )->withPivot('distance_km')->withTimestamps();
    }

    /** Destinasi wisata terdekat dari penginapan */
    public function nearbyAttractions(): BelongsToMany
    {
        return $this->belongsToMany(
            Destination::class,
            'destination_nearby_lodgings',
            'lodging_id',
            'destination_id'
        )->withPivot('distance_km')->withTimestamps();
    }
}

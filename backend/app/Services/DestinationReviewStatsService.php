<?php

namespace App\Services;

use App\Models\Destination;
use App\Models\DestinationReview;

class DestinationReviewStatsService
{
    public function sync(Destination $destination): void
    {
        $stats = DestinationReview::query()
            ->where('destination_id', $destination->id)
            ->selectRaw('COALESCE(AVG(rating), 0) as avg_rating, COUNT(*) as review_count')
            ->first();

        $destination->update([
            'rating' => round((float) ($stats->avg_rating ?? 0), 1),
            'reviews' => (int) ($stats->review_count ?? 0),
        ]);
    }
}

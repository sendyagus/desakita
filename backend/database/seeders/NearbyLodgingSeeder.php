<?php

namespace Database\Seeders;

use App\Models\Destination;
use App\Models\DestinationNearbyLodging;
use Illuminate\Database\Seeder;

class NearbyLodgingSeeder extends Seeder
{
    public function run(): void
    {
        $lodgings = [
            [
                'name' => 'Hotel Bukit Raya',
                'description' => 'Hotel nyaman dekat destinasi wisata Kemiling dengan fasilitas lengkap.',
                'image' => 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop',
                'location' => 'Kemiling, Bandar Lampung',
                'category' => 'penginapan',
                'lodging_type' => 'Hotel',
                'rating' => 4.5,
                'reviews' => 89,
                'price' => 'Rp 350.000',
                'price_value' => 350000,
                'distance_km' => 2.0,
                'facilities_score' => 5,
                'facilities' => ['WiFi', 'AC', 'Breakfast', 'Pool'],
                'open_hours' => '24 jam',
            ],
            [
                'name' => 'Villa Kemiling View',
                'description' => 'Villa dengan pemandangan bukit, cocok untuk keluarga.',
                'image' => 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&auto=format&fit=crop',
                'location' => 'Kemiling, Bandar Lampung',
                'category' => 'penginapan',
                'lodging_type' => 'Villa',
                'rating' => 4.8,
                'reviews' => 56,
                'price' => 'Rp 800.000',
                'price_value' => 800000,
                'distance_km' => 3.0,
                'facilities_score' => 5,
                'facilities' => ['WiFi', 'Kitchen', 'BBQ', 'Garden'],
                'open_hours' => '24 jam',
            ],
            [
                'name' => 'Homestay Sakura',
                'description' => 'Homestay ramah dengan harga terjangkau.',
                'image' => 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&auto=format&fit=crop',
                'location' => 'Kemiling, Bandar Lampung',
                'category' => 'penginapan',
                'lodging_type' => 'Homestay',
                'rating' => 4.3,
                'reviews' => 42,
                'price' => 'Rp 200.000',
                'price_value' => 200000,
                'distance_km' => 4.0,
                'facilities_score' => 3,
                'facilities' => ['WiFi', 'Breakfast', 'Parking'],
                'open_hours' => '24 jam',
            ],
            [
                'name' => 'Resort Puncak Indah',
                'description' => 'Resort premium dengan spa dan restoran.',
                'image' => 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&auto=format&fit=crop',
                'location' => 'Kemiling, Bandar Lampung',
                'category' => 'penginapan',
                'lodging_type' => 'Resort',
                'rating' => 4.9,
                'reviews' => 120,
                'price' => 'Rp 1.200.000',
                'price_value' => 1200000,
                'distance_km' => 5.0,
                'facilities_score' => 5,
                'facilities' => ['WiFi', 'AC', 'Pool', 'Spa', 'Restaurant'],
                'open_hours' => '24 jam',
            ],
        ];

        $lodgingModels = [];
        foreach ($lodgings as $data) {
            $lodgingType = $data['lodging_type'];
            unset($data['lodging_type']);
            $model = Destination::updateOrCreate(
                ['name' => $data['name']],
                array_merge($data, ['lodging_type' => $lodgingType])
            );
            $lodgingModels[$model->name] = $model;
        }

        $links = [
            ['Bukit Sakura Kemiling', 'Hotel Bukit Raya', 2.5],
            ['Bukit Sakura Kemiling', 'Villa Kemiling View', 1.8],
            ['Bukit Sakura Kemiling', 'Homestay Sakura', 3.2],
            ['Pasar Kuliner Kemiling', 'Hotel Bukit Raya', 2.0],
            ['Pasar Kuliner Kemiling', 'Homestay Sakura', 4.5],
            ['Pasar Kuliner Kemiling', 'Resort Puncak Indah', 5.5],
            ['Pantai Indah Kemiling', 'Hotel Bukit Raya', 4.0],
            ['Pantai Indah Kemiling', 'Villa Kemiling View', 6.2],
            ['Danau Biru Kemiling', 'Homestay Sakura', 5.0],
            ['Danau Biru Kemiling', 'Resort Puncak Indah', 8.5],
            ['Bukit Sakura Kemiling', 'Resort Puncak Indah', 4.0],
        ];

        foreach ($links as [$destName, $lodgingName, $km]) {
            $dest = Destination::where('name', $destName)->first();
            $lodging = $lodgingModels[$lodgingName] ?? Destination::where('name', $lodgingName)->first();
            if ($dest && $lodging && $km <= 10) {
                DestinationNearbyLodging::updateOrCreate(
                    [
                        'destination_id' => $dest->id,
                        'lodging_id' => $lodging->id,
                    ],
                    ['distance_km' => $km]
                );
            }
        }
    }
}

<?php

namespace Database\Seeders;

use App\Models\Destination;
use Illuminate\Database\Seeder;

class DestinationSeeder extends Seeder
{
    public function run(): void
    {
        $destinations = [
            [
                'name' => 'Pantai Indah Kemiling',
                'description' => 'Pantai dengan pemandangan sunset yang menakjubkan dan pasir putih yang bersih.',
                'image' => 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&auto=format&fit=crop',
                'location' => 'Kemiling, Bandar Lampung',
                'category' => 'pantai',
                'rating' => 4.8,
                'reviews' => 245,
                'price' => 'Rp 25.000',
                'price_value' => 25000,
                'distance_km' => 8.5,
                'facilities_score' => 4,
                'facilities' => ['Parkir', 'Toilet', 'Mushola', 'Warung Makan'],
                'open_hours' => '06:00 - 18:00',
            ],
            [
                'name' => 'Danau Biru Kemiling',
                'description' => 'Danau dengan air biru kristal yang menenangkan. Aktivitas perahu dan memancing tersedia.',
                'image' => 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&auto=format&fit=crop',
                'location' => 'Kemiling, Bandar Lampung',
                'category' => 'danau',
                'rating' => 4.8,
                'reviews' => 178,
                'price' => 'Rp 20.000',
                'price_value' => 20000,
                'distance_km' => 12.0,
                'facilities_score' => 4,
                'facilities' => ['Perahu', 'Pemancingan', 'Parkir', 'Cafe'],
                'open_hours' => '06:00 - 18:00',
            ],
            [
                'name' => 'Bukit Sakura Kemiling',
                'description' => 'Bukit dengan pemandangan kota yang spektakuler. Spot sunset terbaik di Kemiling.',
                'full_description' => 'Bukit Sakura Kemiling merupakan destinasi wisata favorit di Bandar Lampung dengan panorama kota yang memukau dari ketinggian.',
                'image' => 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop',
                'location' => 'Kemiling, Bandar Lampung',
                'category' => 'gunung',
                'rating' => 4.9,
                'reviews' => 312,
                'price' => 'Rp 15.000',
                'price_value' => 15000,
                'distance_km' => 5.2,
                'facilities_score' => 5,
                'facilities' => ['Viewing Deck', 'Cafe', 'Parkir', 'Toilet'],
                'open_hours' => '05:00 - 19:00',
                'gallery' => [
                    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
                    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
                ],
            ],
            [
                'name' => 'Pantai Mutun',
                'description' => 'Pantai dengan ombak tenang, cocok untuk berenang dan snorkeling.',
                'image' => 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&auto=format&fit=crop',
                'location' => 'Bandar Lampung',
                'category' => 'pantai',
                'rating' => 4.7,
                'reviews' => 198,
                'price' => 'Rp 10.000',
                'price_value' => 10000,
                'distance_km' => 18.0,
                'facilities_score' => 3,
                'facilities' => ['Parkir', 'Toilet', 'Penyewaan Snorkel'],
                'open_hours' => '06:00 - 17:00',
            ],
            [
                'name' => 'Museum Lampung',
                'description' => 'Edukasi sejarah dan budaya Lampung dengan koleksi artefak autentik.',
                'image' => 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&auto=format&fit=crop',
                'location' => 'Bandar Lampung',
                'category' => 'edukasi',
                'rating' => 4.6,
                'reviews' => 142,
                'price' => 'Rp 12.000',
                'price_value' => 12000,
                'distance_km' => 15.0,
                'facilities_score' => 4,
                'facilities' => ['Guide', 'Perpustakaan', 'Toilet', 'Parkir'],
                'open_hours' => '08:00 - 16:00',
            ],
            [
                'name' => 'Kampung Adat Lampung',
                'description' => 'Pengalaman budaya tradisional Lampung dengan tarian dan kerajinan lokal.',
                'image' => 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&auto=format&fit=crop',
                'location' => 'Lampung',
                'category' => 'budaya',
                'rating' => 4.5,
                'reviews' => 165,
                'price' => 'Rp 18.000',
                'price_value' => 18000,
                'distance_km' => 22.0,
                'facilities_score' => 3,
                'facilities' => ['Workshop', 'Panggung Budaya', 'Toko Souvenir'],
                'open_hours' => '09:00 - 17:00',
            ],
            [
                'name' => 'Pasar Kuliner Kemiling',
                'description' => 'Destinasi kuliner khas Lampung dengan sate ikan dan seruit.',
                'image' => 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop',
                'location' => 'Kemiling, Bandar Lampung',
                'category' => 'kuliner',
                'rating' => 4.7,
                'reviews' => 289,
                'price' => 'Rp 5.000',
                'price_value' => 5000,
                'distance_km' => 6.0,
                'facilities_score' => 3,
                'facilities' => ['Food Court', 'Parkir', 'Area Duduk'],
                'open_hours' => '16:00 - 22:00',
            ],
            [
                'name' => 'Hutan Pinus Asri',
                'description' => 'Hutan pinus yang sejuk dan instagramable dengan spot foto unik.',
                'image' => 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&auto=format&fit=crop',
                'location' => 'Lampung',
                'category' => 'gunung',
                'rating' => 4.5,
                'reviews' => 267,
                'price' => 'Rp 10.000',
                'price_value' => 10000,
                'distance_km' => 25.0,
                'facilities_score' => 3,
                'facilities' => ['Spot Foto', 'Parkir', 'Toilet', 'Warung'],
                'open_hours' => '07:00 - 17:00',
            ],
        ];

        foreach ($destinations as $destination) {
            Destination::updateOrCreate(
                ['name' => $destination['name']],
                $destination
            );
        }
    }
}

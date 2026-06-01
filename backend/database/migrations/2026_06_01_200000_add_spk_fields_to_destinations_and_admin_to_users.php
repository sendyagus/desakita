<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->boolean('is_admin')->default(false)->after('password');
        });

        Schema::table('destinations', function (Blueprint $table) {
            $table->unsignedInteger('price_value')->default(0)->after('price');
            $table->decimal('distance_km', 8, 2)->default(0)->after('price_value');
            $table->unsignedTinyInteger('facilities_score')->default(3)->after('distance_km');
        });
    }

    public function down(): void
    {
        Schema::table('destinations', function (Blueprint $table) {
            $table->dropColumn(['price_value', 'distance_km', 'facilities_score']);
        });

        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn('is_admin');
        });
    }
};

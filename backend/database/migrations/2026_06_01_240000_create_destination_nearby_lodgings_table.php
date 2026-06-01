<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('destination_nearby_lodgings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('destination_id')->constrained()->cascadeOnDelete();
            $table->foreignId('lodging_id')->constrained('destinations')->cascadeOnDelete();
            $table->decimal('distance_km', 5, 2);
            $table->timestamps();

            $table->unique(['destination_id', 'lodging_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('destination_nearby_lodgings');
    }
};

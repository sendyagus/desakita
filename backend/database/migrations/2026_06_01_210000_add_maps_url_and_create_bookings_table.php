<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('destinations', function (Blueprint $table) {
            $table->string('maps_url', 2048)->nullable()->after('location');
        });

        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('destination_id')->constrained()->cascadeOnDelete();
            $table->string('accommodation_name');
            $table->string('accommodation_type')->nullable();
            $table->string('price_display')->nullable();
            $table->string('guest_name');
            $table->string('phone', 30);
            $table->date('check_in');
            $table->date('check_out');
            $table->unsignedTinyInteger('guests_count')->default(1);
            $table->enum('status', ['pending', 'approved', 'rejected'])->default('pending');
            $table->text('admin_note')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bookings');

        Schema::table('destinations', function (Blueprint $table) {
            $table->dropColumn('maps_url');
        });
    }
};

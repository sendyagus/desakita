<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('bookings', function (Blueprint $table) {
            $table->unsignedSmallInteger('nights')->default(1)->after('guests_count');
            $table->unsignedInteger('price_per_day_per_person')->default(0)->after('nights');
            $table->unsignedInteger('total_amount')->default(0)->after('price_per_day_per_person');
            $table->enum('payment_status', ['unpaid', 'paid'])->default('unpaid')->after('total_amount');
            $table->string('receipt_code', 32)->nullable()->unique()->after('payment_status');
        });
    }

    public function down(): void
    {
        Schema::table('bookings', function (Blueprint $table) {
            $table->dropColumn([
                'nights',
                'price_per_day_per_person',
                'total_amount',
                'payment_status',
                'receipt_code',
            ]);
        });
    }
};

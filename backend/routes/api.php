<?php

use App\Http\Controllers\Api\Admin\BookingAdminController;
use App\Http\Controllers\Api\Admin\DestinationAdminController;
use App\Http\Controllers\Api\Admin\DestinationReviewAdminController;
use App\Http\Controllers\Api\Admin\ImageUploadController;
use App\Http\Controllers\Api\Admin\ReportAdminController;
use App\Http\Controllers\Api\Admin\UserAdminController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\ChatController;
use App\Http\Controllers\Api\DestinationController;
use App\Http\Controllers\Api\ReviewController;
use App\Http\Controllers\Api\SpkController;
use Illuminate\Support\Facades\Route;

Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

Route::get('/destinations', [DestinationController::class, 'index']);
Route::get('/destinations/{destination}', [DestinationController::class, 'show']);
Route::get('/destinations/{destination}/nearby-lodgings', [DestinationController::class, 'nearbyLodgings']);
Route::get('/destinations/{destination}/reviews', [ReviewController::class, 'index']);

Route::post('/chat', [ChatController::class, 'send']);
Route::post('/spk/recommend', [SpkController::class, 'recommend']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    Route::get('/bookings', [BookingController::class, 'index']);
    Route::post('/bookings', [BookingController::class, 'store']);
    Route::get('/bookings/{booking}', [BookingController::class, 'show']);

    Route::get('/reviews/reviewable', [ReviewController::class, 'reviewable']);
    Route::post('/reviews', [ReviewController::class, 'store']);

    Route::middleware('admin')->prefix('admin')->group(function () {
        Route::post('/upload-image', [ImageUploadController::class, 'store']);
        Route::get('/destinations', [DestinationAdminController::class, 'index']);
        Route::post('/destinations', [DestinationAdminController::class, 'store']);
        Route::put('/destinations/{destination}', [DestinationAdminController::class, 'update']);
        Route::delete('/destinations/{destination}', [DestinationAdminController::class, 'destroy']);
        Route::get('/destinations/{destination}/reviews', [DestinationReviewAdminController::class, 'index']);

        Route::get('/bookings', [BookingAdminController::class, 'index']);
        Route::put('/bookings/{booking}', [BookingAdminController::class, 'update']);

        Route::get('/users', [UserAdminController::class, 'index']);
        Route::post('/users', [UserAdminController::class, 'store']);
        Route::put('/users/{user}', [UserAdminController::class, 'update']);
        Route::delete('/users/{user}', [UserAdminController::class, 'destroy']);

        Route::get('/reports', [ReportAdminController::class, 'index']);
    });
});

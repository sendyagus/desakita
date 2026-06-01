<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ImageUploadController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'image' => ['required', 'image', 'max:5120'],
        ]);

        $file = $request->file('image');
        $name = Str::uuid().'.'.$file->getClientOriginalExtension();
        $path = $file->storeAs('destinations', $name, 'public');

        // Path relatif agar frontend bisa resolve lewat proxy / VITE_API_ORIGIN
        $publicPath = '/storage/'.$path;

        return response()->json([
            'url' => $publicPath,
            'path' => $path,
            'full_url' => url($publicPath),
        ]);
    }
}

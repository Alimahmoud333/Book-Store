<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Rating;
use Illuminate\Http\Request;

class RatingsController extends Controller
{
    public function index()
    {
        $ratings = Rating::with(['user', 'book', 'order'])
            ->latest()
            ->paginate(10);

        return response()->json($ratings);
    }

    public function show($id)
    {
        $rating = Rating::with(['user', 'book', 'order'])
            ->findOrFail($id);

        return response()->json($rating);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'rating' => 'nullable|integer|min:1|max:5',
            'comment' => 'nullable|string|max:1000',
        ]);

        $rating = Rating::findOrFail($id);
        $rating->update($request->only(['rating', 'comment']));

        return response()->json([
            'status' => true,
            'message' => 'Rating updated successfully',
            'rating' => $rating
        ]);
    }

    public function destroy($id)
    {
        $rating = Rating::findOrFail($id);
        $rating->delete();

        return response()->json([
            'status' => true,
            'message' => 'Rating deleted successfully'
        ]);
    }
}
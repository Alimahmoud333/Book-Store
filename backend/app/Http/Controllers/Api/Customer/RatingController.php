<?php

namespace App\Http\Controllers\Api\Customer;

use App\Http\Controllers\Controller;
use App\Models\Rating;
use Illuminate\Http\Request;

class RatingController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | ALL USER RATINGS
    |--------------------------------------------------------------------------
    */

    public function index()
    {
        $ratings = auth()->user()
            ->ratings()
            ->with([
                'book',
                'order'
            ])
            ->latest()
            ->paginate(10);

        return response()->json($ratings);
    }

    /*
    |--------------------------------------------------------------------------
    | STORE RATING
    |--------------------------------------------------------------------------
    */

    public function store(Request $request)
    {
        $validated = $request->validate([

            'book_id' => 'required|exists:books,id',

            'order_id' => 'required|exists:orders,id',

            'rating' => 'required|integer|min:1|max:5',

            'comment' => 'nullable|string|max:1000'
        ]);

        $user = auth()->user();

        // Check Delivered Order

        $order = $user->orders()
            ->where('id', $validated['order_id'])
            ->where('status', 'delivered')
            ->first();

        if (!$order) {

            return response()->json([

                'status' => false,

                'message' => 'You can rate only delivered orders'

            ], 400);
        }

        // Prevent Duplicate Rating

        $exists = Rating::where('user_id', $user->id)
            ->where('book_id', $validated['book_id'])
            ->where('order_id', $validated['order_id'])
            ->exists();

        if ($exists) {

            return response()->json([

                'status' => false,

                'message' => 'You already rated this book'

            ], 400);
        }

        $rating = Rating::create([

            'user_id' => $user->id,

            'book_id' => $validated['book_id'],

            'order_id' => $validated['order_id'],

            'rating' => $validated['rating'],

            'comment' => $validated['comment'] ?? null
        ]);

        return response()->json([

            'status' => true,

            'message' => 'Rating added successfully',

            'rating' => $rating->load([
                'book',
                'user'
            ])

        ], 201);
    }

    /*
    |--------------------------------------------------------------------------
    | UPDATE RATING
    |--------------------------------------------------------------------------
    */

    public function update(Request $request, $id)
    {
        $rating = auth()->user()
            ->ratings()
            ->findOrFail($id);

        $validated = $request->validate([

            'rating' => 'sometimes|integer|min:1|max:5',

            'comment' => 'nullable|string|max:1000'
        ]);

        $rating->update($validated);

        return response()->json([

            'status' => true,

            'message' => 'Rating updated successfully',

            'rating' => $rating
        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | DELETE RATING
    |--------------------------------------------------------------------------
    */

    public function destroy($id)
    {
        $rating = auth()->user()
            ->ratings()
            ->findOrFail($id);

        $rating->delete();

        return response()->json([

            'status' => true,

            'message' => 'Rating deleted successfully'
        ]);
    }
}
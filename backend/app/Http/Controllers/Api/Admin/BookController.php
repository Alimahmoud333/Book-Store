<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Book;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class BookController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | GET ALL BOOKS
    |--------------------------------------------------------------------------
    */

    public function index()
    {
        $books = Book::with([
            'author',
            'category',
            'ratings'
        ])
        ->latest()
        ->paginate(10);

        return response()->json($books);
    }

    /*
    |--------------------------------------------------------------------------
    | CREATE BOOK
    |--------------------------------------------------------------------------
    */

    public function store(Request $request)
    {
        $validated = $request->validate([

            'title' => 'required|string|max:255',

            'description' => 'required|string',

            'price' => 'required|numeric|min:1',

            'stock' => 'required|integer|min:0',

            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',

            'author_id' => 'required|exists:authors,id',

            'category_id' => 'required|exists:categories,id'
        ]);

        if ($request->hasFile('image')) {

            $validated['image'] = $request
                ->file('image')
                ->store('books', 'public');
        }

        $book = Book::create($validated);

        return response()->json([

            'status' => true,

            'message' => 'Book created successfully',

            'book' => $book

        ], 201);
    }

    /*
    |--------------------------------------------------------------------------
    | SHOW BOOK
    |--------------------------------------------------------------------------
    */

    public function show($id)
    {
        $book = Book::with([
            'author',
            'category',
            'ratings.user'
        ])->findOrFail($id);

        return response()->json($book);
    }

    /*
    |--------------------------------------------------------------------------
    | UPDATE BOOK
    |--------------------------------------------------------------------------
    */

    public function update(Request $request, $id)
    {
        $book = Book::findOrFail($id);

        $validated = $request->validate([

            'title' => 'sometimes|string|max:255',

            'description' => 'sometimes|string',

            'price' => 'sometimes|numeric|min:1',

            'stock' => 'sometimes|integer|min:0',

            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',

            'author_id' => 'sometimes|exists:authors,id',

            'category_id' => 'sometimes|exists:categories,id'
        ]);

        if ($request->hasFile('image')) {

            if ($book->image) {

                Storage::disk('public')
                    ->delete($book->image);
            }

            $validated['image'] = $request
                ->file('image')
                ->store('books', 'public');
        }

        $book->update($validated);

        return response()->json([

            'status' => true,

            'message' => 'Book updated successfully',

            'book' => $book->fresh()

        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | DELETE BOOK
    |--------------------------------------------------------------------------
    */

    public function destroy($id)
    {
        $book = Book::findOrFail($id);

        if ($book->image) {

            Storage::disk('public')
                ->delete($book->image);
        }

        $book->delete();

        return response()->json([

            'status' => true,

            'message' => 'Book deleted successfully'
        ]);
    }
}
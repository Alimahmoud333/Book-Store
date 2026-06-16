<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Author;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AuthorController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | GET ALL AUTHORS
    |--------------------------------------------------------------------------
    */

    public function index()
    {
        $authors = Author::with('books')
            ->latest()
            ->paginate(10);

        return response()->json($authors);
    }

    /*
    |--------------------------------------------------------------------------
    | CREATE AUTHOR
    |--------------------------------------------------------------------------
    */

    public function store(Request $request)
    {
        $validated = $request->validate([

            'name' => 'required|regex:/^[A-Za-z ]+$/',

            'birthdate' => 'nullable|date',

            'deathdate' => 'nullable|date',

            'age' => 'nullable|integer|min:1',

            'bio' => 'nullable|string',

            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048'
        ]);

        if ($request->hasFile('image')) {

            $validated['image'] = $request
                ->file('image')
                ->store('authors', 'public');
        }

        $author = Author::create($validated);

        return response()->json([

            'status' => true,

            'message' => 'Author created successfully',

            'author' => $author

        ], 201);
    }

    /*
    |--------------------------------------------------------------------------
    | SHOW AUTHOR
    |--------------------------------------------------------------------------
    */

    public function show($id)
    {
        $author = Author::with('books')
            ->findOrFail($id);

        return response()->json($author);
    }

    /*
    |--------------------------------------------------------------------------
    | UPDATE AUTHOR
    |--------------------------------------------------------------------------
    */

    public function update(Request $request, $id)
    {
        $author = Author::findOrFail($id);

        $validated = $request->validate([

            'name' => 'sometimes|regex:/^[A-Za-z ]+$/',

            'birthdate' => 'nullable|date',

            'deathdate' => 'nullable|date',

            'age' => 'nullable|integer|min:1',

            'bio' => 'nullable|string',

            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048'
        ]);

        if ($request->hasFile('image')) {

            if ($author->image) {

                Storage::disk('public')
                    ->delete($author->image);
            }

            $validated['image'] = $request
                ->file('image')
                ->store('authors', 'public');
        }

        $author->update($validated);

        return response()->json([

            'status' => true,

            'message' => 'Author updated successfully',

            'author' => $author->fresh()

        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | DELETE AUTHOR
    |--------------------------------------------------------------------------
    */

    public function destroy($id)
    {
        $author = Author::findOrFail($id);

        if ($author->image) {

            Storage::disk('public')
                ->delete($author->image);
        }

        $author->delete();

        return response()->json([

            'status' => true,

            'message' => 'Author deleted successfully'
        ]);
    }
}
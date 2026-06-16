<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class CategoryController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | GET ALL CATEGORIES
    |--------------------------------------------------------------------------
    */

    public function index()
    {
        $categories = Category::latest()
            ->paginate(10);

        return response()->json($categories);
    }

    /*
    |--------------------------------------------------------------------------
    | CREATE CATEGORY
    |--------------------------------------------------------------------------
    */

    public function store(Request $request)
    {
        $validated = $request->validate([

            'name' => 'required|string|max:255',

            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048'
        ]);

        if ($request->hasFile('image')) {

            $validated['image'] = $request
                ->file('image')
                ->store('categories', 'public');
        }

        $category = Category::create($validated);

        return response()->json([

            'status' => true,

            'message' => 'Category created successfully',

            'category' => $category

        ], 201);
    }

    /*
    |--------------------------------------------------------------------------
    | SHOW CATEGORY
    |--------------------------------------------------------------------------
    */

    public function show($id)
    {
        $category = Category::with('books')
            ->findOrFail($id);

        return response()->json($category);
    }

    /*
    |--------------------------------------------------------------------------
    | UPDATE CATEGORY
    |--------------------------------------------------------------------------
    */

    public function update(Request $request, $id)
    {
        $category = Category::findOrFail($id);

        $validated = $request->validate([

            'name' => 'sometimes|string|max:255',

            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048'
        ]);

        if ($request->hasFile('image')) {

            if ($category->image) {

                Storage::disk('public')
                    ->delete($category->image);
            }

            $validated['image'] = $request
                ->file('image')
                ->store('categories', 'public');
        }

        $category->update($validated);

        return response()->json([

            'status' => true,

            'message' => 'Category updated successfully',

            'category' => $category->fresh()

        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | DELETE CATEGORY
    |--------------------------------------------------------------------------
    */

    public function destroy($id)
    {
        $category = Category::findOrFail($id);

        if ($category->image) {

            Storage::disk('public')
                ->delete($category->image);
        }

        $category->delete();

        return response()->json([

            'status' => true,

            'message' => 'Category deleted successfully'
        ]);
    }
}
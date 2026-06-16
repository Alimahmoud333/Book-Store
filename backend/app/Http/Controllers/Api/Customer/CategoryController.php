<?php

namespace App\Http\Controllers\Api\Customer;

use App\Http\Controllers\Controller;
use App\Models\Category;

class CategoryController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | ALL CATEGORIES
    |--------------------------------------------------------------------------
    */

    public function index()
    {
        $categories = Category::with('books')
            ->latest()
            ->get();

        return response()->json($categories);
    }

    /*
    |--------------------------------------------------------------------------
    | SHOW CATEGORY
    |--------------------------------------------------------------------------
    */

    public function show($id)
    {
        $category = Category::with([
            'books.author',
            'books.category',
            'books.ratings'
        ])->findOrFail($id);

        return response()->json($category);
    }
}
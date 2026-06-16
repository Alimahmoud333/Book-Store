<?php

namespace App\Http\Controllers\Api\Customer;

use App\Http\Controllers\Controller;
use App\Models\Author;

class AuthorController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | ALL AUTHORS
    |--------------------------------------------------------------------------
    */

    public function index()
    {
        $authors = Author::with('books')
            ->latest()
            ->get();

        return response()->json($authors);
    }

    /*
    |--------------------------------------------------------------------------
    | SHOW AUTHOR
    |--------------------------------------------------------------------------
    */

    public function show($id)
    {
        $author = Author::with([
            'books.category',
            'books.ratings'
        ])->findOrFail($id);

        return response()->json($author);
    }
}
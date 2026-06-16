<?php

namespace App\Http\Controllers\Api\Customer;

use App\Http\Controllers\Controller;
use App\Models\Book;
use Illuminate\Http\Request;

class BookController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | ALL BOOKS
    |--------------------------------------------------------------------------
    */

    public function index(Request $request)
    {
        $books = Book::with([
            'author',
            'category',
            'ratings.user'
        ])

        ->when($request->search, function ($query) use ($request) {

            $query->where(
                'title',
                'like',
                '%' . $request->search . '%'
            );
        })

        ->when($request->category_id, function ($query) use ($request) {

            $query->where(
                'category_id',
                $request->category_id
            );
        })

        ->latest()
        ->paginate(5);

        return response()->json($books);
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
}
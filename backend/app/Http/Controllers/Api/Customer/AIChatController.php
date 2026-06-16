<?php

namespace App\Http\Controllers\Api\Customer;

use App\Http\Controllers\Controller;
use App\Models\Book;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class AIChatController extends Controller
{
    public function ask(Request $request)
    {
        $request->validate([

            'message' => 'required|string'
        ]);

        $message = $request->message;

        /*
        |--------------------------------------------------------------------------
        | GET BOOKS FROM DATABASE
        |--------------------------------------------------------------------------
        */

        $books = Book::with([
            'author',
            'category'
        ])
        ->withAvg('ratings', 'rating')
        ->get();

        /*
        |--------------------------------------------------------------------------
        | CREATE BOOKS TEXT FOR AI
        |--------------------------------------------------------------------------
        */

        $booksText = '';

        foreach ($books as $book) {

            $booksText .= "
            Title: {$book->title}
            Description: {$book->description}
            Price: {$book->price}
            Stock: {$book->stock}
            Author: " . ($book->author->name ?? 'Unknown') . "
            Category: " . ($book->category->name ?? 'Unknown') . "
            Rating: {$book->ratings_avg_rating}

            ";
        }

        /*
        |--------------------------------------------------------------------------
        | SEND REQUEST TO OPENAI
        |--------------------------------------------------------------------------
        */

        $response = Http::withHeaders([

            'Authorization' => 'Bearer ' . env('OPENAI_API_KEY'),

            'Content-Type' => 'application/json'

        ])->post('https://api.openai.com/v1/chat/completions', [

            'model' => 'gpt-3.5-turbo',

            'messages' => [

                [
                    'role' => 'system',

                    'content' => "
                    You are an AI assistant for a bookstore.

                    Answer only about books in the database.

                    Here are the books:
                    {$booksText}
                    "
                ],

                [
                    'role' => 'user',

                    'content' => $message
                ]
            ],

            'temperature' => 0.7
        ]);

        /*
        |--------------------------------------------------------------------------
        | HANDLE ERROR
        |--------------------------------------------------------------------------
        */

        if (!$response->successful()) {

            return response()->json([

                'status' => false,

                'message' => 'AI request failed',

                'error' => $response->json()

            ], 500);
        }

        /*
        |--------------------------------------------------------------------------
        | GET AI ANSWER
        |--------------------------------------------------------------------------
        */

        $answer = $response['choices'][0]['message']['content'];

        return response()->json([

            'status' => true,

            'question' => $message,

            'answer' => $answer
        ]);
    }
}
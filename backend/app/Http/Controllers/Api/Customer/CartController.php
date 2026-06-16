<?php

namespace App\Http\Controllers\Api\Customer;

use App\Http\Controllers\Controller;
use App\Models\CartItem;
use App\Models\Book;
use Illuminate\Http\Request;

class CartController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | GET CUSTOMER CART
    |--------------------------------------------------------------------------
    */

    public function index()
    {
        $cart = auth()->user()
            ->cart()
            ->with([
                'items.book.author',
                'items.book.category'
            ])
            ->first();

        return response()->json([

            'status' => true,

            'cart' => $cart,

            'total_price' => $cart->total_price
        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | ADD BOOK TO CART
    |--------------------------------------------------------------------------
    */public function add(Request $request)
{
    $validated = $request->validate([
        'book_id' => 'required|exists:books,id',
        'quantity' => 'required|integer|min:1'
    ]);

    $book = Book::findOrFail($validated['book_id']);

    if ($book->stock <= 0) {
        return response()->json([
            'status' => false,
            'message' => 'Book is out of stock'
        ], 400);
    }

    if ($book->stock < $validated['quantity']) {
        return response()->json([
            'status' => false,
            'message' => 'Insufficient stock'
        ], 400);
    }

    $cart = auth()->user()->cart;

    $item = CartItem::where('cart_id', $cart->id)
        ->where('book_id', $book->id)
        ->first();

    if ($item) {
        $item->update([
            'quantity' => $item->quantity + $validated['quantity']
        ]);
    } else {
        CartItem::create([
            'cart_id' => $cart->id,
            'book_id' => $book->id,
            'quantity' => $validated['quantity'],
            'price' => $book->price
        ]);
    }

    $book->decrement('stock', $validated['quantity']);

    return response()->json([
        'status' => true,
        'message' => 'Book added to cart successfully',
        'remaining_stock' => $book->stock      
    ]);
}


    /*
    |--------------------------------------------------------------------------
    | UPDATE CART ITEM
    |--------------------------------------------------------------------------
    */

    // public function update(Request $request, $id)
    // {
    //     $validated = $request->validate([

    //         'quantity' => 'required|integer|min:1'
    //     ]);

    //     $cart = auth()->user()->cart;

    //     $item = CartItem::where('cart_id', $cart->id)
    //         ->where('id', $id)
    //         ->firstOrFail();

    //     // Check Stock

    //     if ($item->book->stock < $validated['quantity']) {

    //         return response()->json([

    //             'status' => false,

    //             'message' => 'Insufficient stock'

    //         ], 400);
    //     }

    //     $item->update([

    //         'quantity' => $validated['quantity']
    //     ]);

    //     return response()->json([

    //         'status' => true,

    //         'message' => 'Cart item updated successfully',

    //         'item' => $item
    //     ]);
    // }

    public function update(Request $request, $id)
{
    $validated = $request->validate([
        'quantity' => 'required|integer|min:1'
    ]);

    $cart = auth()->user()->cart;

    $item = CartItem::where('cart_id', $cart->id)
        ->where('id', $id)
        ->firstOrFail();

    $book = $item->book;
    $oldQty = $item->quantity;
    $newQty = $validated['quantity'];
    $diff = $newQty - $oldQty;

    if ($diff > 0 && $book->stock < $diff) {
        return response()->json([
            'status' => false,
            'message' => 'Insufficient stock'
        ], 400);
    }

    if ($diff > 0) {
        $book->decrement('stock', $diff);
    } elseif ($diff < 0) {
        $book->increment('stock', abs($diff));
    }

    $item->update([
        'quantity' => $newQty
    ]);

    return response()->json([
        'status' => true,
        'message' => 'Cart item updated successfully',
        'item' => $item,
        'remaining_stock' => $book->stock
    ]);
}


    /*
    |--------------------------------------------------------------------------
    | REMOVE ITEM FROM CART
    |--------------------------------------------------------------------------
    */

public function remove($id)
{
    $cart = auth()->user()->cart;

    $item = CartItem::where('cart_id', $cart->id)
        ->where('id', $id)
        ->firstOrFail();

    $book = $item->book;

    $book->increment('stock', $item->quantity);

    $item->delete();

    return response()->json([
        'status' => true,
        'message' => 'Item removed from cart',
        'remaining_stock' => $book->stock
    ]);
}

    /*
    |--------------------------------------------------------------------------
    | CLEAR CART
    |--------------------------------------------------------------------------
    */

    public function clear()
    {
        $cart = auth()->user()->cart;

        $cart->items()->delete();

        return response()->json([

            'status' => true,

            'message' => 'Cart cleared successfully'
        ]);
    }
}
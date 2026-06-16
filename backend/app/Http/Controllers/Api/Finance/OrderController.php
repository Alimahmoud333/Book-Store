<?php

namespace App\Http\Controllers\Api\Finance;

use App\Http\Controllers\Controller;

use App\Models\Order;

use Illuminate\Http\Request;

class OrderController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | ALL ORDERS
    |--------------------------------------------------------------------------
    */

    public function index()
    {
        $orders = Order::with([
            'user',
            'items.book',
            'address',
            'payment'
        ])
        ->latest()
        ->paginate(10);

        return response()->json($orders);
    }

    /*
    |--------------------------------------------------------------------------
    | SHOW ORDER
    |--------------------------------------------------------------------------
    */

    public function show($id)
    {
        $order = Order::with([
            'user',
            'items.book',
            'address',
            'payment'
        ])->findOrFail($id);

        return response()->json($order);
    }

    /*
    |--------------------------------------------------------------------------
    | UPDATE ORDER STATUS
    |--------------------------------------------------------------------------
    */

    public function updateStatus(Request $request, $id)
    {
        $validated = $request->validate([

            'status' => 'required|in:pending,paid,shipped,delivered,cancelled'
        ]);

        $order = Order::findOrFail($id);

        $order->update([

            'status' => $validated['status']
        ]);

        return response()->json([

            'status' => true,

            'message' => 'Order status updated successfully',

            'order' => $order
        ]);
    }
}
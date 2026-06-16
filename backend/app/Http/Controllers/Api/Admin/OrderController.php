<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;

use App\Models\Order;

use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function index()
    {
        return response()->json(

            Order::with([
                'user',
                'items.book',
                'address'
            ])
            ->latest()
            ->paginate(10)
        );
    }

    public function show($id)
    {
        return response()->json(

            Order::with([
                'user',
                'items.book',
                'address'
            ])->findOrFail($id)
        );
    }

    public function updateStatus(Request $request, $id)
    {
        $request->validate([

            'status' => 'required|in:pending,paid,shipped,delivered,cancelled'
        ]);

        $order = Order::findOrFail($id);

        $order->update([

            'status' => $request->status
        ]);

        return response()->json([

            'status' => true,

            'message' => 'Order status updated',

            'order' => $order
        ]);
    }


        public function destroy($id)
    {
        $order = Order::findOrFail($id);
        $order->delete();

        return response()->json([
            'status' => true,
            'message' => 'Order deleted'
        ]);
    }
}
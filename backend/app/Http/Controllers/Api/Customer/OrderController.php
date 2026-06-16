<?php

namespace App\Http\Controllers\Api\Customer;

use App\Http\Controllers\Controller;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Address;
use App\Models\Payment;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

use Stripe\Stripe;
use Stripe\Checkout\Session;

class OrderController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | CREATE ORDER
    |--------------------------------------------------------------------------
    */

    public function store(Request $request)
    {
        $validated = $request->validate([

            'full_name' => 'required|string|max:255',

            'phone' => [
                'required',
                'regex:/^(03|70|71|76|78|79|81)\d{6}$/'
            ],

            'country' => 'required|string|max:255',
            'city' => 'required|string|max:255',
            'street_address' => 'required|string',

            'postal_code' => 'nullable|string|max:255',
            'latitude' => 'required|numeric',
            'longitude' => 'required|numeric',

            'payment_method' => 'required|in:cash,stripe'
        ]);

        $user = auth()->user();

        $cart = $user->cart()->with('items.book')->first();

        /*
        |--------------------------------------------------------------------------
        | CHECK EMPTY CART
        |--------------------------------------------------------------------------
        */

        if (!$cart || $cart->items->count() == 0) {

            return response()->json([
                'status' => false,
                'message' => 'Cart is empty'
            ], 400);
        }

        Stripe::setApiKey(config('services.stripe.secret'));

        DB::beginTransaction();

        try {

            $total = 0;

            /*
            |--------------------------------------------------------------------------
            | CHECK STOCK + CALCULATE TOTAL
            |--------------------------------------------------------------------------
            */

            foreach ($cart->items as $item) {

                // if ($item->book->stock < $item->quantity) {

                //     DB::rollBack();

                //     return response()->json([
                //         'status' => false,
                //         'message' => 'Book stock not available: ' . $item->book->title
                //     ], 400);
                // }

                $total += $item->price * $item->quantity;
            }

            /*
            |--------------------------------------------------------------------------
            | CREATE ORDER
            |--------------------------------------------------------------------------
            */

            $order = Order::create([
                'user_id' => $user->id,
                'total' => $total,
                'status' => 'pending'
            ]);

            /*
            |--------------------------------------------------------------------------
            | CREATE ORDER ITEMS
            |--------------------------------------------------------------------------
            */

            foreach ($cart->items as $item) {

                OrderItem::create([
                    'order_id' => $order->id,
                    'book_id' => $item->book_id,
                    'quantity' => $item->quantity,
                    'price' => $item->price
                ]);

                $book = $item->book;

                // $book->update([
                //     'stock' => $book->stock - $item->quantity
                // ]);
            }

            /*
            |--------------------------------------------------------------------------
            | CREATE ADDRESS
            |--------------------------------------------------------------------------
            */

            Address::create([
                'order_id' => $order->id,
                'full_name' => $validated['full_name'],
                'phone' => $validated['phone'],
                'country' => $validated['country'],
                'city' => $validated['city'],
                'street_address' => $validated['street_address'],
                'postal_code' => $validated['postal_code'] ?? null,
                'latitude' => $validated['latitude'] ?? null,
                'longitude' => $validated['longitude'] ?? null
            ]);

            /*
            |--------------------------------------------------------------------------
            | CREATE PAYMENT
            |--------------------------------------------------------------------------
            */

            $payment = Payment::create([
                'order_id' => $order->id,
                'user_id' => $user->id,
                'amount' => $total,
                'payment_method' => $validated['payment_method'],
                'status' => Payment::STATUS_PENDING,
                'transaction_id' => null,
                'payment_details' => null,
                'paid_at' => null
            ]);

            /*
            |--------------------------------------------------------------------------
            | STRIPE SESSION
            |--------------------------------------------------------------------------
            */

            $paymentUrl = null;

            if ($validated['payment_method'] === 'stripe') {

                $session = Session::create([

                    'payment_method_types' => ['card'],
                    'mode' => 'payment',
'success_url' => 'http://localhost:5173/customer/success?session_id={CHECKOUT_SESSION_ID}',



                    'cancel_url' =>
                        env('APP_URL') .
                        '/payment-cancel',

                    'line_items' => collect($cart->items)->map(function ($item) {

                        return [
                            'price_data' => [
                                'currency' => 'usd',
                                'product_data' => [
                                    'name' => $item->book->title
                                ],
                                'unit_amount' => intval($item->price * 100)
                            ],
                            'quantity' => $item->quantity
                        ];
                    })->toArray(),

    'metadata' => [
        'order_id'   => $order->id,
        'payment_id' => $payment->id
    ]
                ]);

                $payment->update([
                    'transaction_id' => $session->id,
                    'payment_details' => [
                        'checkout_url' => $session->url
                    ]
                ]);

                $paymentUrl = $session->url;
            }

            /*
            |--------------------------------------------------------------------------
            | CLEAR CART
            |--------------------------------------------------------------------------
            */

            $cart->items()->delete();

            DB::commit();

            return response()->json([

                'status' => true,
                'message' => 'Order created successfully',
                'payment_url' => $paymentUrl,

                'order' => $order->load([
                    'items.book',
                    'address',
                    'payment'
                ])
            ], 201);

        } catch (\Exception $e) {

            DB::rollBack();

            return response()->json([

                'status' => false,
                'message' => $e->getMessage()

            ], 500);
        }
    }

    /*
    |--------------------------------------------------------------------------
    | CUSTOMER ORDERS
    |--------------------------------------------------------------------------
    */

    public function index()
    {
        return auth()->user()
            ->orders()
            ->with([
                'items.book.author',
                'address',
                'payment'
            ])
            ->latest()
            ->paginate(10);
    }

    /*
    |--------------------------------------------------------------------------
    | SHOW ORDER
    |--------------------------------------------------------------------------
    */

    public function show($id)
    {
        return auth()->user()
            ->orders()
            ->with([
                'items.book.author',
                'address',
                'payment'
            ])
            ->findOrFail($id);
    }

    /*
    |--------------------------------------------------------------------------
    | CANCEL ORDER
    |--------------------------------------------------------------------------
    */

    public function cancel($id)
    {
        $order = auth()->user()
            ->orders()
            ->with(['items.book', 'payment'])
            ->findOrFail($id);

        if (!in_array($order->status, ['pending', 'paid'])) {

            return response()->json([
                'status' => false,
                'message' => 'Order cannot be cancelled'
            ], 400);
        }

        foreach ($order->items as $item) {

            $item->book->update([
                'stock' => $item->book->stock + $item->quantity
            ]);
        }

        $order->update([
            'status' => 'cancelled'
        ]);

        if ($order->payment) {

            $order->payment->update([
                'status' => Payment::STATUS_FAILED
            ]);
        }

        return response()->json([
            'status' => true,
            'message' => 'Order cancelled successfully'
        ]);
    }
}
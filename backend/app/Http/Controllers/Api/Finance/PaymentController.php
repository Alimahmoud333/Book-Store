<?php

namespace App\Http\Controllers\Api\Finance;

use App\Http\Controllers\Controller;

use App\Models\Payment;
use App\Models\Order;

use Illuminate\Http\Request;

use Stripe\Webhook;

class PaymentController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | ALL PAYMENTS
    |--------------------------------------------------------------------------
    */

    public function index()
    {
        $payments = Payment::with([
            'user',
            'order.address'
        ])
        ->latest()
        ->paginate(10);

        return response()->json($payments);
    }

    /*
    |--------------------------------------------------------------------------
    | SHOW PAYMENT
    |--------------------------------------------------------------------------
    */

    public function show($id)
    {
        $payment = Payment::with([
            'user',
            'order.items.book',
            'order.address'
        ])->findOrFail($id);

        return response()->json($payment);
    }
    /*
    |--------------------------------------------------------------------------
    | STRIPE WEBHOOK
    |--------------------------------------------------------------------------
    */
public function webhook(Request $request)
{
    /*
    |--------------------------------------------------------------------------
    | STRIPE SECRET
    |--------------------------------------------------------------------------
    */
    $endpoint_secret = env('STRIPE_WEBHOOK_SECRET');

    /*
    |--------------------------------------------------------------------------
    | GET PAYLOAD
    |--------------------------------------------------------------------------
    */
    $payload = $request->getContent();
    $sig_header = $request->server('HTTP_STRIPE_SIGNATURE');

    try {
        /*
        |--------------------------------------------------------------------------
        | VERIFY EVENT
        |--------------------------------------------------------------------------
        */
        $event = \Stripe\Webhook::constructEvent(
            $payload,
            $sig_header,
            $endpoint_secret
        );
    } catch (\UnexpectedValueException $e) {
        return response()->json([
            'status' => false,
            'message' => 'Invalid payload'
        ], 400);
    } catch (\Stripe\Exception\SignatureVerificationException $e) {
        return response()->json([
            'status' => false,
            'message' => 'Invalid signature'
        ], 400);
    }

    /*
    |--------------------------------------------------------------------------
    | LOGGING EVENT
    |--------------------------------------------------------------------------
    */
    \Log::info('Stripe webhook received', [
        'event'   => $event->type,
        'session' => $event->data->object
    ]);

    /*
    |--------------------------------------------------------------------------
    | PAYMENT SUCCESS
    |--------------------------------------------------------------------------
    */
    if ($event->type === 'checkout.session.completed') {
        $session = $event->data->object;

        /*
        |--------------------------------------------------------------------------
        | GET METADATA
        |--------------------------------------------------------------------------
        */
        $paymentId = $session->metadata->payment_id ?? null;
        $orderId   = $session->metadata->order_id ?? null;

        /*
        |--------------------------------------------------------------------------
        | FIND PAYMENT
        |--------------------------------------------------------------------------
        */
        $payment = Payment::find($paymentId);

        if ($payment) {
            $payment->update([
                'status' => Payment::STATUS_PAID,
                'paid_at' => now(),
                'payment_details' => [
                    'session_id'     => $session->id,
                    'customer_email' => $session->customer_details->email ?? null,
                ]
            ]);

            \Log::info('Payment updated to PAID', [
                'payment_id' => $payment->id,
                'order_id'   => $orderId
            ]);
        }

        /*
        |--------------------------------------------------------------------------
        | UPDATE ORDER
        |--------------------------------------------------------------------------
        */
        $order = Order::find($orderId);

        if ($order) {
            $order->update(['status' => 'paid']);

            \Log::info('Order updated to PAID', [
                'order_id' => $order->id
            ]);
        }
    }

    return response()->json([
        'status' => true
    ]);
}


    // ==========================
    // APPROVE PAYMENT
    // ==========================
    // public function approve($id)
    // {
    //     $payment = Payment::findOrFail($id);

    //     $payment->update([
    //         'status' => 'approved',
    //         'approved_at' => now(),
    //     ]);

    //     return response()->json([
    //         'status' => true,
    //         'message' => 'Payment approved successfully',
    //         'payment' => $payment
    //     ]);
    // }

    // // ==========================
    // // REJECT PAYMENT
    // // ==========================
    // public function reject($id)
    // {
    //     $payment = Payment::findOrFail($id);

    //     $payment->update([
    //         'status' => 'rejected',
    //         'rejected_at' => now(),
    //     ]);

    //     return response()->json([
    //         'status' => true,
    //         'message' => 'Payment rejected successfully',
    //         'payment' => $payment
    //     ]);
    // }



    public function markPaid($id)
{
    $payment = Payment::findOrFail($id);

    $payment->update([
        'status' => Payment::STATUS_PAID,
        'paid_at' => now(),
    ]);

    return response()->json([
        'status' => true,
        'message' => 'Payment marked as paid successfully',
        'payment' => $payment
    ]);
}

}
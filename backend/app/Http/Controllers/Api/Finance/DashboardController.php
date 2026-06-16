<?php

namespace App\Http\Controllers\Api\Finance;

use App\Http\Controllers\Controller;

use App\Models\Order;
use App\Models\Payment;
use App\Models\User;

class DashboardController extends Controller
{
    public function index()
    {
        return response()->json([


            'total_orders' => Order::count(),

            'total_payments' => Payment::count(),

            'total_customers' => User::where(
                'role',
                'customer'
            )->count(),

            /*
            |--------------------------------------------------------------------------
            | PAYMENT STATUS
            |--------------------------------------------------------------------------
            */

            'pending_payments' => Payment::where(
                'status',
                'pending'
            )->count(),

            'paid_payments' => Payment::where(
                'status',
                'paid'
            )->count(),

            'failed_payments' => Payment::where(
                'status',
                'failed'
            )->count(),

            /*
            |--------------------------------------------------------------------------
            | TOTAL SALES
            |--------------------------------------------------------------------------
            */

            'total_sales' => Payment::where(
                'status',
                'paid'
            )->sum('amount'),

            /*
            |--------------------------------------------------------------------------
            | RECENT PAYMENTS
            |--------------------------------------------------------------------------
            */

            'recent_payments' => Payment::with([
                'user',
                'order'
            ])
            ->latest()
            ->take(5)
            ->get()
        ]);
    }
}
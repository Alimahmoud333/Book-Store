<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Book;
use App\Models\Order;
use App\Models\Payment;

class DashboardController extends Controller
{
    public function index()
    {
        return response()->json([
            'total_users' => User::count(),
            'total_books' => Book::count(),
            'total_orders' => Order::count(),
            'total_sales' => Payment::where('status', 'paid')->sum('amount')
        ]);
    }
}
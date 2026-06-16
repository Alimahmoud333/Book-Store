<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\Api\AuthController;

use App\Http\Controllers\Api\Admin\BookController;
use App\Http\Controllers\Api\Admin\CategoryController;
use App\Http\Controllers\Api\Admin\AuthorController;
use App\Http\Controllers\Api\Admin\UserController;
use App\Http\Controllers\Api\Admin\OrderController;
use App\Http\Controllers\Api\Admin\DashboardController;
use App\Http\Controllers\Api\Admin\StoreLocationController;
use App\Http\Controllers\Api\Admin\RatingsController;

use App\Http\Controllers\Api\Customer\CartController;
use App\Http\Controllers\Api\Customer\OrderController as CustomerOrderController;
use App\Http\Controllers\Api\Customer\RatingController;

use App\Http\Controllers\Api\Customer\BookController as CustomerBookController;
use App\Http\Controllers\Api\Customer\CategoryController as CustomerCategoryController;
use App\Http\Controllers\Api\Customer\AuthorController as CustomerAuthorController;
use App\Http\Controllers\Api\Customer\StoreLocationController as CustomerStoreLocationController;

use App\Http\Controllers\Api\Customer\AIChatController;

use App\Http\Controllers\Api\Finance\DashboardController as FinanceDashboardController;
use App\Http\Controllers\Api\Finance\PaymentController as FinancePaymentController;
use App\Http\Controllers\Api\Finance\OrderController as FinanceOrderController;

/*
|--------------------------------------------------------------------------
| PUBLIC ROUTES
|--------------------------------------------------------------------------
*/

Route::post('/register', [AuthController::class, 'register']);

Route::post('/login', [AuthController::class, 'login']);



    Route::post(
    '/stripe/webhook',
    [FinancePaymentController::class, 'webhook']
);

/*
|--------------------------------------------------------------------------
| PROTECTED ROUTES
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')->group(function () {

    /*
    |--------------------------------------------------------------------------
    | PROFILE
    |--------------------------------------------------------------------------
    */

    Route::get('/profile', [AuthController::class, 'profile']);

    Route::post('/logout', [AuthController::class, 'logout']);

    /*
    |--------------------------------------------------------------------------
    | ADMIN ROUTES
    |--------------------------------------------------------------------------
    */

    Route::middleware('role:admin')
        ->prefix('admin')
        ->group(function () {

            /*
            |--------------------------------------------------------------------------
            | BOOKS
            |--------------------------------------------------------------------------
            */

            Route::get('/books', [BookController::class, 'index']);

            Route::post('/books', [BookController::class, 'store']);

            Route::get('/books/{id}', [BookController::class, 'show']);

            // UPDATE WITH POST
            Route::post('/books/{id}', [BookController::class, 'update']);

            Route::delete('/books/{id}', [BookController::class, 'destroy']);

            /*
            |--------------------------------------------------------------------------
            | CATEGORIES
            |--------------------------------------------------------------------------
            */

            Route::get('/categories', [CategoryController::class, 'index']);

            Route::post('/categories', [CategoryController::class, 'store']);

            Route::get('/categories/{id}', [CategoryController::class, 'show']);

            // UPDATE WITH POST
            Route::post('/categories/{id}', [CategoryController::class, 'update']);

            Route::delete('/categories/{id}', [CategoryController::class, 'destroy']);

            /*
            |--------------------------------------------------------------------------
            | AUTHORS
            |--------------------------------------------------------------------------
            */

            Route::get('/authors', [AuthorController::class, 'index']);

            Route::post('/authors', [AuthorController::class, 'store']);

            Route::get('/authors/{id}', [AuthorController::class, 'show']);

            // UPDATE WITH POST
            Route::post('/authors/{id}', [AuthorController::class, 'update']);

            Route::delete('/authors/{id}', [AuthorController::class, 'destroy']);

            /*
            |--------------------------------------------------------------------------
            | USERS
            |--------------------------------------------------------------------------
            */

            Route::apiResource('users', UserController::class);

            /*
            |--------------------------------------------------------------------------
            | STORE LOCATIONS
            |--------------------------------------------------------------------------
            */

            Route::apiResource(
                'store-locations',
                StoreLocationController::class
            );

            Route::post('/store-locations/{id}',[StoreLocationController::class,'update']);
           

            /*
            |--------------------------------------------------------------------------
            | ORDERS
            |--------------------------------------------------------------------------
            */

            Route::get('/orders', [
                OrderController::class,
                'index'
            ]);

            Route::get('/orders/{id}', [
                OrderController::class,
                'show'
            ]);

            Route::post('/orders/{id}/status', [
                OrderController::class,
                'updateStatus'
            ]);

            Route::delete('/orders/{id}', [OrderController::class, 'destroy']);

            /*
            |--------------------------------------------------------------------------
            | DASHBOARD
            |--------------------------------------------------------------------------
            */

            Route::get('/dashboard', [
                DashboardController::class,
                'index'
            ]);

    Route::get('/ratings', [RatingsController::class, 'index']);
    Route::get('/ratings/{id}', [RatingsController::class, 'show']);
    Route::put('/ratings/{id}', [RatingsController::class, 'update']);
    Route::delete('/ratings/{id}', [RatingsController::class, 'destroy']);
        });

    /*
    |--------------------------------------------------------------------------
    | CUSTOMER ROUTES
    |--------------------------------------------------------------------------
    */

    Route::middleware('role:customer')
        ->prefix('customer')
        ->group(function () {

            Route::post('/ai-chat', [
                AIChatController::class,
                'ask'
            ]);

            /*
            |--------------------------------------------------------------------------
            | BOOKS
            |--------------------------------------------------------------------------
            */

            Route::get('/books', [
                CustomerBookController::class,
                'index'
            ]);

            Route::get('/books/{id}', [
                CustomerBookController::class,
                'show'
            ]);

            /*
            |--------------------------------------------------------------------------
            | CATEGORIES
            |--------------------------------------------------------------------------
            */

            Route::get('/categories', [
                CustomerCategoryController::class,
                'index'
            ]);

            Route::get('/categories/{id}', [
                CustomerCategoryController::class,
                'show'
            ]);

            /*
            |--------------------------------------------------------------------------
            | AUTHORS
            |--------------------------------------------------------------------------
            */

            Route::get('/authors', [
                CustomerAuthorController::class,
                'index'
            ]);

            Route::get('/authors/{id}', [
                CustomerAuthorController::class,
                'show'
            ]);

            /*
            |--------------------------------------------------------------------------
            | STORE LOCATIONS
            |--------------------------------------------------------------------------
            */

            Route::get('/store-locations', [
                CustomerStoreLocationController::class,
                'index'
            ]);

            Route::get('/store-locations/{id}', [
                CustomerStoreLocationController::class,
                'show'
            ]);

            /*
            |--------------------------------------------------------------------------
            | CART
            |--------------------------------------------------------------------------
            */

            Route::get('/cart', [
                CartController::class,
                'index'
            ]);

            Route::post('/cart/add', [
                CartController::class,
                'add'
            ]);

            Route::put('/cart/update/{id}', [
                CartController::class,
                'update'
            ]);

            Route::delete('/cart/remove/{id}', [
                CartController::class,
                'remove'
            ]);

            Route::delete('/cart/clear', [
                CartController::class,
                'clear'
            ]);

            /*
            |--------------------------------------------------------------------------
            | ORDERS
            |--------------------------------------------------------------------------
            */

            Route::post('/orders', [
                CustomerOrderController::class,
                'store'
            ]);

            Route::get('/orders', [
                CustomerOrderController::class,
                'index'
            ]);

            Route::get('/orders/{id}', [
                CustomerOrderController::class,
                'show'
            ]);

            Route::put('/orders/{id}/cancel', [
                CustomerOrderController::class,
                'cancel'
            ]);

            /*
            |--------------------------------------------------------------------------
            | RATINGS
            |--------------------------------------------------------------------------
            */

            Route::get('/ratings', [
                RatingController::class,
                'index'
            ]);

            Route::post('/ratings', [
                RatingController::class,
                'store'
            ]);

            Route::post('/ratings/{id}', [
                RatingController::class,
                'update'
            ]);

            Route::delete('/ratings/{id}', [
                RatingController::class,
                'destroy'
            ]);
        });

    /*
    |--------------------------------------------------------------------------
    | FINANCE ROUTES
    |--------------------------------------------------------------------------
    */

    Route::middleware('role:finance')
        ->prefix('finance')
        ->group(function () {

            Route::get('/dashboard', [
                FinanceDashboardController::class,
                'index'
            ]);

            /*
            |--------------------------------------------------------------------------
            | PAYMENTS
            |--------------------------------------------------------------------------
            */

            Route::get('/payments', [
                FinancePaymentController::class,
                'index'
            ]);

            Route::get('/payments/{id}', [
                FinancePaymentController::class,
                'show'
            ]);

            Route::post('payments/{id}/mark-paid', [FinancePaymentController::class, 'markPaid']);

            Route::put('/payments/{id}/approve', [
                FinancePaymentController::class,
                'approve'
            ]);

            Route::put('/payments/{id}/reject', [
                FinancePaymentController::class,
                'reject'
            ]);

            /*
            |--------------------------------------------------------------------------
            | ORDERS
            |--------------------------------------------------------------------------
            */

            Route::get('/orders', [
                FinanceOrderController::class,
                'index'
            ]);

            Route::get('/orders/{id}', [
                FinanceOrderController::class,
                'show'
            ]);

            Route::put('/orders/{id}/status', [
                FinanceOrderController::class,
                'updateStatus'
            ]);





        });
});
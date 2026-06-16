<?php

namespace App\Http\Controllers\Api\Customer;

use App\Http\Controllers\Controller;
use App\Models\StoreLocation;

class StoreLocationController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | ALL STORES
    |--------------------------------------------------------------------------
    */

    public function index()
    {
        return response()->json(
            StoreLocation::latest()->get()
        );
    }

    /*
    |--------------------------------------------------------------------------
    | SHOW STORE
    |--------------------------------------------------------------------------
    */

    public function show($id)
    {
        return response()->json(
            StoreLocation::findOrFail($id)
        );
    }
}
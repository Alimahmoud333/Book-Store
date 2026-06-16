<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;

use App\Models\StoreLocation;

use Illuminate\Http\Request;

class StoreLocationController extends Controller
{
    public function index()
    {
        return response()->json(
            StoreLocation::latest()->get()
        );
    }

    public function store(Request $request)
    {
        $validated = $request->validate([

            'name' => 'required|string',

            'address' => 'required|string',

            'latitude' => 'required|numeric',

            'longitude' => 'required|numeric',

            'phone' => [
                'required',
                'regex:/^(03|70|71|76|78|79|81)\\d{6}$/'
            ]
        ]);

        $store = StoreLocation::create($validated);

        return response()->json([

            'status' => true,

            'message' => 'Store location created',

            'store' => $store

        ], 201);
    }

    public function show($id)
    {
        return response()->json(
            StoreLocation::findOrFail($id)
        );
    }

    public function update(Request $request, $id)
    {
        $store = StoreLocation::findOrFail($id);

        $validated = $request->validate([

            'name' => 'sometimes|string',

            'address' => 'sometimes|string',

            'latitude' => 'sometimes|numeric',

            'longitude' => 'sometimes|numeric'
        ]);

        $store->update($validated);

        return response()->json([

            'status' => true,

            'message' => 'Store updated',

            'store' => $store
        ]);
    }

    public function destroy($id)
    {
        StoreLocation::findOrFail($id)->delete();

        return response()->json([

            'status' => true,

            'message' => 'Store deleted'
        ]);
    }
}
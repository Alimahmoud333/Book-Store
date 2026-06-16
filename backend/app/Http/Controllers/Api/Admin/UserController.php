<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;

use App\Models\User;

use Illuminate\Http\Request;

class UserController extends Controller
{
    public function index()
    {
        return response()->json(
            User::latest()->paginate(10)
        );
    }

    public function show($id)
    {
        return response()->json(
            User::with([
                'orders',
                'ratings'
            ])->findOrFail($id)
        );
    }

    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);

        $validated = $request->validate([

            'name' => [
                'sometimes',
                'regex:/^[A-Za-z ]+$/'
            ],

            'role' => 'sometimes|in:customer,admin,finance'
        ]);

        $user->update($validated);

        return response()->json([

            'status' => true,

            'message' => 'User updated',

            'user' => $user
        ]);
    }

    public function destroy($id)
    {
        User::findOrFail($id)->delete();

        return response()->json([

            'status' => true,

            'message' => 'User deleted'
        ]);
    }
}
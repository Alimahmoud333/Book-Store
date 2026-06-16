<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;

use App\Models\User;

use Illuminate\Http\Request;

use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | REGISTER
    |--------------------------------------------------------------------------
    */

    public function register(Request $request)
    {
        $validated = $request->validate([

            'name' => [
                'required',
                'min:3',
                'max:255',
                'regex:/^[A-Za-z ]+$/'
            ],

            'email' => [
                'required',
                'email',
                'unique:users,email',
                'regex:/^[A-Za-z0-9._%+-]+@bookAli\\.com$/'
            ],

            'phone' => [
                'required',
                'regex:/^(03|70|71|76|78|79|81)\\d{6}$/',
                'unique:users,phone'
            ],

            'password' => [
                'required',
                'min:8',
                'confirmed'
            ],
            
            'role' => 'nullable|in:customer,admin,finance'
        ]);

        $user = User::create([

            'name' => $validated['name'],

            'email' => $validated['email'],

            'phone' => $validated['phone'],

            'password' => bcrypt($validated['password']),

            'role' => $validated['role'] ?? 'customer'
        ]);

        // Create Cart Automatically

        $user->cart()->create([
            'status' => 'active'
        ]);

        // Sanctum Token

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([

            'status' => true,

            'message' => 'Register successful',

            'token' => $token,

            'user' => $user

        ], 201);
    }

    /*
    |--------------------------------------------------------------------------
    | LOGIN
    |--------------------------------------------------------------------------
    */

    public function login(Request $request)
    {
        $validated = $request->validate([

            'email' => [
                'required',
                'email'
            ],

            'password' => [
                'required'
            ]
        ]);

        $user = User::where('email', $validated['email'])->first();

        // Check User

        if (!$user || !Hash::check($validated['password'], $user->password)) {

            return response()->json([

                'status' => false,

                'message' => 'Invalid email or password'

            ], 401);
        }

        // Create Token

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([

            'status' => true,

            'message' => 'Login successful',

            'token' => $token,

            'role' => $user->role,

            'user' => $user

        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | PROFILE
    |--------------------------------------------------------------------------
    */

    public function profile(Request $request)
    {
        return response()->json([

            'status' => true,

            'user' => $request->user()

        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | LOGOUT
    |--------------------------------------------------------------------------
    */

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([

            'status' => true,

            'message' => 'Logout successful'

        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | UPDATE PROFILE
    |--------------------------------------------------------------------------
    */

    public function updateProfile(Request $request)
    {
        $user = auth()->user();

        $validated = $request->validate([

            'name' => [
                'sometimes',
                'regex:/^[A-Za-z ]+$/'
            ],

            'phone' => [
                'sometimes',
                'regex:/^(03|70|71|76|78|79|81)\\d{6}$/',
                'unique:users,phone,' . $user->id
            ]
        ]);

        $user->update($validated);

        return response()->json([

            'status' => true,

            'message' => 'Profile updated',

            'user' => $user
        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | CHANGE PASSWORD
    |--------------------------------------------------------------------------
    */

    public function changePassword(Request $request)
    {
        $request->validate([

            'current_password' => 'required',

            'new_password' => 'required|min:8|confirmed'
        ]);

        $user = auth()->user();

        // Check Old Password

        if (!Hash::check($request->current_password, $user->password)) {

            return response()->json([

                'status' => false,

                'message' => 'Current password incorrect'

            ], 400);
        }

        // Update Password

        $user->update([

            'password' => bcrypt($request->new_password)
        ]);

        return response()->json([

            'status' => true,

            'message' => 'Password changed successfully'
        ]);
    }
}
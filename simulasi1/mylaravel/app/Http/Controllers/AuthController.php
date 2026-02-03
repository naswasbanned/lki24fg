<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    public function login(Request $request){
        $vld = Validator::make($request->all(), [
            'username' => 'required',
            'password' => 'required'
        ]);

        if($vld->fails()){
            return response()->json([
                'message' => 'invalid field',
                'error' => $vld->message()
            ]);
        }

        $user = User::where('username', $request->username)->first();
        if( !$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'message' => 'Wrong username or password'
            ]);
        }

        $token = $user->createToken('myToken')->plainTextToken;

        return response()->json([
            'message' => 'Login success',
            'token' => $token,
            'user' => $user
        ]);
    }

    public function register(Request $request){
        $validator = Validator::make($request->all(), [
            'full_name' => 'required',
            'bio' => 'required|max:100',
            'username' => 'required|min:3|unique:users,username|',
            'password' => 'required|min:6',
            'is_private' => 'boolean'
        ]);

        if($validator->fails()) {
            return response()->json([
                'message' => 'Invalid Field',
                'error' => $validator->messages()
            ]);
        }

        $user = User::create([
            'full_name' => $request->full_name,
            'username' => $request->username,
            'password' => Hash::make($request->password),
            'bio' => $request->bio,
            'is_private' => $request->is_private
        ]);

        $token = $user->createToken('myToken')->plainTextToken;
        return response()->json([
            'message' => 'register success',
            'token' => $token,
            'user' => $user
        ]);
    }

    public function logout(Request $request) {
        $user = $request->user();
        $user->token()->delete();
        if($user) {
            return response()->json([
                'message' => 'logout success'
            ]);
        }else {
            return response()->json([
                'message' => 'Unauthenticated'
            ]);
        }
    }
}

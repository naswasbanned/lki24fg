<?php

namespace App\Http\Controllers;

use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function index(Request $request){
        $currentUserId = $request->user()->id;
        $user = User::where('id', '!=', $currentUserId )->get();
        return response()->json([
            'users' => $user
        ]);
    }

    public function show($username){
        $user = User::where('username', $username)->first();
        if(!$user){
            return response()->json([
                'message' => 'User not found'
            ]);
        };

        return response()->json(new UserResource($user));
    }
}

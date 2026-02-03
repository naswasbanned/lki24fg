<?php

namespace App\Http\Controllers;

use App\Models\Follow;
use App\Models\User;
use Illuminate\Http\Request;

class FollowController extends Controller
{
    public function follow(Request $request, $username){
        $my_id = $request->user()->id;
        $user = User::where('username', $username)->first();
        $user_id = $user->id;
    
        if ($my_id == $user_id) {
            return response()->json([
                'message' => 'You are not allowed to follow yourself'
            ]);
        }

        if (!$user_id) {
            return response()->json([
                'message' => 'User not Found'
            ]);
        }
        
        $check = Follow::where([
            'follower_id' => $my_id,
            'following_id' => $user_id
        ])->first();
        if($check) {
            return response()->json([
                'message' => 'You are already followed'
            ]);
        }

        $follow = Follow::firstOrCreate([
            'follower_id' => $my_id,
            'following_id' => $user_id,
            'is_accepted' => true
        ]);

        return response()->json([
            'message' => 'Follow success'
        ]);

    } 

    public function unfollow (Request $request, $username){
        $my_id = $request->user()->id;
        $user = User::where('username', $username)->first();
        $user_id = $user->id;

        $follow = Follow::where([
            'following_id' => $user_id,
            'follower_id' => $my_id
        ]);

        if(!$user_id){
            return response()->json([
                'message' => 'User not found'
            ]);
        }

        if($follow) {
            $follow->delete();   
        }else {
            return response()->json([
                'message' => 'You are not following the user'
            ]);
        }
    }
}

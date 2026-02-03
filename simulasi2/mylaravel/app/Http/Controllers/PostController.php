<?php

namespace App\Http\Controllers;

use App\Http\Resources\PostResource;
use App\Models\Post;
use App\Models\PostAttachment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PostController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $post = Post::all();
        return response()->json([
            'page' => 0,
            'size' => 10,
            'posts' => PostResource::collection($post)
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $vld = Validator::make($request->all(), [
            'caption' => 'required',
            'attachments' => 'required|array',
            'attachment.*' => 'mimes:png,jpg,jpeg,webp,gif'
        ]);

        if($vld->fails()){
            return response()->json([
                'message' => 'invalid fields',
                'errors' => $vld->messages()
            ]);
        }

        $user = $request->user();
        $attachments = $request->file('attachments');

        $post = Post::create([
            'caption' => $request->caption,
            'user_id' => $user->id
        ]);

        foreach($attachments as $attachment){
            $path = $attachment->storeAs('attachments', $attachment->getClientOriginalName());
            PostAttachment::create([
                'post_id' => $post->id,
                'storage_path' => $path
            ]);
        }

        return response()->json([
            'message' => 'Create post success'
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(Post $post)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Post $post)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, $id)
    {
        $post = Post::find($id);
        $user = $request->user();
        
        if(!$post) {
            return response()->json([
                'message' => 'Post not found'
            ]);
        }

        if($post->user_id != $user->id){
            return response()->json([
                'message' => 'Forbidden access'
            ]);
        }

        $post->delete();

    }
}

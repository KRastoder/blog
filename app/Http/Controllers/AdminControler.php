<?php

namespace App\Http\Controllers;


use Illuminate\Http\Request;
use App\Models\Blog;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AdminControler extends Controller
{
    public function homePage(){
        $posts = Blog::get()->all();
        $admin = Auth::user();
        return Inertia::render('HomePage',[
            'posts' => $posts,
            'admin' => $admin,
        ]);
    }
}

<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class BlogController extends Controller
{
    public function createForm()
    {
        return Inertia::render('createBlogForm');
    }
    public function store(Request $request)
    {
        Blog::create([
            'title' => $request->title,
            'content' => $request->contentt,
            'user_id' => auth()->id()
        ]);
        return redirect()->back();
    }
    public function delete($id)
    {
        $blog = Blog::where('id', $id);
        if ($blog) {
            $blog->delete();
        }
        return redirect()->back();
    }
}

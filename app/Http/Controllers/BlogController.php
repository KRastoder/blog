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
    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
        ]);

        $blog = Blog::find($id);

        if (!$blog) {
            return redirect()->back()->with('error', 'Blog not found');
        }

        $blog->update([
            'title' => $validated['title'],
            'content' => $validated['content'],
        ]);

        return redirect()->back()->with('success', 'Blog updated successfully');
    }
}

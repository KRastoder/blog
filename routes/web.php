<?php

use App\Http\Controllers\AdminControler;
use App\Http\Controllers\BlogController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('/admin', [AdminControler::class, 'homePage'])->name('admin'); // Prebaciti za middleware
Route::get('/create-blog-form', [BlogController::class, 'createForm'])->name('blog.create.form');
Route::post('/store-blog', [BlogController::class, 'store'])->name('blog.store');
Route::post('delete-post/{id}', [BlogController::class, 'delete'])->name('blog.delete');
Route::post('update-post/{id}', [BlogController::class, 'update'])->name('blog.update');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__ . '/settings.php';

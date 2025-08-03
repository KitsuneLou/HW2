<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\RegisterController;
use App\Models\Product;
use App\Models\Review;
use App\Models\User;
use App\Http\Controllers\CartController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\AppleMusicController;
use App\Http\Controllers\ProductController;
use App\Services\CartService;


// Home
Route::get('/', [ProductController::class, 'index'])->name('home');

// Login 
Route::get('/login', [LoginController::class, 'showLoginForm'])->name('login');
Route::post('/login', [LoginController::class, 'login']);

// Logout
Route::post('/logout', [LoginController::class, 'logout'])->name('logout');

// Register
Route::get('/register', [RegisterController::class, 'showRegisterForm'])->name('register');
Route::post('/register', [RegisterController::class, 'register'])->name('register');
Route::post('/check', [RegisterController::class, 'checkField']);

// Apple Music
Route::view('/apple-music', 'apple_music')->name('apple_music');

// Pagine prodotti
Route::view('/mac', 'products.mac')->name('mac');
Route::view('/ipad', 'products.ipad')->name('ipad');
Route::view('/iphone', 'products.iphone')->name('iphone');

// Recensioni
Route::get('/recensioni', [ReviewController::class, 'index'])->name('recensioni');
Route::post('/recensioni', [ReviewController::class, 'store'])->name('recensioni.store');
Route::post('/recensioni/{id}', [ReviewController::class, 'destroy'])->name('recensioni.destroy');

// Carrello
Route::post('/cart/action', [CartController::class, 'action']);
Route::get('/cart', [CartController::class, 'show']);

// API prodotti iPad
Route::get('/api/products/ipad', [ProductController::class, 'getIpadProducts']);

// API prodotti iPhone
Route::get('/api/products/iphone', [ProductController::class, 'getIphoneProducts']);

// API prodotti Mac
Route::get('/api/products/mac', [ProductController::class, 'getMacProducts']);

// API Apple Music
Route::get('/api/apple-music', [AppleMusicController::class, 'search']);
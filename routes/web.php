<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ContactoController;
use App\Http\Controllers\Admin\ProyectoController;
use App\Http\Controllers\Admin\MensajeController;
use App\Http\Controllers\Auth\LoginController;

// Frontend
Route::get('/', [HomeController::class, 'index'])->name('home');

// Auth
Route::get('/login', [LoginController::class, 'showLogin'])->name('login');
Route::post('/login', [LoginController::class, 'login'])->name('login.post');
Route::post('/logout', [LoginController::class, 'logout'])->name('logout');

// API Contacto
Route::post('/api/contacto', [ContactoController::class, 'store'])->name('contacto.store');

// Admin (protegido con auth)
Route::prefix('admin')->name('admin.')->middleware('auth')->group(function () {
    Route::get('/', function () {
        return view('admin.dashboard');
    })->name('dashboard');

    Route::resource('proyectos', ProyectoController::class)->except(['show']);
    Route::get('mensajes', [MensajeController::class, 'index'])->name('mensajes.index');
    Route::get('mensajes/{mensaje}', [MensajeController::class, 'show'])->name('mensajes.show');
    Route::delete('mensajes/{mensaje}', [MensajeController::class, 'destroy'])->name('mensajes.destroy');
});

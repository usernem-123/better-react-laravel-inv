<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StocksController;
use App\Http\Controllers\EUController;

Route::get('/stocks', [StocksController::class, 'fetchStock']);
Route::post('/auth/register', [EUController::class, 'registerUser']);
Route::post('/auth/login', [EUController::class, 'loginUser']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/auth/user', [EUController::class, 'getUser']);
});
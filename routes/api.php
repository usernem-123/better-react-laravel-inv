<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StocksController;
use App\Http\Controllers\EUController;

Route::controller(StocksController::class)->prefix('stocks')->group(function () {
    Route::get('/', 'fetchStock');
    Route::post('/add', 'addStock');
    Route::put('/{id}', 'updateStock');
    Route::delete('/{id}', 'deleteStock');
});

Route::post('/auth/register', [EUController::class, 'registerUser']);
Route::post('/auth/login', [EUController::class, 'loginUser']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/auth/user', [EUController::class, 'getUser']);
});
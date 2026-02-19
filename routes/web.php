<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EUController;
use App\Http\Controllers\StocksController;

Route::post('/api/auth/register', [EUController::class, 'registerUser']);
Route::post('/api/auth/login', [EUController::class, 'loginUser']);
Route::post('/api/auth/logout', [EUController::class, 'logout']);

Route::middleware('auth')->group(function () {
    Route::get('/api/auth/user', [EUController::class, 'getUser']);
    Route::get('/api/users', [EUController::class, 'getUsers']);

    Route::controller(StocksController::class)->prefix('/api/stocks')->group(function () {
        Route::get('/', 'fetchStock');
        Route::post('/add', 'addStock');
        Route::put('/{id}', 'updateStock');
        Route::delete('/{id}', 'deleteStock');
    });
});

Route::get('/{any}', function () {
    return view('app');
})->where('any', '.*');
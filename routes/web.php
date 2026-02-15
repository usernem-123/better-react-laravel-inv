<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EUController;

Route::post('/auth/logout', [EUController::class, 'logout']);

Route::get('/{any}', function () {
    return view('app');
})->where('any', '.*');
<?php

use App\Http\Controllers\ApproController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::post('/products', [ApproController::class, 'store']);
Route::get('/historique',[ApproController::class,'historique']);
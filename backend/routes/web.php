<?php

use App\Http\Controllers\ApproController;
use Illuminate\Support\Facades\Route;


    Route::post('/appro', [ApproController::class, 'store']); 
    Route::get('/stats', [ApproController::class, 'index']);           // Stats from DB
    Route::get('/historique', [ApproController::class, 'historique']); // Liste produits (search + filter)
    Route::get('/excel_count', [ApproController::class, 'excelCount']);
    Route::get('/livraisons', [ApproController::class, 'livraisons']);
    Route::post('/import_excel', [ApproController::class, 'import_excel']);
    Route::get('/last_excel', [ApproController::class, 'last_excel']);
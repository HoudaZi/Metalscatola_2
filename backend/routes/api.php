<?php

use App\Http\Controllers\ApproController;
use Illuminate\Support\Facades\Route;


Route::post('/import_excel', [ApproController::class, 'import_excel']);
// Route::prefix('v1')->group(function () {
    
//     Route::post('/appro', [ApproController::class, 'store']);           // Ajouter / Update produit
//     Route::get('/stats', [ApproController::class, 'stats']);           // Stats from DB
//     Route::get('/historique', [ApproController::class, 'historique']); // Liste produits (search + filter)
//     Route::get('/excel_count', [ApproController::class, 'excelCount']);
//     Route::get('/livraisons', [ApproController::class, 'livraisons']);
//     Route::get('/import_excel', [ApproController::class, 'import_excel']);
//     Route::get('/last_excel', [ApproController::class, 'last_excel']);
// });
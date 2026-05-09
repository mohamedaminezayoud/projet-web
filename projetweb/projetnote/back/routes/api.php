<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\NoteController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// --- ROUTES PUBLIQUES ---
// Ces routes sont accessibles sans jeton (token)
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);


// --- ROUTES PROTÉGÉES ---
// L'utilisateur doit être connecté (avoir un token valide) pour y accéder
Route::middleware('auth:sanctum')->group(function () {
    Route::delete('/notes/{id}', [NoteController::class, 'destroy']);
Route::put('/notes/{id}', [NoteController::class, 'update']);
    
    // Déconnexion
    Route::post('/logout', [AuthController::class, 'logout']);

    // Gestion des Notes (CRUD)
    Route::get('/notes', [NoteController::class, 'index']);          // Afficher toutes les notes
    Route::post('/notes', [NoteController::class, 'store']);         // Créer une nouvelle note
    Route::put('/notes/{id}', [NoteController::class, 'update']);     // Modifier une note existante
    Route::delete('/notes/{id}', [NoteController::class, 'destroy']); // Supprimer une note
    
});
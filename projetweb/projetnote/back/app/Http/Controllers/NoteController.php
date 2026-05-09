<?php

namespace App\Http\Controllers;

use App\Models\Note;
use Illuminate\Http\Request;

class NoteController extends Controller
{
    /**
     * Lister les notes de l'utilisateur connecté.
     * Les notes sont triées de la plus récente à la plus ancienne.
     */
    public function index()
    {
        return auth()->user()->notes()->orderBy('created_at', 'desc')->get();
    }

    /**
     * Créer une nouvelle note.
     * Validation : Titre obligatoire (max 100 car.) et priorité limitée aux 3 choix.
     */
    public function store(Request $request)
    {
        $fields = $request->validate([
            'title' => 'required|max:100',
            'content' => 'nullable',
            'priority' => 'required|in:Basse,Moyenne,Haute'
        ]);

        return auth()->user()->notes()->create($fields);
    }

    /**
     * Modifier une note existante.
     * Sécurité : On vérifie que la note appartient bien à l'utilisateur connecté.
     */
    public function update(Request $request, $id)
    {
        // On cherche la note parmi celles de l'utilisateur uniquement
        $note = Note::where('user_id', auth()->id())->findOrFail($id);
        
        $note->update($request->only(['title', 'content', 'priority']));
        
        return response()->json($note);
    }

    /**
     * Supprimer une note.
     * Sécurité : fail() si l'ID n'existe pas ou n'appartient pas à l'utilisateur.
     */
    public function destroy($id)
    {
        $note = Note::where('user_id', auth()->id())->findOrFail($id);
        $note->delete();

        return response()->json(['message' => 'Note supprimée avec succès']);
    }
}
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Note extends Model
{
    use HasFactory;

    // Cette ligne est OBLIGATOIRE pour autoriser l'envoi des données
    protected $fillable = [
        'title',
        'content',
        'priority',
        'user_id'
    ];

    // Relation inverse : Une note appartient à un utilisateur
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
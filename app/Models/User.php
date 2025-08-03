<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    // Indichiamo i campi modificabili
    protected $fillable = [
        'username',
        'email',
        'password',
    ];

    // Campi nascosti quando l'utente viene convertito in JSON
    protected $hidden = [
        'password',
        'remember_token',
    ];

    // Relazione: un utente ha molte recensioni
    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

    // Relazione: un utente ha un carrello
    public function cart()
    {
        return $this->hasOne(Cart::class);
    }

    // Se non usi email_verified_at puoi rimuovere 'casts'
}

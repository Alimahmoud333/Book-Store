<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Author extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'birthdate',
        'deathdate',
        'age',
        'image',
        'bio'
    ];

    public function books()
    {
        return $this->hasMany(Book::class);
    }
}
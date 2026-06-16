<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Address extends Model
{
    use HasFactory;

    protected $fillable = [
        'order_id',
        'full_name',
        'phone',
        'country',
        'city',
        'street_address',
        'postal_code',
        'latitude',
        'longitude'
    ];

    // Relations

    public function order()
    {
        return $this->belongsTo(Order::class);
    }
}
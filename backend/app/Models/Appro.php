<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Appro extends Model
{
    use HasFactory;

    protected $table = 'appro';

    protected $fillable = [
        'ref',
        'description',
        'format',
        'client',
        'stock_pf',
        'stock_fb',
        'stock',
        'arrivage',
        'cde_italie',
        'couverture'
    ];
}

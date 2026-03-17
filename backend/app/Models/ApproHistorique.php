<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ApproHistorique extends Model
{
    use HasFactory;
    protected $table = 'appro_historique';

    public $timestamps = false;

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
        'couverture',
        'action',
        'created_at'
    ];
}

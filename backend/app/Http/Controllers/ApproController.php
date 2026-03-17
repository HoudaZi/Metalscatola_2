<?php

namespace App\Http\Controllers;

use App\Models\Appro;
use Illuminate\Container\Attributes\DB;
use Illuminate\Http\Request;

class ApproController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'ref' => 'required',
            'description' => 'nullable',
            'format' => 'required',
            'client' => 'nullable',
            'stock_pf' => 'integer',
            'stock_fb' => 'integer',
            'arrivage' => 'integer',
            'cde_italie' => 'integer',
        ]);

        $product = Appro::updateOrCreate(
            ['ref' => $data['ref']],
            $data
        );

        return response()->json([
            "success" => true,
            "product" => $product
        ]);
    }

    public function historique(Request $request)
    {
        $search = $request->search;

        $query = DB::table('appro_historique');

        if($search){
            $query->where('ref','like',"%$search%")
            ->orWhere('description','like',"%$search%")
            ->orWhere('client','like',"%$search%");
        }

        return $query->orderBy('date_import','desc')->get();
    }
}

<?php

namespace App\Http\Controllers;

use App\Models\Appro;
use Illuminate\Support\Facades\DB;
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
    public function stats(){
$d109 = Appro::where('format','D109')->sum(DB::raw('stock_pf + stock_fb'));
$d180 = Appro::where('format','D180')->sum(DB::raw('stock_pf + stock_fb'));
$d305 = Appro::where('format','D305')->sum(DB::raw('stock_pf + stock_fb'));
        return response()->json(['d109'=>$d109,'d180'=>$d180,'d305'=>$d305]);
    }

 // Historique avec recherche et filtre par format
    public function historique(Request $request){
        $search = $request->query('search');
        $format = $request->query('format');

        $query = Appro::query();

        if($search){
            $query->where('ref','like','%'.$search.'%')
                  ->orWhere('description','like','%'.$search.'%')
                  ->orWhere('client','like','%'.$search.'%');
        }

        if($format){
            $query->where('format',$format);
        }

        $products = $query->orderBy('created_at','desc')->get();
        return response()->json($products);
    }

}

<?php

namespace App\Http\Controllers;

use App\Models\Appro;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;

class ApproController extends Controller
{


    public function index()
    {
        return response()->json([
            'd109' => 120,
            'd180' => 80,
            'd305' => 50,
            'total_pf' => 250,
            'total_fb' => 200,
            'total_references' => 450
        ]);

    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'ref' => 'required|string',
            'description' => 'required|string',
            'format' => 'required|string',
            'client' => 'nullable|string',
            'stock_pf' => 'required|integer',
            'stock_fb' => 'required|integer',
            'arrivage' => 'required|integer',
            'cde_italie' => 'required|integer',
        ]);

        $data['stock'] = $data['stock_pf'] + $data['stock_fb'];
        $data['couverture'] = $data['stock'] + $data['arrivage'] + $data['cde_italie'];

        $product = Appro::updateOrCreate(
            ['ref' => $data['ref']],
            $data
        );

        return response()->json([
            "success" => true,
            "product" => $product
        ]);
    }

    // public function import_excel()
    // {
    //     return response()->json([
    //         "message" => "Import en cours..."
    //     ]);
    // }
    public function import_excel(Request $request)
    {
        echo "i am herer";
        $rows = $request->input('rows', []);

        return response()->json([
            "success" => true,
            "imported" => count($rows),
            "errors" => 0
        ]);
    }








    public function stats()
    {
        return response()->json([
            'd109' => Appro::where('format','D109')->sum(DB::raw('stock_pf + stock_fb')),
            'd180' => Appro::where('format','D180')->sum(DB::raw('stock_pf + stock_fb')),
            'd305' => Appro::where('format','D305')->sum(DB::raw('stock_pf + stock_fb')),
        ]);
    }

    public function historique(Request $request)
    {
        $search = $request->query('search');
        $format = $request->query('format');

        $query = Appro::query();
        if ($search) {
            $query->where(function($q) use ($search){
                $q->where('ref','like','%'.$search.'%')
                  ->orWhere('description','like','%'.$search.'%')
                  ->orWhere('client','like','%'.$search.'%');
            });
        }

        if ($format) {
            $query->where('format',$format);
        }

        return response()->json(
            $query->orderBy('created_at','desc')->get()
        );
    }


    public function livraisons()
    {
        return response()->json([]);
    }

    public function last_excel()
    {
        return response()->json([]);
    }
    public function excelCount()
    {
        return response()->json([
            'total' => 100
        ]);
    }
}
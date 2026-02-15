<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\StocksModel;

class StocksController extends Controller
{
    public function fetchStock(){
        $s = StocksModel::all();
        return response()->json($s);
    }
}

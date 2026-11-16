<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Regime;
use Illuminate\Http\Request;

class RegimeController extends Controller
{
    public function index()
    {
        return Regime::all();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'libelle' => 'required|string|unique:regimes,libelle',
        ]);

        return Regime::create($data);
    }

    public function show(Regime $regime)
    {
        return $regime->load('menus');
    }

    public function update(Request $request, Regime $regime)
    {
        $data = $request->validate([
            'libelle' => 'required|string|unique:regimes,libelle,' . $regime->id,
        ]);

        $regime->update($data);

        return $regime;
    }

    public function destroy(Regime $regime)
    {
        $regime->delete();

        return response()->json(['message' => 'Régime supprimé']);
    }
}

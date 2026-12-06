<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Theme;
use Illuminate\Http\Request;

class ThemeController extends Controller
{
    public function index()
    {
        return Theme::all();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'libelle' => 'required|string|unique:themes,libelle',
        ]);

        return Theme::create($data);
    }

    public function show(Theme $theme)
    {
        return $theme;
    }

    public function update(Request $request, Theme $theme)
    {
        $data = $request->validate([
            'libelle' => 'required|string|unique:themes,libelle,' . $theme->id,
        ]);

        $theme->update($data);

        return $theme;
    }

    public function destroy(Theme $theme)
    {
        $theme->delete();

        return response()->json(['message' => 'Thème supprimé']);
    }
}

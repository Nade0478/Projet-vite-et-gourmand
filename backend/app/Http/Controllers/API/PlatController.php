<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Plat;
use Illuminate\Http\Request;

class PlatController extends Controller
{
    public function index()
    {
        return Plat::with(['menu', 'allergenes'])->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'titre_plat' => 'required|string',
            'description' => 'nullable|string',
            'photo_path' => 'nullable|string',
            'allergenes_ids' => 'nullable|array',
            'allergenes_ids.*' => 'exists:allergenes,id',
        ]);

        $plat = Plat::create([
            'titre_plat' => $data['titre_plat'],
            'description' => $data['description'] ?? null,
            'photo_path' => $data['photo_path'] ?? null,
        ]);

        $plat->allergenes()->sync($data['allergenes_ids'] ?? []);

        return $plat->load(['menu', 'allergenes']);
    }

    public function show(Plat $plat)
    {
        return $plat->load(['menu', 'allergenes']);
    }

    public function update(Request $request, Plat $plat)
    {
        $data = $request->validate([
            'titre_plat' => 'sometimes|string',
            'description' => 'sometimes|nullable|string',
            'photo_path' => 'sometimes|nullable|string',
            'allergenes_ids' => 'sometimes|array',
            'allergenes_ids.*' => 'exists:allergenes,id',
        ]);

        $plat->update(collect($data)->except('allergenes_ids')->toArray());

        if (array_key_exists('allergenes_ids', $data)) {
            $plat->allergenes()->sync($data['allergenes_ids']);
        }

        return $plat->load(['menu', 'allergenes']);
    }

    public function destroy(Plat $plat)
    {
        $plat->delete();

        return response()->json(['message' => 'Plat supprimé']);
    }
}

<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Proyecto;
use Illuminate\Http\Request;

class ProyectoController extends Controller
{
    public function index()
    {
        $proyectos = Proyecto::orderBy('orden')->get();
        return view('admin.proyectos.index', compact('proyectos'));
    }

    public function create()
    {
        return view('admin.proyectos.create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'titulo' => 'required|string|max:255',
            'descripcion' => 'required|string',
            'imagen' => 'nullable|image|max:2048',
            'url' => 'nullable|url',
            'tecnologias' => 'nullable|string',
            'orden' => 'nullable|integer',
        ]);

        if ($request->hasFile('imagen')) {
            $validated['imagen'] = $request->file('imagen')->store('proyectos', 'public');
        }

        $validated['activo'] = $request->boolean('activo');
        Proyecto::create($validated);

        return redirect()->route('admin.proyectos.index')->with('success', 'Proyecto creado correctamente');
    }

    public function edit(Proyecto $proyecto)
    {
        return view('admin.proyectos.edit', compact('proyecto'));
    }

    public function update(Request $request, Proyecto $proyecto)
    {
        $validated = $request->validate([
            'titulo' => 'required|string|max:255',
            'descripcion' => 'required|string',
            'imagen' => 'nullable|image|max:2048',
            'url' => 'nullable|url',
            'tecnologias' => 'nullable|string',
            'orden' => 'nullable|integer',
        ]);

        if ($request->hasFile('imagen')) {
            $validated['imagen'] = $request->file('imagen')->store('proyectos', 'public');
        }

        $validated['activo'] = $request->boolean('activo');
        $proyecto->update($validated);

        return redirect()->route('admin.proyectos.index')->with('success', 'Proyecto actualizado correctamente');
    }

    public function destroy(Proyecto $proyecto)
    {
        $proyecto->delete();
        return redirect()->route('admin.proyectos.index')->with('success', 'Proyecto eliminado correctamente');
    }
}

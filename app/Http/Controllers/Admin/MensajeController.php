<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Mensaje;
use Illuminate\Http\Request;

class MensajeController extends Controller
{
    public function index()
    {
        $mensajes = Mensaje::latest()->get();
        return view('admin.mensajes', compact('mensajes'));
    }

    public function show(Mensaje $mensaje)
    {
        $mensaje->update(['leido' => true]);
        return response()->json($mensaje);
    }

    public function destroy(Mensaje $mensaje)
    {
        $mensaje->delete();
        return response()->json(['success' => true]);
    }
}

<?php

namespace App\Http\Controllers;

use App\Models\Proyecto;
use App\Models\Mensaje;
use Illuminate\Http\Request;

class HomeController extends Controller
{
    public function index()
    {
        $proyectos = Proyecto::activos()->get();
        return view('welcome', compact('proyectos'));
    }
}

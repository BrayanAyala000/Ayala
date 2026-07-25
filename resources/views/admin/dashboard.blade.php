@extends('layouts.admin')

@section('title', 'Dashboard')

@section('content')
<div class="row">
  <div class="col-lg-3 col-6">
    <div class="small-box bg-info">
      <div class="inner">
        <h3>{{ \App\Models\Proyecto::count() }}</h3>
        <p>Proyectos</p>
      </div>
      <div class="icon"><i class="fas fa-folder"></i></div>
      <a href="{{ route('admin.proyectos.index') }}" class="small-box-footer">Ver más <i class="fas fa-arrow-circle-right"></i></a>
    </div>
  </div>
  <div class="col-lg-3 col-6">
    <div class="small-box bg-success">
      <div class="inner">
        <h3>{{ \App\Models\Mensaje::count() }}</h3>
        <p>Mensajes</p>
      </div>
      <div class="icon"><i class="fas fa-envelope"></i></div>
      <a href="{{ route('admin.mensajes.index') }}" class="small-box-footer">Ver más <i class="fas fa-arrow-circle-right"></i></a>
    </div>
  </div>
  <div class="col-lg-3 col-6">
    <div class="small-box bg-warning">
      <div class="inner">
        <h3>{{ \App\Models\Mensaje::where('leido', false)->count() }}</h3>
        <p>Sin leer</p>
      </div>
      <div class="icon"><i class="fas fa-exclamation-triangle"></i></div>
      <a href="{{ route('admin.mensajes.index') }}" class="small-box-footer">Ver más <i class="fas fa-arrow-circle-right"></i></a>
    </div>
  </div>
  <div class="col-lg-3 col-6">
    <div class="small-box bg-danger">
      <div class="inner">
        <h3>{{ \App\Models\Proyecto::where('activo', true)->count() }}</h3>
        <p>Publicados</p>
      </div>
      <div class="icon"><i class="fas fa-check-circle"></i></div>
      <a href="{{ route('admin.proyectos.index') }}" class="small-box-footer">Ver más <i class="fas fa-arrow-circle-right"></i></a>
    </div>
  </div>
</div>
@endsection

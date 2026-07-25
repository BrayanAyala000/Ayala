@extends('layouts.admin')

@section('title', 'Editar Proyecto')

@section('content')
<div class="card card-warning">
  <div class="card-header">
    <h3 class="card-title">Editar: {{ $proyecto->titulo }}</h3>
  </div>
  <form method="POST" action="{{ route('admin.proyectos.update', $proyecto) }}" enctype="multipart/form-data">
    @csrf
    @method('PUT')
    <div class="card-body">
      <div class="form-group">
        <label>Título *</label>
        <input type="text" name="titulo" class="form-control @error('titulo') is-invalid @enderror" value="{{ old('titulo', $proyecto->titulo) }}" required>
        @error('titulo')<span class="text-danger">{{ $message }}</span>@enderror
      </div>
      <div class="form-group">
        <label>Descripción *</label>
        <textarea name="descripcion" class="form-control @error('descripcion') is-invalid @enderror" rows="4" required>{{ old('descripcion', $proyecto->descripcion) }}</textarea>
        @error('descripcion')<span class="text-danger">{{ $message }}</span>@enderror
      </div>
      @if($proyecto->imagen)
      <div class="form-group">
        <label>Imagen actual:</label><br>
        <img src="{{ asset('storage/'.$proyecto->imagen) }}" width="150" class="img-thumbnail">
      </div>
      @endif
      <div class="row">
        <div class="col-md-6">
          <div class="form-group">
            <label>Nueva imagen</label>
            <input type="file" name="imagen" class="form-control" accept="image/*">
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label>URL</label>
            <input type="url" name="url" class="form-control" value="{{ old('url', $proyecto->url) }}">
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-md-4">
          <div class="form-group">
            <label>Tecnologías</label>
            <input type="text" name="tecnologias" class="form-control" value="{{ old('tecnologias', $proyecto->tecnologias) }}">
          </div>
        </div>
        <div class="col-md-4">
          <div class="form-group">
            <label>Orden</label>
            <input type="number" name="orden" class="form-control" value="{{ old('orden', $proyecto->orden) }}">
          </div>
        </div>
        <div class="col-md-4">
          <div class="form-group">
            <label>Estado</label>
            <select name="activo" class="form-control">
              <option value="1" {{ $proyecto->activo ? 'selected' : '' }}>Activo</option>
              <option value="0" {{ !$proyecto->activo ? 'selected' : '' }}>Inactivo</option>
            </select>
          </div>
        </div>
      </div>
    </div>
    <div class="card-footer">
      <button type="submit" class="btn btn-warning"><i class="fas fa-save"></i> Actualizar</button>
      <a href="{{ route('admin.proyectos.index') }}" class="btn btn-secondary">Cancelar</a>
    </div>
  </form>
</div>
@endsection

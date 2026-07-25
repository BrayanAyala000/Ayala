@extends('layouts.admin')

@section('title', 'Nuevo Proyecto')

@section('content')
<div class="card card-primary">
  <div class="card-header">
    <h3 class="card-title">Crear Proyecto</h3>
  </div>
  <form method="POST" action="{{ route('admin.proyectos.store') }}" enctype="multipart/form-data">
    @csrf
    <div class="card-body">
      <div class="form-group">
        <label>Título *</label>
        <input type="text" name="titulo" class="form-control @error('titulo') is-invalid @enderror" value="{{ old('titulo') }}" required>
        @error('titulo')<span class="text-danger">{{ $message }}</span>@enderror
      </div>
      <div class="form-group">
        <label>Descripción *</label>
        <textarea name="descripcion" class="form-control @error('descripcion') is-invalid @enderror" rows="4" required>{{ old('descripcion') }}</textarea>
        @error('descripcion')<span class="text-danger">{{ $message }}</span>@enderror
      </div>
      <div class="row">
        <div class="col-md-6">
          <div class="form-group">
            <label>Imagen</label>
            <input type="file" name="imagen" class="form-control" accept="image/*">
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label>URL</label>
            <input type="url" name="url" class="form-control" value="{{ old('url') }}" placeholder="https://...">
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-md-6">
          <div class="form-group">
            <label>Tecnologías</label>
            <input type="text" name="tecnologias" class="form-control" value="{{ old('tecnologias') }}" placeholder="HTML, CSS, JS, Laravel">
          </div>
        </div>
        <div class="col-md-3">
          <div class="form-group">
            <label>Orden</label>
            <input type="number" name="orden" class="form-control" value="{{ old('orden', 0) }}">
          </div>
        </div>
        <div class="col-md-3">
          <div class="form-group">
            <label>Estado</label>
            <select name="activo" class="form-control">
              <option value="1">Activo</option>
              <option value="0">Inactivo</option>
            </select>
          </div>
        </div>
      </div>
    </div>
    <div class="card-footer">
      <button type="submit" class="btn btn-success"><i class="fas fa-save"></i> Guardar</button>
      <a href="{{ route('admin.proyectos.index') }}" class="btn btn-secondary">Cancelar</a>
    </div>
  </form>
</div>
@endsection

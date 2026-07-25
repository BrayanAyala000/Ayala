@extends('layouts.admin')

@section('title', 'Proyectos')

@section('content')
<div class="card">
  <div class="card-header">
    <h3 class="card-title">Mis Proyectos</h3>
    <div class="card-tools">
      <a href="{{ route('admin.proyectos.create') }}" class="btn btn-success btn-sm">
        <i class="fas fa-plus"></i> Nuevo
      </a>
    </div>
  </div>
  <div class="card-body table-responsive p-0">
    <table class="table table-hover text-nowrap">
      <thead>
        <tr>
          <th>#</th>
          <th>Título</th>
          <th>Tecnologías</th>
          <th>Estado</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        @forelse($proyectos as $p)
        <tr>
          <td>{{ $p->id }}</td>
          <td>{{ $p->titulo }}</td>
          <td><span class="badge badge-info">{{ $p->tecnologias ?: 'N/A' }}</span></td>
          <td>
            @if($p->activo)
              <span class="badge badge-success">Activo</span>
            @else
              <span class="badge badge-secondary">Inactivo</span>
            @endif
          </td>
          <td>
            <a href="{{ route('admin.proyectos.edit', $p) }}" class="btn btn-warning btn-sm"><i class="fas fa-edit"></i></a>
            <button class="btn btn-danger btn-sm delete-btn" data-id="{{ $p->id }}">
              <i class="fas fa-trash"></i>
            </button>
          </td>
        </tr>
        @empty
        <tr><td colspan="5" class="text-center">No hay proyectos aún</td></tr>
        @endforelse
      </tbody>
    </table>
  </div>
</div>
@endsection

@push('js')
<script>
document.querySelectorAll('.delete-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const id = this.dataset.id;
    Swal.fire({
      title: '¿Eliminar proyecto?',
      text: 'No se podrá recuperar',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminar'
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`/admin/proyectos/${id}`, {
          method: 'DELETE',
          headers: { 'X-CSRF-TOKEN': '{{ csrf_token() }}' }
        }).then(() => location.reload());
      }
    });
  });
});
</script>
@endpush

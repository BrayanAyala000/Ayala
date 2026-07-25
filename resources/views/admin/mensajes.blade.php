@extends('layouts.admin')

@section('title', 'Mensajes')

@section('content')
<div class="card">
  <div class="card-header">
    <h3 class="card-title">Mensajes de Contacto</h3>
  </div>
  <div class="card-body table-responsive p-0">
    <table class="table table-hover text-nowrap">
      <thead>
        <tr>
          <th>Estado</th>
          <th>Nombre</th>
          <th>Email</th>
          <th>Asunto</th>
          <th>Fecha</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        @forelse($mensajes as $m)
        <tr style="{{ !$m->leido ? 'font-weight:bold;background:#f8f9fa;' : '' }}">
          <td>
            @if($m->leido)
              <i class="fas fa-envelope-open text-muted"></i>
            @else
              <i class="fas fa-envelope text-primary"></i>
            @endif
          </td>
          <td>{{ $m->nombre }}</td>
          <td>{{ $m->email }}</td>
          <td>{{ $m->asunto ?: 'Sin asunto' }}</td>
          <td>{{ $m->created_at->format('d/m/Y H:i') }}</td>
          <td>
            <button class="btn btn-info btn-sm view-msg" data-id="{{ $m->id }}" data-nombre="{{ $m->nombre }}" data-email="{{ $m->email }}" data-asunto="{{ $m->asunto }}" data-mensaje="{{ $m->mensaje }}">
              <i class="fas fa-eye"></i>
            </button>
            <button class="btn btn-danger btn-sm delete-msg" data-id="{{ $m->id }}">
              <i class="fas fa-trash"></i>
            </button>
          </td>
        </tr>
        @empty
        <tr><td colspan="6" class="text-center">No hay mensajes</td></tr>
        @endforelse
      </tbody>
    </table>
  </div>
</div>
@endsection

@push('js')
<script>
document.querySelectorAll('.view-msg').forEach(btn => {
  btn.addEventListener('click', function() {
    Swal.fire({
      title: this.dataset.nombre,
      html: `<p><b>Email:</b> ${this.dataset.email}</p><p><b>Asunto:</b> ${this.dataset.asunto || 'N/A'}</p><hr><p>${this.dataset.mensaje}</p>`,
      icon: 'info',
      confirmButtonText: 'Cerrar'
    });
    // Mark as read
    fetch(`/admin/mensajes/${this.dataset.id}`);
  });
});

document.querySelectorAll('.delete-msg').forEach(btn => {
  btn.addEventListener('click', function() {
    const id = this.dataset.id;
    Swal.fire({
      title: '¿Eliminar mensaje?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Eliminar'
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`/admin/mensajes/${id}`, {
          method: 'DELETE',
          headers: { 'X-CSRF-TOKEN': '{{ csrf_token() }}' }
        }).then(() => location.reload());
      }
    });
  });
});
</script>
@endpush

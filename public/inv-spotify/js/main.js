// ============ SPOTIFY ============
const defaultConfig = {
  evento: {
    tipo: "Fiesta de Cumpleaños",
    honor: "María García",
    edad: "25",
    fecha: "2026-08-15T18:00:00",
    lugar: "Salón de Eventos La Estancia",
    direccion: "Av. Libertador 1234, Ciudad",
    "ubicacion maps": "https://maps.google.com/?q=-34.603724,-58.381592",
    "dress code": "Casual elegante"
  },
  rsvp: { googleForm: "#" },
  desarrollador: { nombre: "Brayan Ayala", whatsapp: "+59176527516", facebook: "brayan.k.ayala.rgs" }
};

let cfg = defaultConfig;

async function loadConfig() {
  try {
    const res = await fetch('config.json');
    if (res.ok) cfg = await res.json();
  } catch(e) {}

  const e = cfg.evento;
  const fecha = new Date(e.fecha);
  const fechaStr = fecha.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  const horaStr = fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

  document.getElementById('sp-name').textContent = e.honor;
  document.getElementById('sp-edad').textContent = `Cumple ${e.edad} años`;
  document.getElementById('sp-place').textContent = e.lugar;
  document.getElementById('sp-date').textContent = fechaStr;
  document.getElementById('sp-place2').textContent = e.lugar;
  document.getElementById('sp-address').textContent = e.direccion;
  document.getElementById('sp-date2').textContent = fechaStr;
  document.getElementById('sp-time').textContent = horaStr;
  document.getElementById('sp-dress').textContent = e["dress code"];
  document.getElementById('sp-np-title').textContent = e.honor;

  // Dev links
  if (cfg.desarrollador) {
    document.getElementById('sp-dev-wa').href = `https://wa.me/${cfg.desarrollador.whatsapp.replace(/[^0-9]/g, '')}`;
    document.getElementById('sp-dev-fb').href = `https://www.facebook.com/${cfg.desarrollador.facebook}`;
  }

  // Track clicks
  document.querySelectorAll('.sp-track[data-action]').forEach(track => {
    track.addEventListener('click', () => {
      const action = track.dataset.action;
      if (action === 'maps') window.open(e["ubicacion maps"], '_blank');
      if (action === 'rsvp') window.open(cfg.rsvp?.googleForm || '#', '_blank');
      if (action === 'share') {
        const text = `🎵 ¡Escucha la playlist de la fiesta!\n🎉 ${e.tipo} de ${e.honor}\n📅 ${fechaStr}\n📍 ${e.lugar}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
      }
    });
  });

  // Share button
  document.getElementById('sp-share-btn').addEventListener('click', () => {
    const text = `🎵 ¡Escucha la playlist de la fiesta!\n🎉 ${e.tipo} de ${e.honor}\n📅 ${fechaStr}\n📍 ${e.lugar}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  });
}

document.addEventListener('DOMContentLoaded', loadConfig);

// ============ INSTAGRAM ============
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
  carrusel: [{ src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800" }],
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
  const initials = e.honor.split(' ').map(n => n[0]).join('');
  const username = e.honor.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '');

  document.getElementById('ig-avatar').textContent = initials;
  document.getElementById('ig-nav-avatar').textContent = initials;
  document.getElementById('ig-username').textContent = username;
  document.getElementById('ig-caption-user').textContent = username;
  document.getElementById('ig-caption-text').textContent = `🎉 ¡Estás invitado/a a mi ${e.tipo.toLowerCase()}! No faltes 🥳`;
  document.getElementById('ig-location').textContent = `📍 ${e.lugar}`;
  document.getElementById('ig-date').textContent = fechaStr;
  document.getElementById('ig-time').textContent = horaStr;
  document.getElementById('ig-dress').textContent = `Dress code: ${e["dress code"]}`;
  document.getElementById('ig-rsvp-btn').href = cfg.rsvp?.googleForm || '#';

  if (cfg.carrusel[0]) {
    document.getElementById('ig-post-img').style.backgroundImage = `url('${cfg.carrusel[0].src}')`;
  }

  // Like button
  document.getElementById('ig-like').addEventListener('click', function() {
    this.classList.toggle('fa-regular');
    this.classList.toggle('fa-solid');
    this.classList.toggle('ig-liked');
  });

  // Share button
  document.getElementById('ig-share').addEventListener('click', () => {
    const text = `📱 ¡Mira esta invitación!\n🎉 ${e.tipo} de ${e.honor}\n📅 ${fechaStr}\n📍 ${e.lugar}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  });

  // Random likes
  document.getElementById('ig-likes-count').textContent = (Math.floor(Math.random() * 2000) + 500).toLocaleString();

  // Dev links
  if (cfg.desarrollador) {
    document.getElementById('ig-dev-wa').href = `https://wa.me/${cfg.desarrollador.whatsapp.replace(/[^0-9]/g, '')}`;
    document.getElementById('ig-dev-fb').href = `https://www.facebook.com/${cfg.desarrollador.facebook}`;
  }
}

document.addEventListener('DOMContentLoaded', loadConfig);

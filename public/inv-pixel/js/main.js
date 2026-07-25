// ============ PIXEL ART ============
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

  document.getElementById('pixel-name').textContent = e.honor;
  document.getElementById('pixel-age').textContent = e.edad;
  document.getElementById('pixel-date').textContent = fechaStr;
  document.getElementById('pixel-time').textContent = horaStr;
  document.getElementById('pixel-place').textContent = e.lugar;
  document.getElementById('pixel-address').textContent = e.direccion;
  document.getElementById('pixel-dress').textContent = e["dress code"];
  document.getElementById('pixel-maps').href = e["ubicacion maps"];
  document.getElementById('pixel-tipo2').textContent = e.tipo;
  document.getElementById('pixel-name2').textContent = e.honor;
  document.getElementById('pixel-date2').textContent = fechaStr;
  document.getElementById('pixel-place2').textContent = e.lugar;
  document.getElementById('pixel-rsvp').href = cfg.rsvp?.googleForm || '#';

  const shareText = `🎮 ¡Desbloquea tu invitación!\n🎉 ${e.tipo} de ${e.honor}\n📅 ${fechaStr}\n📍 ${e.lugar}`;
  document.getElementById('pixel-share').href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  if (cfg.desarrollador) {
    document.getElementById('pixel-dev-wa').href = `https://wa.me/${cfg.desarrollador.whatsapp.replace(/[^0-9]/g, '')}`;
    document.getElementById('pixel-dev-fb').href = `https://www.facebook.com/${cfg.desarrollador.facebook}`;
  }

  // Stars
  const starsEl = document.getElementById('pixel-stars');
  for (let i = 0; i < 30; i++) {
    const star = document.createElement('div');
    star.className = 'pixel-star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 1 + 's';
    starsEl.appendChild(star);
  }
}

function showScreen(id) {
  document.querySelectorAll('.pixel-screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

document.getElementById('pixel-start').addEventListener('click', () => showScreen('screen-levels'));

function copiarPixel(e) {
  e.preventDefault();
  navigator.clipboard.writeText(window.location.href).then(() => alert('¡Link copiado!'));
}

document.addEventListener('DOMContentLoaded', loadConfig);

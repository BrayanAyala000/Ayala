// ============ ANIME ============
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
  const fechaStr = fecha.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });
  const horaStr = fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

  // Intro
  document.getElementById('anime-name').textContent = e.honor;
  document.getElementById('anime-edad').textContent = `Level ${e.edad}`;

  // Invite
  document.getElementById('anime-date').textContent = fechaStr;
  document.getElementById('anime-time').textContent = horaStr;
  document.getElementById('anime-place').textContent = e.lugar;
  document.getElementById('anime-dress').textContent = e["dress code"];
  document.getElementById('anime-tipo').textContent = e.tipo;
  document.getElementById('anime-maps').href = e["ubicacion maps"];
  document.getElementById('anime-rsvp').href = cfg.rsvp?.googleForm || '#';

  const shareText = `🍥 ¡Activa tu poder!\n🎉 ${e.tipo} de ${e.honor}\n📅 ${fechaStr} ${horaStr}\n📍 ${e.lugar}`;
  document.getElementById('anime-share').href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  if (cfg.desarrollador) {
    document.getElementById('anime-dev-wa').href = `https://wa.me/${cfg.desarrollador.whatsapp.replace(/[^0-9]/g, '')}`;
    document.getElementById('anime-dev-fb').href = `https://www.facebook.com/${cfg.desarrollador.facebook}`;
  }
}

// NAVIGATION
document.getElementById('anime-start').addEventListener('click', () => {
  document.getElementById('screen-intro').classList.remove('active');
  document.getElementById('screen-invite').classList.add('active');
  animateInvite();
});

function animateInvite() {
  // Power level
  const fill = document.getElementById('anime-pl-fill');
  const value = document.getElementById('anime-pl-value');
  fill.style.width = '100%';

  let count = 0;
  const target = 9001;
  const increment = target / 60;
  const interval = setInterval(() => {
    count += increment;
    if (count >= target) {
      count = target;
      clearInterval(interval);
    }
    value.textContent = Math.floor(count).toLocaleString();
  }, 25);

  // Cards
  document.querySelectorAll('.anime-card').forEach((card, i) => {
    setTimeout(() => card.classList.add('visible'), 300 + i * 200);
  });
}

document.addEventListener('DOMContentLoaded', loadConfig);

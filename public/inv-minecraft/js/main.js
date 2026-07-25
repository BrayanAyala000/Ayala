// ============ MINECRAFT ============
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
  const fechaStr = fecha.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  const horaStr = fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

  document.getElementById('mc-name').textContent = e.honor;
  document.getElementById('mc-edad').textContent = `Cumple ${e.edad} años`;
  document.getElementById('mc-sign-text').textContent = `¡${e.tipo.toUpperCase()}!`;
  document.getElementById('mc-date').textContent = fechaStr;
  document.getElementById('mc-time').textContent = horaStr;
  document.getElementById('mc-place').textContent = e.lugar.split(' ')[0];
  document.getElementById('mc-address').textContent = e.direccion;
  document.getElementById('mc-dress').textContent = e["dress code"].split(' ')[0];
  document.getElementById('mc-maps').href = e["ubicacion maps"];
  document.getElementById('mc-rsvp').href = cfg.rsvp?.googleForm || '#';

  const shareText = `⛏️ ¡Reclama tu invitación!\n🎉 ${e.tipo} de ${e.honor}\n📅 ${fechaStr} ${horaStr}\n📍 ${e.lugar}`;
  document.getElementById('mc-share').href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  if (cfg.desarrollador) {
    document.getElementById('mc-dev-wa').href = `https://wa.me/${cfg.desarrollador.whatsapp.replace(/[^0-9]/g, '')}`;
    document.getElementById('mc-dev-fb').href = `https://www.facebook.com/${cfg.desarrollador.facebook}`;
  }

  // Click on sign, crafting table, or chest to open
  const openCard = () => document.getElementById('mc-overlay').classList.add('visible');
  document.getElementById('mc-sign').addEventListener('click', openCard);
  document.getElementById('mc-craft').addEventListener('click', openCard);
  document.getElementById('mc-chest').addEventListener('click', openCard);

  // Close overlay on click outside
  document.getElementById('mc-overlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
      e.currentTarget.classList.remove('visible');
    }
  });
}

document.addEventListener('DOMContentLoaded', loadConfig);

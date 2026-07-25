// ============ SUPER MARIO ============
let coins = 0;
let blocksOpened = 0;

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

  document.getElementById('mario-name').textContent = e.honor;
  document.getElementById('mario-edad').textContent = `Cumple ${e.edad} años`;
  document.getElementById('mario-date').textContent = fechaStr;
  document.getElementById('mario-time').textContent = horaStr;
  document.getElementById('mario-place').textContent = e.lugar;
  document.getElementById('mario-dress').textContent = e["dress code"];
  document.getElementById('mario-maps').href = e["ubicacion maps"];
  document.getElementById('mario-rsvp').href = cfg.rsvp?.googleForm || '#';

  const shareText = `🍄 ¡Recolecta tu invitación!\n🎉 ${e.tipo} de ${e.honor}\n📅 ${fechaStr} ${horaStr}\n📍 ${e.lugar}`;
  document.getElementById('mario-share').href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  if (cfg.desarrollador) {
    document.getElementById('mario-dev-wa').href = `https://wa.me/${cfg.desarrollador.whatsapp.replace(/[^0-9]/g, '')}`;
    document.getElementById('mario-dev-fb').href = `https://www.facebook.com/${cfg.desarrollador.facebook}`;
  }

  // Generate bricks
  const bricksEl = document.getElementById('mario-bricks');
  bricksEl.style.backgroundSize = '32px 30px';
}

// ============ BLOCKS ============
document.querySelectorAll('.mario-qblock').forEach(block => {
  block.addEventListener('click', function() {
    if (this.classList.contains('opened')) return;

    this.classList.add('hit');
    setTimeout(() => this.classList.remove('hit'), 300);

    coins++;
    document.getElementById('mario-coin-count').textContent = coins;

    setTimeout(() => {
      this.classList.add('opened');
      blocksOpened++;

      if (blocksOpened >= 3) {
        setTimeout(showInvitation, 500);
      }
    }, 300);
  });
});

// ============ INVITATION ============
function showInvitation() {
  document.getElementById('mario-overlay').classList.add('visible');
}

// ============ CLICK OUTSIDE ============
document.getElementById('mario-overlay').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) {
    e.currentTarget.classList.remove('visible');
  }
});

// ============ JUMP ON CLICK ============
document.querySelector('.mario-world').addEventListener('click', (e) => {
  const player = document.getElementById('mario-player');
  if (!e.target.closest('.mario-qblock')) {
    player.classList.add('jumping');
    setTimeout(() => player.classList.remove('jumping'), 500);
  }
});

document.addEventListener('DOMContentLoaded', loadConfig);

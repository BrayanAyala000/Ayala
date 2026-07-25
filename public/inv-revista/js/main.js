// ============ MAGAZINE ============
let currentPage = 0;
const pages = document.querySelectorAll('.mag-page');
const total = pages.length;

// ============ CONFIG ============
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
  carrusel: [
    { src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800" },
    { src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800" }
  ],
  rsvp: {
    googleForm: "https://docs.google.com/forms/d/e/1FAIpQLSdXXXXX/viewform"
  },
  desarrollador: {
    nombre: "Brayan Ayala",
    whatsapp: "+59176527516",
    facebook: "brayan.k.ayala.rgs"
  }
};

async function loadConfig() {
  let config = defaultConfig;
  try {
    const res = await fetch('config.json');
    if (res.ok) config = await res.json();
  } catch(e) {}

  const e = config.evento;
  const fecha = new Date(e.fecha);
  const fechaStr = fecha.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  const horaStr = fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

  // Cover
  document.getElementById('mag-name').textContent = e.honor;
  document.getElementById('mag-age').textContent = e.edad;
  document.getElementById('mag-date').textContent = fechaStr;

  // Details
  document.getElementById('mag-fecha').textContent = fechaStr;
  document.getElementById('mag-hora').textContent = horaStr;
  document.getElementById('mag-lugar').textContent = e.lugar;
  document.getElementById('mag-lugar2').textContent = e.lugar;
  document.getElementById('mag-direccion').textContent = e.direccion;
  document.getElementById('mag-dress').textContent = e["dress code"];
  document.getElementById('mag-btn-maps').href = e["ubicacion maps"];

  // Photos
  if (config.carrusel[0]) {
    document.getElementById('mag-photo-1').style.backgroundImage = `url('${config.carrusel[0].src}')`;
  }
  if (config.carrusel[1]) {
    document.getElementById('mag-photo-2').style.backgroundImage = `url('${config.carrusel[1].src}')`;
  }

  // Cover photo
  if (config.carrusel[0]) {
    document.getElementById('mag-cover-img').style.backgroundImage = `url('${config.carrusel[0].src}')`;
  }

  // RSVP
  document.getElementById('mag-rsvp-si').href = config.rsvp?.googleForm || '#';
  document.getElementById('mag-rsvp-no').href = config.rsvp?.googleForm || '#';

  // WhatsApp share
  const shareText = `🎉 ¡Estás invitado/a! ${e.tipo} de ${e.honor}\n📅 ${fechaStr} a las ${horaStr}\n📍 ${e.lugar}`;
  document.getElementById('mag-whatsapp').href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  // Dev links
  if (config.desarrollador) {
    document.getElementById('mag-dev-wa').href = `https://wa.me/${config.desarrollador.whatsapp.replace(/[^0-9]/g, '')}`;
    document.getElementById('mag-dev-fb').href = `https://www.facebook.com/${config.desarrollador.facebook}`;
  }
}

// ============ NAVIGATION ============
function goToPage(index) {
  if (index < 0 || index >= total) return;

  pages.forEach((p, i) => {
    p.classList.remove('active', 'prev');
    if (i < index) p.classList.add('prev');
    if (i === index) p.classList.add('active');
  });

  currentPage = index;
  updateNav();
}

function updateNav() {
  document.getElementById('mag-prev').disabled = currentPage === 0;
  document.getElementById('mag-next').disabled = currentPage === total - 1;

  document.querySelectorAll('.mag-nav-dots .dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentPage);
  });
}

// Dots
const dotsContainer = document.getElementById('mag-dots');
for (let i = 0; i < total; i++) {
  const dot = document.createElement('div');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goToPage(i));
  dotsContainer.appendChild(dot);
}

document.getElementById('mag-prev').addEventListener('click', () => goToPage(currentPage - 1));
document.getElementById('mag-next').addEventListener('click', () => goToPage(currentPage + 1));

// Touch swipe
let touchStartX = 0;
document.querySelector('.magazine').addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
});
document.querySelector('.magazine').addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) {
    diff > 0 ? goToPage(currentPage + 1) : goToPage(currentPage - 1);
  }
});

// Keyboard
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') goToPage(currentPage + 1);
  if (e.key === 'ArrowLeft') goToPage(currentPage - 1);
});

// Copy link
function copiarMag(e) {
  e.preventDefault();
  navigator.clipboard.writeText(window.location.href).then(() => {
    alert('¡Enlace copiado!');
  });
}

// Init
document.addEventListener('DOMContentLoaded', loadConfig);

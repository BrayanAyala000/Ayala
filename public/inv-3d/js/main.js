// ============ CUSTOM CURSOR ============
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX - 4 + 'px';
  cursor.style.top = mouseY - 4 + 'px';
});

function animateCursor() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  follower.style.left = followerX - 20 + 'px';
  follower.style.top = followerY - 20 + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover effect
document.querySelectorAll('a, button, [data-tilt]').forEach(el => {
  el.addEventListener('mouseenter', () => follower.classList.add('hover'));
  el.addEventListener('mouseleave', () => follower.classList.remove('hover'));
});

// ============ TILT EFFECT ============
document.querySelectorAll('[data-tilt]').forEach(el => {
  el.addEventListener('mousemove', e => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  el.addEventListener('mouseleave', () => {
    el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  });
});

// ============ PARALLAX ============
const container = document.getElementById('scroll-container');

container.addEventListener('scroll', () => {
  const scrollY = container.scrollTop;

  document.querySelectorAll('.parallax-bg').forEach(bg => {
    const speed = parseFloat(bg.dataset.speed) || 0.5;
    const section = bg.closest('.panel');
    const sectionTop = section.offsetTop;
    const offset = (scrollY - sectionTop) * speed;
    bg.style.transform = `translateY(${offset}px)`;
  });

  // Reveal elements
  document.querySelectorAll('[data-reveal]').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      el.classList.add('revealed');
    }
  });
});

// ============ GALLERY 3D ============
let galleryIndex = 0;
let galleryPhotos = [];

function initGallery(photos) {
  galleryPhotos = photos;
  const stack = document.getElementById('gallery-stack');
  const totalEl = document.getElementById('g3d-total');

  if (!stack || !photos || !photos.length) return;

  totalEl.textContent = photos.length;

  stack.innerHTML = photos.map((p, i) => `
    <div class="g3d-card ${i === 0 ? 'active' : i === 1 ? 'next' : 'hidden'}">
      <img src="${p.src}" alt="${p.titulo || ''}" loading="lazy">
    </div>
  `).join('');

  document.getElementById('gallery-prev').addEventListener('click', prevPhoto);
  document.getElementById('gallery-next').addEventListener('click', nextPhoto);

  // GLightbox
  const expandBtn = document.createElement('button');
  expandBtn.className = 'g3d-btn';
  expandBtn.innerHTML = '<i class="fa-solid fa-expand"></i>';
  expandBtn.style.marginLeft = '12px';
  expandBtn.addEventListener('click', () => {
    const temp = document.createElement('div');
    temp.style.display = 'none';
    photos.forEach(p => {
      const a = document.createElement('a');
      a.href = p.src;
      a.className = 'glightbox-3d';
      a.setAttribute('data-glightbox', `title: ${p.titulo || ''}`);
      temp.appendChild(a);
    });
    document.body.appendChild(temp);
    GLightbox({ selector: '.glightbox-3d', touchNavigation: true, loop: true }).open();
  });
  document.querySelector('.gallery-nav').appendChild(expandBtn);
}

function updateGallery() {
  const cards = document.querySelectorAll('.g3d-card');
  const total = cards.length;

  cards.forEach((card, i) => {
    card.classList.remove('active', 'prev', 'next', 'hidden');

    if (i === galleryIndex) {
      card.classList.add('active');
    } else if (i === (galleryIndex - 1 + total) % total) {
      card.classList.add('prev');
    } else if (i === (galleryIndex + 1) % total) {
      card.classList.add('next');
    } else {
      card.classList.add('hidden');
    }
  });

  document.getElementById('g3d-current').textContent = galleryIndex + 1;
}

function nextPhoto() {
  galleryIndex = (galleryIndex + 1) % galleryPhotos.length;
  updateGallery();
}

function prevPhoto() {
  galleryIndex = (galleryIndex - 1 + galleryPhotos.length) % galleryPhotos.length;
  updateGallery();
}

// ============ COUNTDOWN ============
function initCountdown(dateStr) {
  const target = new Date(dateStr).getTime();

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      ['c3d-days', 'c3d-hours', 'c3d-minutes', 'c3d-seconds'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = '00';
      });
      return;
    }

    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val).padStart(2, '0');
    };

    set('c3d-days', d);
    set('c3d-hours', h);
    set('c3d-minutes', m);
    set('c3d-seconds', s);
  }

  tick();
  setInterval(tick, 1000);
}

// ============ CONFIG ============
async function loadConfig() {
  try {
    const res = await fetch('config.json');
    const c = await res.json();
    apply(c);
    initCountdown(c.evento.fecha);
    initGallery(c.carrusel || []);
    setupRSVP(c.rsvp.googleForm);
    setupShare(c.contacto.whatsapp, c.evento.honor);
    setupDev(c.desarrollador);
  } catch (e) {
    initCountdown('2026-08-15T18:00:00');
  }
}

function apply(c) {
  const e = c.evento;
  document.title = e.honor;

  set('hero-name', e.honor);
  set('hero-age', e.edad);
  set('hero-date', fmtDate(e.fecha));
  set('d3d-fecha', fmtDate(e.fecha));
  set('d3d-hora', new Date(e.fecha).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' }));
  set('d3d-lugar', e.lugar);
  set('d3d-dress', e['dress code']);
  set('m3d-lugar', e.lugar);
  set('m3d-direccion', e.direccion);

  const map = document.getElementById('m3d-map-iframe');
  if (map && e['ubicacion maps']) {
    const m = e['ubicacion maps'].match(/q=(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (m) map.src = `https://maps.google.com/maps?q=${m[1]},${m[2]}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  }

  const btn = document.getElementById('m3d-btn');
  if (btn && e['ubicacion maps']) btn.href = e['ubicacion maps'];
}

function set(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function fmtDate(str) {
  return new Date(str).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}

function setupRSVP(url) {
  const y = document.getElementById('f3d-si');
  const n = document.getElementById('f3d-no');
  if (y) y.href = url;
  if (n) n.href = url;
}

function setupShare(wa, name) {
  const url = encodeURIComponent(window.location.href);
  const msg = encodeURIComponent(`Estás invitado a la fiesta de ${name} 🎉`);
  const btn = document.getElementById('f3d-whatsapp');
  if (btn) {
    btn.addEventListener('click', () => {
      window.open(`https://wa.me/?text=${msg}%20${url}`, '_blank');
    });
  }
}

function copiarLink(e) {
  e.preventDefault();
  navigator.clipboard.writeText(window.location.href).then(() => {
    const btn = document.getElementById('f3d-copy');
    const html = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-check"></i>';
    setTimeout(() => btn.innerHTML = html, 2000);
  });
}

function setupDev(dev) {
  if (!dev) return;
  const wa = document.getElementById('f3d-dev-wa');
  const fb = document.getElementById('f3d-dev-fb');
  if (wa && dev.whatsapp) {
    const msg = encodeURIComponent(`Hola, me interesa una invitación.`);
    wa.href = `https://wa.me/${dev.whatsapp.replace(/[^0-9]/g, '')}?text=${msg}`;
  }
  if (fb && dev.facebook) {
    fb.href = dev.facebook.startsWith('http') ? dev.facebook : `https://www.facebook.com/${encodeURIComponent(dev.facebook)}`;
  }
}

// ============ INIT ============
document.addEventListener('DOMContentLoaded', loadConfig);

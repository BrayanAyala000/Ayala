// ============ STORIES LOGIC ============
let currentStory = 0;
let totalStories = 0;
let autoTimer = null;
const DURATION = 5000; // 5 seconds per story

function initStories() {
  const stories = document.querySelectorAll('.story');
  const progressContainer = document.getElementById('stories-progress');
  const prevBtn = document.getElementById('stories-prev');
  const nextBtn = document.getElementById('stories-next');
  const currentEl = document.getElementById('stories-current');
  const totalEl = document.getElementById('stories-total');

  totalStories = stories.length;
  totalEl.textContent = totalStories;

  // Create progress bars
  progressContainer.innerHTML = '';
  for (let i = 0; i < totalStories; i++) {
    const bar = document.createElement('div');
    bar.className = 'stories-progress-bar';
    progressContainer.appendChild(bar);
  }

  // Show first story
  showStory(0);

  // Navigation
  prevBtn.addEventListener('click', prevStory);
  nextBtn.addEventListener('click', nextStory);

  // Touch/Swipe
  let touchStartY = 0;
  const storiesEl = document.getElementById('stories');

  storiesEl.addEventListener('touchstart', e => {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  storiesEl.addEventListener('touchend', e => {
    const diff = touchStartY - e.changedTouches[0].clientY;
    if (diff > 50) nextStory();
    else if (diff < -50) prevStory();
  }, { passive: true });

  // Keyboard
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === ' ') nextStory();
    else if (e.key === 'ArrowUp') prevStory();
  });

  // Click left/right
  storiesEl.addEventListener('click', e => {
    const rect = storiesEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    if (x < rect.width / 3) prevStory();
    else if (x > rect.width * 2 / 3) nextStory();
  });

  // Pause on hold
  let holdTimer;
  storiesEl.addEventListener('mousedown', () => {
    holdTimer = setTimeout(pauseAuto, 100);
  });

  storiesEl.addEventListener('mouseup', () => {
    clearTimeout(holdTimer);
    startAuto();
  });
}

function showStory(index) {
  const stories = document.querySelectorAll('.story');
  const bars = document.querySelectorAll('.stories-progress-bar');

  // Update index
  currentStory = index;

  // Update stories
  stories.forEach((s, i) => {
    s.classList.toggle('active', i === index);
  });

  // Update progress
  bars.forEach((bar, i) => {
    bar.classList.remove('active', 'done');
    if (i < index) bar.classList.add('done');
    else if (i === index) bar.classList.add('active');
  });

  // Update counter
  document.getElementById('stories-current').textContent = index + 1;

  // Show/hide nav
  document.getElementById('stories-prev').style.opacity = index === 0 ? '0' : '1';
  document.getElementById('stories-next').style.opacity = index === totalStories - 1 ? '0' : '1';

  // Start auto
  startAuto();
}

function nextStory() {
  if (currentStory < totalStories - 1) {
    showStory(currentStory + 1);
  } else {
    pauseAuto();
  }
}

function prevStory() {
  if (currentStory > 0) {
    showStory(currentStory - 1);
  }
}

function startAuto() {
  stopAuto();
  autoTimer = setInterval(nextStory, DURATION);
}

function stopAuto() {
  if (autoTimer) clearInterval(autoTimer);
}

function pauseAuto() {
  stopAuto();
}

// ============ COUNTDOWN ============
function initCountdown(dateStr) {
  const target = new Date(dateStr).getTime();

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      ['s-days', 's-hours', 's-minutes', 's-seconds'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = '00';
      });
      return;
    }

    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    const days = document.getElementById('s-days');
    const hours = document.getElementById('s-hours');
    const min = document.getElementById('s-minutes');
    const sec = document.getElementById('s-seconds');

    if (days) days.textContent = String(d).padStart(2, '0');
    if (hours) hours.textContent = String(h).padStart(2, '0');
    if (min) min.textContent = String(m).padStart(2, '0');
    if (sec) sec.textContent = String(s).padStart(2, '0');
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
    setupRSVP(c.rsvp.googleForm);
    setupShare(c.contacto.whatsapp, c.evento.honor);
    setupDev(c.desarrollador);
  } catch (e) {
    initCountdown('2026-08-15T18:00:00');
  }
  initStories();
}

function apply(c) {
  const e = c.evento;

  // Story 1
  set('story-name', e.honor);
  set('story-age', e.edad);
  set('story-date', fmtDate(e.fecha));

  // Story 3
  set('story-fecha', fmtDate(e.fecha));
  set('story-hora', new Date(e.fecha).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' }));
  set('story-lugar', e.lugar);
  set('story-dress', e['dress code']);

  // Map
  const map = document.getElementById('story-map-iframe');
  if (map && e['ubicacion maps']) {
    const m = e['ubicacion maps'].match(/q=(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (m) map.src = `https://maps.google.com/maps?q=${m[1]},${m[2]}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  }

  const btnMaps = document.getElementById('story-btn-maps');
  if (btnMaps && e['ubicacion maps']) btnMaps.href = e['ubicacion maps'];

  // Photos
  if (c.carrusel && c.carrusel.length >= 2) {
    const img1 = document.getElementById('story-img-1');
    const img2 = document.getElementById('story-img-2');
    if (img1) img1.style.backgroundImage = `url('${c.carrusel[0].src}')`;
    if (img2) img2.style.backgroundImage = `url('${c.carrusel[1].src}')`;
  }
}

function set(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function fmtDate(str) {
  return new Date(str).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}

function setupRSVP(url) {
  const y = document.getElementById('story-rsvp-si');
  const n = document.getElementById('story-rsvp-no');
  if (y) y.href = url;
  if (n) n.href = url;
}

function setupShare(wa, name) {
  const url = encodeURIComponent(window.location.href);
  const msg = encodeURIComponent(`Estás invitado a la fiesta de ${name} 🎉`);
  const btn = document.getElementById('story-whatsapp');
  if (btn) btn.href = `https://wa.me/?text=${msg}%20${url}`;
}

function copiarLink(e) {
  e.preventDefault();
  navigator.clipboard.writeText(window.location.href).then(() => {
    const btn = document.getElementById('story-copy');
    const html = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-check"></i>';
    setTimeout(() => btn.innerHTML = html, 2000);
  });
}

function setupDev(dev) {
  if (!dev) return;
  const wa = document.getElementById('story-dev-wa');
  const fb = document.getElementById('story-dev-fb');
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

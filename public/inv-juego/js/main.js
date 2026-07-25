// ============ GAME INVITATION ============
let currentScreen = 'start';
let correctAge = 25;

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
  carrusel: [],
  rsvp: {
    googleForm: "https://docs.google.com/forms/d/e/1FAIpQLSdXXXXX/viewform"
  },
  desarrollador: {
    nombre: "Brayan Ayala",
    whatsapp: "+59176527516",
    facebook: "brayan.k.ayala.rgs"
  }
};

let appConfig = defaultConfig;

async function loadConfig() {
  try {
    const res = await fetch('config.json');
    if (res.ok) appConfig = await res.json();
  } catch(e) {}

  const e = appConfig.evento;
  correctAge = parseInt(e.edad);

  // Start screen
  document.getElementById('game-honor').textContent = e.honor;
  document.getElementById('game-age').textContent = e.edad;

  // Level 2 - trivia options
  buildTriviaOptions(correctAge);

  // Level 3 - memory
  buildMemoryOptions();

  // Win screen
  document.getElementById('game-tipo').textContent = e.tipo;
  document.getElementById('game-invite-name').textContent = e.honor;

  const fecha = new Date(e.fecha);
  document.getElementById('game-fecha').textContent = fecha.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });
  document.getElementById('game-hora').textContent = fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  document.getElementById('game-lugar').textContent = e.lugar;
  document.getElementById('game-dress').textContent = e["dress code"];
  document.getElementById('game-maps').href = e["ubicacion maps"];

  // RSVP
  document.getElementById('game-rsvp').href = appConfig.rsvp?.googleForm || '#';

  // WhatsApp share
  const shareText = `🎮 ¡Juega para descubrir tu invitación!\n🎉 ${e.tipo} de ${e.honor}\n📅 ${document.getElementById('game-fecha').textContent}\n📍 ${e.lugar}`;
  document.getElementById('game-share').href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  // Dev links
  if (appConfig.desarrollador) {
    document.getElementById('game-dev-wa').href = `https://wa.me/${appConfig.desarrollador.whatsapp.replace(/[^0-9]/g, '')}`;
    document.getElementById('game-dev-fb').href = `https://www.facebook.com/${appConfig.desarrollador.facebook}`;
  }
}

// ============ SCREENS ============
function showScreen(id) {
  document.querySelectorAll('.game-screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  currentScreen = id;
}

// ============ TRIVIA ============
function buildTriviaOptions(age) {
  const container = document.getElementById('trivia-age');
  const options = [age];
  while (options.length < 4) {
    const r = age + Math.floor(Math.random() * 11) - 5;
    if (r > 0 && r !== age && !options.includes(r)) options.push(r);
  }
  options.sort(() => Math.random() - 0.5);

  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'game-option';
    btn.innerHTML = `<i class="fa-solid fa-star"></i> ${opt} años`;
    btn.dataset.correct = opt === age;
    btn.addEventListener('click', handleTriviaAnswer);
    container.appendChild(btn);
  });
}

function handleTriviaAnswer(e) {
  const btn = e.currentTarget;
  const isCorrect = btn.dataset.correct === 'true';

  // Disable all
  document.querySelectorAll('#trivia-age .game-option').forEach(b => b.style.pointerEvents = 'none');

  if (isCorrect) {
    btn.classList.add('correct');
    document.getElementById('feedback-2').innerHTML = '<span style="color:#00ff88">¡CORRECTO! +100 PTS</span>';
    setTimeout(() => showScreen('screen-level3'), 1500);
  } else {
    btn.classList.add('wrong');
    document.getElementById('feedback-2').innerHTML = '<span style="color:#ff3232">INTENTA DE NUEVO</span>';
    setTimeout(() => {
      btn.classList.remove('wrong');
      btn.style.pointerEvents = 'auto';
      document.getElementById('feedback-2').textContent = '';
    }, 1000);
  }
}

// ============ MEMORY ============
function buildMemoryOptions() {
  const container = document.getElementById('memory-options');
  const correct = '🎉🔥🎂';
  const options = [correct, '🎊✨🎈', '🎁🎵💫', '🍭🌟🎉'];
  options.sort(() => Math.random() - 0.5);

  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'game-option';
    btn.textContent = opt;
    btn.dataset.correct = opt === correct;
    btn.addEventListener('click', handleMemoryAnswer);
    container.appendChild(btn);
  });
}

function handleMemoryAnswer(e) {
  const btn = e.currentTarget;
  const isCorrect = btn.dataset.correct === 'true';

  document.querySelectorAll('#memory-options .game-option').forEach(b => b.style.pointerEvents = 'none');

  if (isCorrect) {
    btn.classList.add('correct');
    document.getElementById('feedback-3').innerHTML = '<span style="color:#00ff88">¡PERFECTA MEMORIA!</span>';
    setTimeout(() => showScreen('screen-win'), 1500);
  } else {
    btn.classList.add('wrong');
    document.getElementById('feedback-3').innerHTML = '<span style="color:#ff3232">¡ERROR! INTENTA OTRA VEZ</span>';
    setTimeout(() => {
      btn.classList.remove('wrong');
      btn.style.pointerEvents = 'auto';
      document.getElementById('feedback-3').textContent = '';
    }, 1000);
  }
}

// ============ LEVEL 1 ============
document.querySelector('#screen-level1 .game-option[data-correct="true"]').addEventListener('click', function() {
  this.classList.add('correct');
  document.getElementById('feedback-1').innerHTML = '<span style="color:#00ff88">¡EXCELENTE!</span>';
  setTimeout(() => showScreen('screen-level2'), 1200);
});

document.querySelector('#screen-level1 .game-option[data-correct="false"]').addEventListener('click', function() {
  this.classList.add('wrong');
  document.getElementById('feedback-1').innerHTML = '<span style="color:#ff3232">¡NO!</span>';
  setTimeout(() => {
    this.classList.remove('wrong');
    document.getElementById('feedback-1').textContent = '';
  }, 1000);
});

// ============ START ============
document.getElementById('game-start-btn').addEventListener('click', () => showScreen('screen-level1'));

// ============ MEMORY SEQUENCE ============
function startMemorySequence() {
  const code = document.getElementById('memory-code');
  const timer = document.getElementById('memory-timer');
  const options = document.getElementById('memory-options');

  code.style.display = 'block';
  timer.style.display = 'block';
  options.style.display = 'none';

  let count = 3;
  timer.textContent = count;

  const interval = setInterval(() => {
    count--;
    timer.textContent = count;
    if (count <= 0) {
      clearInterval(interval);
      code.style.display = 'none';
      timer.style.display = 'none';
      options.style.display = 'flex';
    }
  }, 1000);
}

// Auto-start memory when screen shows
const observer = new MutationObserver(mutations => {
  mutations.forEach(m => {
    if (m.target.id === 'screen-level3' && m.target.classList.contains('active')) {
      startMemorySequence();
    }
  });
});

document.querySelectorAll('.game-screen').forEach(screen => {
  observer.observe(screen, { attributes: true, attributeFilter: ['class'] });
});

// Copy
function copiarJuego(e) {
  e.preventDefault();
  navigator.clipboard.writeText(window.location.href).then(() => {
    alert('¡Enlace copiado!');
  });
}

// Init
document.addEventListener('DOMContentLoaded', loadConfig);

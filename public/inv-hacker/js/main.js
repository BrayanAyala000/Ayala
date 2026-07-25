// ============ HACKER TERMINAL ============
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const cols = Math.floor(canvas.width / 14);
const drops = Array(cols).fill(1);
const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ';

function drawMatrix() {
  ctx.fillStyle = 'rgba(0,0,0,0.05)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#00ff41';
  ctx.font = '14px Fira Code';

  for (let i = 0; i < drops.length; i++) {
    const char = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(char, i * 14, drops[i] * 14);
    if (drops[i] * 14 > canvas.height && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  }
}
setInterval(drawMatrix, 50);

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
  rsvp: { googleForm: "#" },
  desarrollador: { nombre: "Brayan Ayala", whatsapp: "+59176527516", facebook: "brayan.k.ayala.rgs" }
};

let cfg = defaultConfig;
let typingIndex = 0;
const output = document.getElementById('term-output');
const termBody = document.getElementById('term-body');
const termInput = document.getElementById('term-input');

async function loadConfig() {
  try {
    const res = await fetch('config.json');
    if (res.ok) cfg = await res.json();
  } catch(e) {}
  startSequence();
}

// ============ TERMINAL ============
function addLine(text, color = 'green', delay = 0) {
  return new Promise(resolve => {
    setTimeout(() => {
      const div = document.createElement('div');
      div.className = `line ${color}`;
      div.textContent = text;
      output.appendChild(div);
      termBody.scrollTop = termBody.scrollHeight;
      resolve();
    }, delay);
  });
}

async function typeLine(text, color = 'green', speed = 30) {
  const div = document.createElement('div');
  div.className = `line ${color}`;
  output.appendChild(div);

  for (let i = 0; i < text.length; i++) {
    div.textContent += text[i];
    termBody.scrollTop = termBody.scrollHeight;
    await new Promise(r => setTimeout(r, speed));
  }
}

async function startSequence() {
  await addLine('> Iniciando sistema...', 'white', 300);
  await typeLine('root@system:~$ decrypting invitation...', 'green', 25);
  await addLine('[OK] Conexión establecida', 'green', 500);
  await addLine('[OK] Datos cifrados recibidos', 'green', 500);
  await addLine('[OK] Clave de descifrado verificada', 'green', 500);
  await addLine('', 'white');
  await typeLine('> Acceso concedido. Bienvenido, agente.', 'cyan', 25);
  await addLine('', 'white');
  await addLine('Comandos disponibles:', 'yellow', 300);
  await addLine('  help     - Mostrar ayuda', 'white', 100);
  await addLine('  invite   - Ver invitación', 'white', 100);
  await addLine('  where    - Ver ubicación', 'white', 100);
  await addLine('  when     - Ver fecha', 'white', 100);
  await addLine('  rsvp     - Confirmar asistencia', 'white', 100);
  await addLine('  unlock   - Desbloquear todo', 'white', 100);
  await addLine('', 'white');
  await typeLine('> _', 'green', 0);
  termInput.focus();
}

// ============ COMMANDS ============
termInput.addEventListener('keydown', async (e) => {
  if (e.key !== 'Enter') return;
  const cmd = termInput.value.trim().toLowerCase();
  termInput.value = '';

  // Remove cursor line
  const lines = output.querySelectorAll('.line');
  const lastLine = lines[lines.length - 1];
  if (lastLine && lastLine.textContent === '> _') lastLine.remove();

  await addLine(`root@party:~$ ${cmd}`, 'cyan', 100);

  switch(cmd) {
    case 'help':
      await addLine('Comandos:', 'yellow', 100);
      await addLine('  invite   - Ver invitación', 'white', 50);
      await addLine('  where    - Ver ubicación', 'white', 50);
      await addLine('  when     - Ver fecha', 'white', 50);
      await addLine('  rsvp     - Confirmar asistencia', 'white', 50);
      await addLine('  unlock   - Desbloquear todo', 'white', 50);
      break;

    case 'invite':
    case 'unlock':
      await showInvitation();
      return;

    case 'where':
      const e = cfg.evento;
      await addLine(`📍 ${e.lugar}`, 'white', 100);
      await addLine(`   ${e.direccion}`, 'white', 100);
      break;

    case 'when':
      const fecha = new Date(cfg.evento.fecha);
      await addLine(`📅 ${fecha.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}`, 'white', 100);
      await addLine(`⏰ ${fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}`, 'white', 100);
      break;

    case 'rsvp':
      await addLine('Abriendo formulario de confirmación...', 'green', 200);
      window.open(cfg.rsvp?.googleForm || '#', '_blank');
      break;

    default:
      await addLine(`bash: ${cmd}: comando no encontrado. Escribe 'help'`, 'red', 100);
  }

  await addLine('> _', 'green');
});

async function showInvitation() {
  await addLine('Desbloqueando invitación...', 'green', 300);
  await addLine('[████████████████████] 100%', 'green', 500);
  await addLine('¡Invitación desbloqueada!', 'yellow', 300);

  const e = cfg.evento;
  const fecha = new Date(e.fecha);

  document.getElementById('hack-name').textContent = e.honor;
  document.getElementById('hack-date').textContent = fecha.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  document.getElementById('hack-time').textContent = fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  document.getElementById('hack-place').textContent = e.lugar;
  document.getElementById('hack-dress').textContent = e["dress code"];
  document.getElementById('hack-maps').href = e["ubicacion maps"];
  document.getElementById('hack-rsvp').href = cfg.rsvp?.googleForm || '#';

  const shareText = `💀 Acceso concedido a la invitación de ${e.honor}\n📅 ${document.getElementById('hack-date').textContent}\n📍 ${e.lugar}`;
  document.getElementById('hack-share').href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  if (cfg.desarrollador) {
    document.getElementById('hack-dev-wa').href = `https://wa.me/${cfg.desarrollador.whatsapp.replace(/[^0-9]/g, '')}`;
    document.getElementById('hack-dev-fb').href = `https://www.facebook.com/${cfg.desarrollador.facebook}`;
  }

  document.getElementById('hack-card').classList.add('visible');
}

function copiarHack(e) {
  e.preventDefault();
  navigator.clipboard.writeText(window.location.href).then(() => alert('¡Enlace copiado!'));
}

// Click anywhere on terminal to focus input
document.querySelector('.term-body').addEventListener('click', () => termInput.focus());
document.querySelector('.term-input-line').addEventListener('click', () => termInput.focus());

document.addEventListener('DOMContentLoaded', loadConfig);

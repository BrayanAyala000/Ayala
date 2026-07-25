// ============ WHATSAPP SIMULATOR ============
let msgIndex = 0;
let messages = [];
let isTyping = false;

// ============ CLOCK ============
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  document.getElementById('wa-time').textContent = `${h}:${m}`;
}
updateClock();
setInterval(updateClock, 60000);

// ============ MESSAGES ============
function buildMessages(config) {
  const e = config.evento;
  const fecha = new Date(e.fecha);
  const fechaStr = fecha.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });
  const horaStr = fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  const initials = e.honor.split(' ').map(n => n[0]).join('');

  messages = [
    // System
    { type: 'system', text: `${fechaStr} - Mensaje cifrado de extremo a extremo` },

    // incoming
    { type: 'in', text: `¡Hola! 👋` },
    { type: 'in', text: `Te escribo porque tengo algo especial que contarte 🎉` },
    { type: 'in', text: `¿Recuerdas que ${e.honor} cumple ${e.edad} años?` },

    // outgoing
    { type: 'out', text: '¡Sii! ¿Qué onda? 👀' },

    // incoming
    { type: 'in', text: `Pues que va a ser una FIESTA 🥳` },
    { type: 'in', text: `Y tú estás invitado/a` },

    // outgoing
    { type: 'out', text: '¡No manches! ¿En serio? 😱' },

    // incoming
    { type: 'in', text: '¡En serio! Mira los detalles 👇' },

    // details card
    { type: 'in', html: buildDetailsCard(e, fechaStr, horaStr) },

    // photo
    { type: 'in', image: config.carrusel[0]?.src || 'assets/fotos/foto1.jpg', caption: 'Así va a estar la vibra 🔥' },

    // location
    { type: 'in', location: { name: e.lugar, address: e.direccion, coords: e['ubicacion maps'] } },

    // incoming
    { type: 'in', text: `¿Ya sabes cuándo es?` },
    { type: 'in', text: `📅 ${fechaStr} a las ${horaStr}` },
    { type: 'in', text: `No vayas a llegar tarde 😏` },

    // outgoing
    { type: 'out', text: '¡Va! ¿Y el dress code?' },

    // incoming
    { type: 'in', text: `👗 ${e['dress code']}` },

    // RSVP
    { type: 'in', html: buildRSVP() },

    // share
    { type: 'in', html: buildShare(config) },

    // dev
    { type: 'in', html: buildDev(config.desarrollador) },

    // final
    { type: 'in', text: '¡Nos vemos ahí! 🎊' },
    { type: 'in', text: 'No olvides compartir con otros amigos 🤝' },
  ];
}

function buildDetailsCard(e, fechaStr, horaStr) {
  return `
    <div style="background:white;border-radius:8px;padding:16px;border:1px solid #e9edef;">
      <div style="font-weight:700;font-size:1rem;margin-bottom:12px;color:#303030;">📋 Detalles del evento</div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="font-size:1.2rem;">📅</span>
          <div>
            <div style="font-size:0.7rem;color:#667781;text-transform:uppercase;letter-spacing:1px;">Fecha</div>
            <div style="font-weight:600;font-size:0.9rem;">${fechaStr}</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="font-size:1.2rem;">⏰</span>
          <div>
            <div style="font-size:0.7rem;color:#667781;text-transform:uppercase;letter-spacing:1px;">Hora</div>
            <div style="font-weight:600;font-size:0.9rem;">${horaStr}</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="font-size:1.2rem;">📍</span>
          <div>
            <div style="font-size:0.7rem;color:#667781;text-transform:uppercase;letter-spacing:1px;">Lugar</div>
            <div style="font-weight:600;font-size:0.9rem;">${e.lugar}</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="font-size:1.2rem;">👔</span>
          <div>
            <div style="font-size:0.7rem;color:#667781;text-transform:uppercase;letter-spacing:1px;">Vestimenta</div>
            <div style="font-weight:600;font-size:0.9rem;">${e['dress code']}</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function buildRSVP() {
  return `
    <div style="margin-top:8px;">
      <div style="font-weight:600;margin-bottom:8px;">¿Vienes a la fiesta? 🎉</div>
      <div class="wa-rsvp">
        <button class="wa-rsvp-btn wa-rsvp-yes" onclick="this.innerHTML='✅ ¡Genial!';this.disabled=true;">¡Ahí estaré!</button>
        <button class="wa-rsvp-btn wa-rsvp-no" onclick="this.innerHTML='😢 Vaya...';this.disabled=true;">No podré</button>
      </div>
    </div>
  `;
}

function buildShare(config) {
  const url = encodeURIComponent(window.location.href);
  const msg = encodeURIComponent(`¡Estás invitado a la fiesta de ${config.evento.honor}! 🎉`);
  const waUrl = `https://wa.me/?text=${msg}%20${url}`;

  return `
    <div style="margin-top:8px;">
      <div style="font-weight:600;margin-bottom:8px;">¡Comparte con tus amigos! 📤</div>
      <div class="wa-share">
        <a href="${waUrl}" target="_blank" class="wa-share-btn wa-share-whatsapp">
          <i class="fa-brands fa-whatsapp"></i> WhatsApp
        </a>
        <button class="wa-share-btn wa-share-copy" onclick="copiarLink(this)">
          <i class="fa-solid fa-link"></i> Copiar
        </button>
      </div>
    </div>
  `;
}

function buildDev(dev) {
  if (!dev) return '';
  const msg = encodeURIComponent(`Hola, me interesa una invitación digital.`);
  const waUrl = `https://wa.me/${dev.whatsapp.replace(/[^0-9]/g, '')}?text=${msg}`;
  const fbUrl = dev.facebook.startsWith('http') ? dev.facebook : `https://www.facebook.com/${encodeURIComponent(dev.facebook)}`;

  return `
    <div class="wa-dev">
      <div class="wa-dev-title">¿Quieres una invitación así?</div>
      <div class="wa-dev-name">${dev.nombre}</div>
      <div class="wa-dev-btns">
        <a href="${waUrl}" target="_blank" class="wa-dev-btn wa-dev-wa">
          <i class="fa-brands fa-whatsapp"></i> WhatsApp
        </a>
        <a href="${fbUrl}" target="_blank" class="wa-dev-btn wa-dev-fb">
          <i class="fa-brands fa-facebook-f"></i> Facebook
        </a>
      </div>
    </div>
  `;
}

// ============ RENDER ============
function addMessage(msg) {
  const container = document.getElementById('wa-messages');
  const div = document.createElement('div');

  if (msg.type === 'system') {
    div.className = 'wa-msg wa-msg-system';
    div.textContent = msg.text;
  } else if (msg.type === 'in' || msg.type === 'out') {
    div.className = `wa-msg wa-msg-${msg.type}`;

    if (msg.html) {
      div.innerHTML = msg.html;
    } else if (msg.image) {
      div.classList.add('wa-msg-image');
      div.innerHTML = `
        <img src="${msg.image}" alt="Foto" loading="lazy">
        ${msg.caption ? `<div class="wa-msg-caption">${msg.caption}</div>` : ''}
      `;
    } else if (msg.location) {
      div.classList.add('wa-msg-location');
      const coords = msg.location.coords.match(/q=(-?\d+\.\d+),(-?\d+\.\d+)/);
      const mapSrc = coords
        ? `https://maps.google.com/maps?q=${coords[1]},${coords[2]}&t=&z=15&ie=UTF8&iwloc=&output=embed`
        : '';
      div.innerHTML = `
        <iframe src="${mapSrc}" allowfullscreen loading="lazy"></iframe>
        <div class="wa-msg-location-info">
          <i class="fa-solid fa-location-dot"></i>
          <div>
            <div class="loc-name">${msg.location.name}</div>
            <div class="loc-addr">${msg.location.address}</div>
          </div>
        </div>
      `;
    } else {
      div.innerHTML = `
        <div>${msg.text}</div>
        <div class="wa-msg-time">
          ${getCurrentTime()}
          <i class="fa-solid fa-check-double"></i>
        </div>
      `;
    }
  }

  container.appendChild(div);
  scrollToBottom();
}

function scrollToBottom() {
  const chat = document.getElementById('wa-chat');
  chat.scrollTop = chat.scrollHeight;
}

function getCurrentTime() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

// ============ TYPING ============
function showTyping() {
  document.getElementById('wa-typing').classList.add('show');
  isTyping = true;
}

function hideTyping() {
  document.getElementById('wa-typing').classList.remove('show');
  isTyping = false;
}

// ============ SEQUENCE ============
function playSequence() {
  if (msgIndex >= messages.length) return;

  const msg = messages[msgIndex];
  msgIndex++;

  // Delay for typing
  const typingDelay = msg.type === 'in' ? 1200 : 600;

  if (msg.type === 'in') {
    showTyping();
    setTimeout(() => {
      hideTyping();
      addMessage(msg);
      // Next message
      setTimeout(playSequence, 800);
    }, typingDelay);
  } else {
    setTimeout(() => {
      addMessage(msg);
      setTimeout(playSequence, 600);
    }, typingDelay);
  }
}

// ============ COPY LINK ============
function copiarLink(btn) {
  navigator.clipboard.writeText(window.location.href).then(() => {
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-check"></i> ¡Copiado!';
    btn.style.background = '#25D366';
    btn.style.color = 'white';
    setTimeout(() => {
      btn.innerHTML = original;
      btn.style.background = '';
      btn.style.color = '';
    }, 2000);
  });
}

// ============ DEFAULT CONFIG ============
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
    { src: "assets/fotos/foto1.jpg" },
    { src: "assets/fotos/foto2.jpg" }
  ],
  contacto: {
    whatsapp: "+59176527516",
    facebook: "brayan.k.ayala.rgs"
  },
  rsvp: {
    googleForm: "https://docs.google.com/forms/d/e/1FAIpQLSdXXXXX/viewform"
  },
  desarrollador: {
    nombre: "Brayan Ayala",
    whatsapp: "+59176527516",
    facebook: "brayan.k.ayala.rgs"
  }
};

// ============ CONFIG ============
async function loadConfig() {
  let config = defaultConfig;

  try {
    const res = await fetch('config.json');
    if (res.ok) {
      config = await res.json();
    }
  } catch (err) {
    console.log('Usando configuración por defecto');
  }

  // Set header
  const e = config.evento;
  const initials = e.honor.split(' ').map(n => n[0]).join('');
  document.getElementById('wa-avatar').textContent = initials;
  document.getElementById('wa-header-name').textContent = e.honor;

  // Build messages
  buildMessages(config);

  // Start sequence after a short delay
  setTimeout(playSequence, 1000);
}

// ============ INIT ============
document.addEventListener('DOMContentLoaded', loadConfig);

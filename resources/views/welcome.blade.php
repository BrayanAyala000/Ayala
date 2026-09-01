<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Brayan Ayala - Web Developer</title>
  <link rel="manifest" href="/manifest.json">
  <meta name="theme-color" content="#00ff88">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <meta name="apple-mobile-web-app-title" content="Brayan Dev">
  <link rel="apple-touch-icon" href="/icons/icon-192.png">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/sweetalert2@11/dist/sweetalert2.min.css" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Inter', sans-serif; background: #0a0a0a; color: white; overflow-x: hidden; }
    a { text-decoration: none; color: inherit; }

    /* NAVBAR */
    .nav { position: fixed; top: 0; left: 0; right: 0; display: flex; align-items: center; justify-content: space-between; padding: 15px 40px; z-index: 100; background: rgba(10,10,10,0.85); backdrop-filter: blur(10px); border-bottom: 1px solid rgba(255,255,255,0.05); }
    .nav-logo { font-size: 1.2rem; font-weight: 800; background: linear-gradient(135deg, #00ff88, #00ccff); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .nav-links { display: flex; gap: 25px; }
    .nav-links a { font-size: 0.85rem; color: rgba(255,255,255,0.6); transition: color 0.3s; }
    .nav-links a:hover { color: #00ff88; }
    .nav-toggle { display: none; font-size: 1.3rem; cursor: pointer; color: white; }

    /* HERO CAROUSEL */
    .hero { position: relative; height: 100vh; overflow: hidden; }
    .carousel { position: absolute; top: 0; left: 0; width: 100%; height: 100%; }
    .carousel-slide { position: absolute; top: 0; left: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 1.2s ease-in-out; background-size: cover; background-position: center; }
    .carousel-slide.active { opacity: 1; }
    .carousel-slide::after { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.65); }
    .hero-content { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center; z-index: 5; width: 90%; max-width: 700px; }
    .hero-tag { display: inline-block; border: 1px solid rgba(0,255,136,0.4); padding: 6px 18px; border-radius: 50px; font-size: 0.75rem; color: #00ff88; margin-bottom: 20px; backdrop-filter: blur(5px); background: rgba(0,255,136,0.05); }
    .hero h1 { font-size: 3.5rem; font-weight: 900; line-height: 1.1; margin-bottom: 15px; }
    .hero h1 span { background: linear-gradient(135deg, #00ff88, #00ccff); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .hero p { font-size: 1.1rem; color: rgba(255,255,255,0.6); max-width: 500px; margin: 0 auto 30px; }
    .hero-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
    .carousel-dots { position: absolute; bottom: 30px; left: 50%; transform: translateX(-50%); display: flex; gap: 10px; z-index: 5; }
    .carousel-dots .dot { width: 10px; height: 10px; border-radius: 50%; background: rgba(255,255,255,0.3); cursor: pointer; transition: all 0.3s; }
    .carousel-dots .dot.active { background: #00ff88; transform: scale(1.3); }

    .btn { padding: 12px 28px; border-radius: 10px; font-weight: 600; font-size: 0.9rem; transition: all 0.3s; display: inline-flex; align-items: center; gap: 8px; }
    .btn-primary { background: linear-gradient(135deg, #00ff88, #00cc66); color: #0a0a0a; }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 5px 20px rgba(0,255,136,0.3); }
    .btn-outline { border: 1px solid rgba(255,255,255,0.3); color: white; background: rgba(255,255,255,0.05); backdrop-filter: blur(5px); }
    .btn-outline:hover { border-color: #00ff88; color: #00ff88; }

    /* SECTIONS */
    .section { padding: 80px 40px; max-width: 1100px; margin: 0 auto; }
    .section-tag { display: inline-block; background: rgba(0,255,136,0.1); color: #00ff88; padding: 4px 12px; border-radius: 50px; font-size: 0.7rem; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 12px; }
    .section h2 { font-size: 2rem; font-weight: 800; margin-bottom: 15px; }
    .section > p { color: rgba(255,255,255,0.5); line-height: 1.7; }

    /* ABOUT */
    .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 30px; align-items: center; }
    .about-img { width: 100%; aspect-ratio: 1; background: linear-gradient(135deg, #00ff88, #00ccff); border-radius: 20px; display: flex; align-items: center; justify-content: center; font-size: 4rem; }
    .about-text h3 { font-size: 1.3rem; margin-bottom: 10px; }
    .about-text p { margin-bottom: 15px; color: rgba(255,255,255,0.5); line-height: 1.7; }
    .about-stats { display: flex; gap: 30px; margin-top: 20px; }
    .stat-num { font-size: 2rem; font-weight: 800; color: #00ff88; }
    .stat-label { font-size: 0.75rem; color: rgba(255,255,255,0.4); }

    /* INVITACIONES SECTION */
    .inv-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 16px; margin-top: 30px; }
    .inv-card { position: relative; border-radius: 14px; overflow: hidden; height: 220px; cursor: pointer; transition: all 0.4s; border: 1px solid rgba(255,255,255,0.08); }
    .inv-card:hover { transform: translateY(-6px) scale(1.02); border-color: rgba(0,255,136,0.4); box-shadow: 0 10px 30px rgba(0,0,0,0.4); }
    .inv-card-bg { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background-size: cover; background-position: center; }
    .inv-card-overlay { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.85) 100%); }
    .inv-card-content { position: absolute; bottom: 0; left: 0; right: 0; padding: 20px; }
    .inv-card-tag { display: inline-block; background: rgba(0,255,136,0.2); color: #00ff88; padding: 3px 8px; border-radius: 5px; font-size: 0.6rem; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 8px; }
    .inv-card-content h3 { font-size: 0.95rem; font-weight: 700; margin-bottom: 4px; }
    .inv-card-content p { font-size: 0.75rem; color: rgba(255,255,255,0.5); }
    .inv-card-arrow { position: absolute; top: 15px; right: 15px; width: 32px; height: 32px; background: rgba(0,255,136,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.7rem; color: #00ff88; transition: all 0.3s; }
    .inv-card:hover .inv-card-arrow { background: #00ff88; color: #0a0a0a; }

    /* PROJECTS */
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; margin-top: 30px; }
    .project-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; overflow: hidden; transition: all 0.3s; }
    .project-card:hover { transform: translateY(-5px); border-color: rgba(0,255,136,0.3); }
    .project-img { position: relative; width: 100%; height: 180px; background: #0f0f14; display: flex; align-items: center; justify-content: center; font-size: 3rem; overflow: hidden; }
    .project-info { padding: 20px; }
    .project-info h3 { font-size: 1rem; margin-bottom: 8px; }
    .project-info p { font-size: 0.8rem; color: rgba(255,255,255,0.4); margin-bottom: 12px; }
    .project-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .project-tags span { background: rgba(0,255,136,0.1); color: #00ff88; padding: 3px 8px; border-radius: 5px; font-size: 0.65rem; }

    /* CONTACT */
    .contact-form { max-width: 500px; margin-top: 30px; }
    .form-group { margin-bottom: 15px; }
    .form-group label { display: block; font-size: 0.8rem; color: rgba(255,255,255,0.5); margin-bottom: 5px; }
    .form-group input, .form-group textarea { width: 100%; padding: 12px 16px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; color: white; font-family: inherit; font-size: 0.9rem; outline: none; transition: border-color 0.3s; }
    .form-group input:focus, .form-group textarea:focus { border-color: #00ff88; }
    .form-group textarea { resize: vertical; min-height: 120px; }

    /* FOOTER */
    .footer { background: #080808; border-top: 1px solid rgba(255,255,255,0.05); }
    .footer-main { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; padding: 50px 40px 30px; max-width: 1100px; margin: 0 auto; }
    .footer-brand h3 { font-size: 1.3rem; font-weight: 800; background: linear-gradient(135deg, #00ff88, #00ccff); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 10px; }
    .footer-brand p { font-size: 0.8rem; color: rgba(255,255,255,0.4); line-height: 1.6; margin-bottom: 15px; }
    .footer-social { display: flex; gap: 10px; }
    .footer-social a { width: 36px; height: 36px; border-radius: 50%; background: rgba(255,255,255,0.06); display: flex; align-items: center; justify-content: center; color: rgba(255,255,255,0.5); transition: all 0.3s; font-size: 0.85rem; }
    .footer-social a:hover { background: #00ff88; color: #0a0a0a; transform: translateY(-2px); }
    .footer-col h4 { font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: rgba(255,255,255,0.8); margin-bottom: 15px; }
    .footer-col ul { list-style: none; }
    .footer-col li { margin-bottom: 8px; }
    .footer-col a { font-size: 0.8rem; color: rgba(255,255,255,0.4); transition: color 0.3s; }
    .footer-col a:hover { color: #00ff88; }
    .footer-bottom { border-top: 1px solid rgba(255,255,255,0.05); padding: 20px 40px; text-align: center; }
    .footer-bottom p { font-size: 0.7rem; color: rgba(255,255,255,0.25); }

    /* KALI BOOT INTRO */
    #kaliBoot {
      position: fixed; top: 0; left: 0; width: 100%; height: 100%;
      background: #000; z-index: 99999;
      display: flex; flex-direction: column; justify-content: center; align-items: center;
      transition: opacity 1s ease, visibility 1s;
    }
    #kaliBoot.hidden { opacity: 0; visibility: hidden; pointer-events: none; }

    /* DRAGON LOGO */
    #kaliBoot .dragon-wrap {
      position: relative; width: 300px; height: 300px;
    }
    #kaliBoot .dragon-svg {
      width: 100%; height: 100%; opacity: 0;
      animation: dragonAppear 2s 0.3s forwards;
    }
    #kaliBoot .dragon-glow {
      position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
      width: 0; height: 0; border-radius: 50%;
      background: radial-gradient(circle, rgba(0,180,255,0.5) 0%, rgba(0,100,255,0.15) 40%, transparent 70%);
      animation: glowPulse 2.5s 0.2s forwards;
    }
    #kaliBoot .dragon-glow2 {
      position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
      width: 0; height: 0; border-radius: 50%;
      background: radial-gradient(circle, rgba(0,200,255,0.3) 0%, transparent 60%);
      animation: glowPulse2 3s 0.5s forwards;
    }
    @keyframes dragonAppear {
      0% { opacity: 0; transform: scale(0.5); filter: brightness(0) drop-shadow(0 0 0px #00b4ff); }
      40% { opacity: 1; transform: scale(1.08); filter: brightness(2) drop-shadow(0 0 40px #00b4ff) drop-shadow(0 0 80px #0066ff); }
      100% { opacity: 1; transform: scale(1); filter: brightness(1) drop-shadow(0 0 20px #00b4ff) drop-shadow(0 0 50px rgba(0,100,255,0.5)); }
    }
    @keyframes glowPulse {
      0% { width: 0; height: 0; opacity: 0; }
      40% { width: 400px; height: 400px; opacity: 1; }
      70% { width: 350px; height: 350px; opacity: 0.7; }
      100% { width: 380px; height: 380px; opacity: 0.5; }
    }
    @keyframes glowPulse2 {
      0% { width: 0; height: 0; opacity: 0; }
      50% { width: 500px; height: 500px; opacity: 0.6; }
      100% { width: 450px; height: 450px; opacity: 0.3; }
    }
    #kaliBoot .skip-btn:hover { background: #00b4ff; color: #000; }

    /* MOBILE */
    @media (max-width: 768px) {
      .nav-links { display: none; }
      .nav-links.show { display: flex; flex-direction: column; position: absolute; top: 60px; left: 0; right: 0; background: rgba(10,10,10,0.95); padding: 20px; gap: 15px; }
      .nav-toggle { display: block; }
      .hero h1 { font-size: 2.2rem; }
      .about-grid { grid-template-columns: 1fr; }
      .section { padding: 60px 20px; }
      .footer-main { grid-template-columns: 1fr 1fr; padding: 30px 20px; }
    }
    @media (max-width: 480px) {
      .footer-main { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>

  <!-- KALI LINUX BOOT INTRO -->
  <div id="kaliBoot">
    <button class="skip-btn" onclick="skipBoot()">Skip ▸▸</button>
    <div class="dragon-wrap">
      <div class="dragon-glow"></div>
      <div class="dragon-glow2"></div>
      <svg class="dragon-svg" viewBox="0 0 124.35 92.47" xmlns="http://www.w3.org/2000/svg">
        <path fill="#00b4ff" d="M245.77,215.35s-10.21-.68-27.6,4.76c-17.72,5.55-27.77,13.4-27.77,13.4s26.41-14.75,56.23-15.59Zm38.09,16,1.33-.09s-7.61-9.23-22.17-13.72c8.18,3.33,15.31,7.73,20.84,13.81Zm2.17,3.83c.2-.35.86,1.12,1.36,1.75,0,.12.06.2-.23.14a.3.3,0,0,0-.07-.16,4.22,4.22,0,0,1-.91-.71,1.19,1.19,0,0,1-.15-1Zm17.87,43.93s1.61-18.54-27.51-22.81a94.7,94.7,0,0,0-13.08-1c-23.34.31-24.19-26.92-6.6-28.3,7.29-.6,16,3.33,24.5,7.29a4,4,0,0,0,.71,2.86c.69.87,3.36,1.81,4.21,2.3a19.85,19.85,0,0,1,5.25,4.4c.36-.68,3.39-2.65,3.39-2.65a7.61,7.61,0,0,1-2.41-.62,12.51,12.51,0,0,1-3.74-2.65c0-.11-.08-.28.32-.36.3-.25-.38-1.07-.68-1.37s-2.3-3.71-2.35-3.79a.55.55,0,0,0-.21-.25,10.47,10.47,0,0,0-2.38.21,8.62,8.62,0,0,1-4-4.63c0,.55-.51,1.16,0,2.43-1.56-.66-2.89-1.78-3.95-4.56a3,3,0,0,0,0,2.58s-3.66-1-4.25-4.4a2.57,2.57,0,0,0,0,2.43s-6-3.12-15.9-3.16c-6.65-.61-8-12.3-7.41-14.27,0,0-9.59-5.05-28.46-7.28a159.94,159.94,0,0,0-34.35-.34s33.42-1.6,60.19,9.24a93.07,93.07,0,0,0,5.12,14.11c-4.22,2.92-9,5.66-9.72,15.39s7.62,18.29,18,18.55c9.85.52,16.66.6,24.9,4.88,7.87,4.35,14.33,17.62,15,29.55.69-8.85-2.63-27.89-18.13-33.67,21.67,3.79,23.57,19.85,23.57,19.85ZM245.26,213.9l-.78-2.51a135.68,135.68,0,0,0-30.16-1.06c-17.3,1.23-34.76,7.28-34.76,7.28s35.73-9,65.7-3.71" transform="translate(-179.56 -200.5)"/>
      </svg>
    </div>
  </div>

  <!-- NAV -->
  <nav class="nav">
    <div class="nav-logo">BA.</div>
    <div class="nav-links" id="navLinks">
      <a href="#inicio">Inicio</a>
      <a href="#sobre-mi">Sobre mí</a>
      <a href="#invitaciones">Invitaciones</a>
      <a href="#proyectos">Proyectos</a>
      <a href="#contacto">Contacto</a>
    </div>
    <div class="nav-toggle" id="navToggle"><i class="fas fa-bars"></i></div>
  </nav>

  <!-- HERO CAROUSEL -->
  <section class="hero" id="inicio">
    <div class="carousel" id="carousel">
      <div class="carousel-slide active" style="background-image: url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400')"></div>
      <div class="carousel-slide" style="background-image: url('https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=1400')"></div>
      <div class="carousel-slide" style="background-image: url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1400')"></div>
      <div class="carousel-slide" style="background-image: url('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1400')"></div>
    </div>
    <div class="hero-content">
      <div class="hero-tag">Web Developer</div>
      <h1>Hola, soy <span>Brayan Ayala</span></h1>
      <p>Creo páginas web modernas, rápidas y con diseños que impactan. Desde Bolivia para el mundo.</p>
      <div class="hero-btns">
        <a href="#proyectos" class="btn btn-primary"><i class="fas fa-code"></i> Ver proyectos</a>
        <a href="#contacto" class="btn btn-outline"><i class="fas fa-envelope"></i> Contactar</a>
      </div>
    </div>
    <div class="carousel-dots" id="carouselDots"></div>
  </section>

  <!-- ABOUT -->
  <section class="section" id="sobre-mi">
    <div class="section-tag">Sobre mí</div>
    <h2>Desarrollador Web Full Stack</h2>
    <div class="about-grid">
      <div class="about-img">👨‍💻</div>
      <div class="about-text">
        <h3>Brayan Ayala</h3>
        <p>Soy desarrollador web apasionado por crear experiencias digitales únicas. Me especializo en Laravel, HTML, CSS, JavaScript y diseño moderno.</p>
        <p>Cada proyecto es una oportunidad para superar expectativas y entregar calidad.</p>
        <div class="about-stats">
          <div>
            <div class="stat-num" id="stat-proyectos">0</div>
            <div class="stat-label">Proyectos</div>
          </div>
          <div>
            <div class="stat-num">100%</div>
            <div class="stat-label">Dedicación</div>
          </div>
          <div>
            <div class="stat-num">24/7</div>
            <div class="stat-label">Disponible</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- INVITACIONES -->
  <section class="section" id="invitaciones">
    <div class="section-tag">Invitaciones Digitales</div>
    <h2>Modelos de Invitaciones</h2>
    <p>Diferentes estilos para eventos especiales.</p>
    <div class="inv-grid" id="invGrid">
      <!-- Se llena con DOMParser -->
    </div>
  </section>

  <!-- PROJECTS -->
  <section class="section" id="proyectos">
    <div class="section-tag">Portafolio</div>
    <h2>Mis Proyectos</h2>
    <p>Otros trabajos y desarrollos.</p>
    <div class="projects-grid" id="projectsGrid">
      <!-- Se llena con DOMParser -->
    </div>
  </section>

  <!-- CONTACT -->
  <section class="section" id="contacto">
    <div class="section-tag">Contacto</div>
    <h2>Hablemos</h2>
    <p>¿Tienes un proyecto en mente? Escríbeme.</p>
    <form class="contact-form" id="contactForm">
      @csrf
      <div class="form-group">
        <label>Nombre</label>
        <input type="text" name="nombre" required>
      </div>
      <div class="form-group">
        <label>Email</label>
        <input type="email" name="email" required>
      </div>
      <div class="form-group">
        <label>Asunto</label>
        <input type="text" name="asunto">
      </div>
      <div class="form-group">
        <label>Mensaje</label>
        <textarea name="mensaje" required></textarea>
      </div>
      <button type="submit" class="btn btn-primary"><i class="fas fa-paper-plane"></i> Enviar</button>
    </form>
  </section>

  <!-- FOOTER -->
  <footer class="footer">
    <div class="footer-main">
      <div class="footer-brand">
        <h3>Brayan Ayala</h3>
        <p>Desarrollador web Full Stack apasionado por crear experiencias digitales modernas y funcionales. Siempre buscando la perfección en cada proyecto.</p>
        <div class="footer-social">
          <a href="https://wa.me/59176527516" target="_blank"><i class="fab fa-whatsapp"></i></a>
          <a href="https://www.facebook.com/brayan.k.ayala.rgs" target="_blank"><i class="fab fa-facebook-f"></i></a>
          <a href="#"><i class="fab fa-github"></i></a>
          <a href="#"><i class="fab fa-linkedin-in"></i></a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Navegación</h4>
        <ul>
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#sobre-mi">Sobre mí</a></li>
          <li><a href="#invitaciones">Invitaciones</a></li>
          <li><a href="#proyectos">Proyectos</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Servicios</h4>
        <ul>
          <li><a href="#">Páginas Web</a></li>
          <li><a href="#">Invitaciones Digitales</a></li>
          <li><a href="#">Sistemas Laravel</a></li>
          <li><a href="#">Diseño UI/UX</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contacto</h4>
        <ul>
          <li><a href="https://wa.me/59176527516" target="_blank"><i class="fab fa-whatsapp"></i> +591 76527516</a></li>
          <li><a href="#"><i class="fas fa-map-marker-alt"></i> Bolivia</a></li>
          <li><a href="#"><i class="fas fa-clock"></i> Disponible 24/7</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2026 Brayan Ayala. Todos los derechos reservados. Hecho con <i class="fas fa-heart" style="color:#00ff88;"></i> en Bolivia</p>
    </div>
  </footer>

  <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
  <script>
    // ============ KALI LINUX BOOT INTRO ============
    document.body.style.overflow = 'hidden';

    function endBoot() {
      const boot = document.getElementById('kaliBoot');
      if (boot) boot.classList.add('hidden');
      document.body.style.overflow = 'auto';
    }

    function skipBoot() { endBoot(); }

    setTimeout(endBoot, 4000);

    // ============ CAROUSEL ============
    const slides = document.querySelectorAll('.carousel-slide');
    const dotsContainer = document.getElementById('carouselDots');
    let currentSlide = 0;

    slides.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });

    function goToSlide(index) {
      slides[currentSlide].classList.remove('active');
      dotsContainer.children[currentSlide].classList.remove('active');
      currentSlide = index;
      slides[currentSlide].classList.add('active');
      dotsContainer.children[currentSlide].classList.add('active');
    }

    setInterval(() => {
      goToSlide((currentSlide + 1) % slides.length);
    }, 5000);

    // ============ NAV TOGGLE ============
    document.getElementById('navToggle').addEventListener('click', () => {
      document.getElementById('navLinks').classList.toggle('show');
    });

    // ============ INVITACIONES CON DOMParser ============
    const invitaciones = [
      { titulo: 'Carrusel Stories', desc: 'Stories vertical con carrusel', emoji: '📱', bg: 'linear-gradient(135deg, #0a0a2e, #1a1a4e)', color: '#7c3aed', url: '/inv-carrusel/' },
      { titulo: 'WhatsApp Chat', desc: 'Simulador de conversación', emoji: '💬', bg: 'linear-gradient(135deg, #075e54, #128c7e)', color: '#25D366', url: '/inv-whatsapp/' },
      { titulo: 'Parallax 3D', desc: 'Efecto parallax y tilt', emoji: '🌐', bg: 'linear-gradient(135deg, #1a1a2e, #0f3460)', color: '#3b82f6', url: '/inv-3d/' },
      { titulo: 'Magazine Revista', desc: 'Estilo editorial con páginas', emoji: '📰', bg: 'linear-gradient(135deg, #2a1a0a, #1a1a1a)', color: '#c9a050', url: '/inv-revista/' },
      { titulo: 'Juego Interactivo', desc: '3 niveles para desbloquear', emoji: '🎮', bg: 'linear-gradient(135deg, #0a0a1a, #1a1a3a)', color: '#00ff88', url: '/inv-juego/' },
      { titulo: 'Pixel Art Retro', desc: 'Estilo 8-bit clásico', emoji: '👾', bg: 'linear-gradient(135deg, #2a0a3a, #1a0a2a)', color: '#ffcc00', url: '/inv-pixel/' },
      { titulo: 'Hacker Terminal', desc: 'Simulador de terminal', emoji: '💀', bg: 'linear-gradient(135deg, #0a0a0a, #1a1a1a)', color: '#00ff41', url: '/inv-hacker/' },
      { titulo: 'Spotify Playlist', desc: 'Estilo música y playlist', emoji: '🎵', bg: 'linear-gradient(135deg, #121212, #1a3a2a)', color: '#1db954', url: '/inv-spotify/' },
      { titulo: 'Instagram Feed', desc: 'Simulador de post', emoji: '📸', bg: 'linear-gradient(135deg, #833ab4, #fd1d1d)', color: '#e1306c', url: '/inv-instagram/' },
      { titulo: 'Minecraft World', desc: 'Mundo de bloques', emoji: '⛏️', bg: 'linear-gradient(135deg, #5c94fc, #4a8c2a)', color: '#FFD700', url: '/inv-minecraft/' },
      { titulo: 'Anime Power', desc: 'Estilo anime con poder', emoji: '🍥', bg: 'linear-gradient(135deg, #1a0a2a, #2a1a3a)', color: '#ff6b6b', url: '/inv-anime/' },
      { titulo: 'Super Mario', desc: 'Nivel de Mario Bros', emoji: '🍄', bg: 'linear-gradient(135deg, #5c94fc, #c84c09)', color: '#e60012', url: '/inv-mario/' },
    ];

    function renderInvitaciones() {
      const parser = new DOMParser();
      const grid = document.getElementById('invGrid');
      const html = invitaciones.map(inv => `
        <div class="inv-card" onclick="window.open('${inv.url}','_blank')">
          <div class="inv-card-bg" style="background: ${inv.bg}"></div>
          <div class="inv-card-overlay"></div>
          <div class="inv-card-content">
            <div class="inv-card-tag">${inv.color}</div>
            <h3>${inv.emoji} ${inv.titulo}</h3>
            <p>${inv.desc}</p>
          </div>
          <div class="inv-card-arrow"><i class="fas fa-arrow-right"></i></div>
        </div>
      `).join('');
      const doc = parser.parseFromString(html, 'text/html');
      grid.innerHTML = '';
      Array.from(doc.body.children).forEach(el => grid.appendChild(document.importNode(el, true)));
    }
    renderInvitaciones();

    // ============ PROYECTOS CON DOMParser ============
    const proyectosRaw = @json($proyectos);

    // Proyectos fijos (siempre visibles)
    const proyectosExtra = [
      { titulo: 'Invitaciones de Cumpleaños', descripcion: 'Colección de 11 temas interactivos: Coca-Cola, Galaxia, Universo, Neón, Tropical, Superhéroe, Bajo el Mar, Invierno, Retro, Fuego y Clásico.', tecnologias: 'HTML,CSS,JavaScript', url: '/cumpleanos/' },
      { titulo: '🎂 Cumpleaños Clásico', descripcion: 'Pastel con velas que se soplan, confeti, globos flotantes y música.', tecnologias: 'HTML,CSS,JavaScript', url: '/cumpleanos/index.html' },
      { titulo: '🥤 Cumpleaños Coca-Cola', descripcion: 'Temática refresco clásico con burbujas animadas y colores rojo vibrante.', tecnologias: 'HTML,CSS,JavaScript', url: '/cumpleanos/coca-cola.html' },
      { titulo: '🌌 Cumpleaños Galaxia', descripcion: 'Estrellas, nebulosas, planeta Saturno y cielo estrellado animado.', tecnologias: 'HTML,CSS,JavaScript', url: '/cumpleanos/galaxia.html' },
      { titulo: '🌟 Cumpleaños Universo', descripcion: 'Cosmos profundo con estrellas fugaces, galaxia espiral y anillos orbitales.', tecnologias: 'HTML,CSS,JavaScript', url: '/cumpleanos/universo.html' },
      { titulo: '⚡ Cumpleaños Neón Party', descripcion: 'Colores neón brillantes, grid Tron, efecto flickering y arcade.', tecnologias: 'HTML,CSS,JavaScript', url: '/cumpleanos/neon.html' },
      { titulo: '🌴 Cumpleaños Tropical', descripcion: 'Atardecer, palmeras, olas del océano y elementos flotantes de playa.', tecnologias: 'HTML,CSS,JavaScript', url: '/cumpleanos/tropical.html' },
      { titulo: '🦸 Cumpleaños Superhéroe', descripcion: 'Estilo cómic con speech bubbles, capa animada y colores vibrantes.', tecnologias: 'HTML,CSS,JavaScript', url: '/cumpleanos/superheroe.html' },
      { titulo: '🐠 Cumpleaños Bajo el Mar', descripcion: 'Océano profundo con peces, medusas, corales y burbujas animadas.', tecnologias: 'HTML,CSS,JavaScript', url: '/cumpleanos/bajo-el-mar.html' },
      { titulo: '❄️ Cumpleaños Invierno', descripcion: 'Nieve cayendo, aurora boreal, cristales de hielo y efecto escarcha.', tecnologias: 'HTML,CSS,JavaScript', url: '/cumpleanos/invierno.html' },
      { titulo: '😎 Cumpleaños Retro', descripcion: 'Estilo 80s synthwave con grid perspectiva, sol retro y neón.', tecnologias: 'HTML,CSS,JavaScript', url: '/cumpleanos/retro.html' },
      { titulo: '🔥 Cumpleaños Hollywood', descripcion: 'Lujo dorado, alfombra roja, focos y llamas animadas.', tecnologias: 'HTML,CSS,JavaScript', url: '/cumpleanos/fuego.html' },
    ];

    function renderProjects(data) {
      const all = [...proyectosExtra, ...data];
      const parser = new DOMParser();
      const grid = document.getElementById('projectsGrid');
      if (all.length === 0) {
        const doc = parser.parseFromString(
          '<div style="text-align:center;color:rgba(255,255,255,0.3);grid-column:1/-1;padding:40px;">Agrega proyectos desde el <a href="/admin" style="color:#00ff88;">panel de admin</a>.</div>',
          'text/html'
        );
        grid.innerHTML = '';
        grid.appendChild(document.importNode(doc.body.firstChild, true));
        document.getElementById('stat-proyectos').textContent = invitaciones.length;
        return;
      }
      document.getElementById('stat-proyectos').textContent = all.length + invitaciones.length;
      const html = all.map(p => {
        let slug = '';
        if (p.url) slug = p.url.replace(/^\/|\/$/g, '').split('/').pop();
        const shot = slug ? '/screenshots/' + slug + '.png' : null;
        return `
        <div class="project-card">
          <div class="project-img">
            ${p.imagen
              ? '<img src="/storage/' + p.imagen + '" style="width:100%;height:100%;object-fit:cover;" loading="lazy">'
              : (shot
                ? '<img src="' + shot + '" style="width:100%;height:100%;object-fit:cover;" loading="lazy">'
                : '<span style="font-size:2.4rem;font-weight:900;background:linear-gradient(135deg,#00ff88,#00ccff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">' + (p.titulo || '?').charAt(0).toUpperCase() + '</span>')
            }
          </div>
          <div class="project-info">
            <h3>${p.titulo}</h3>
            <p>${p.descripcion ? p.descripcion.substring(0, 100) + '...' : ''}</p>
            <div class="project-tags">
              ${(p.tecnologias || '').split(',').map(t => '<span>' + t.trim() + '</span>').join('')}
            </div>
            ${p.url ? '<a href="' + p.url + '" target="_blank" class="btn btn-outline" style="margin-top:12px;font-size:0.75rem;padding:8px 16px;"><i class="fas fa-external-link-alt"></i> Ver</a>' : ''}
          </div>
        </div>
      `}).join('');
      const doc = parser.parseFromString(html, 'text/html');
      grid.innerHTML = '';
      Array.from(doc.body.children).forEach(el => grid.appendChild(document.importNode(el, true)));
    }
    renderProjects(proyectosRaw);

    // ============ CONTACT FORM ============
    document.getElementById('contactForm').addEventListener('submit', async function(e) {
      e.preventDefault();
      const form = this;
      const data = new FormData(form);
      try {
        const res = await fetch('/api/contacto', {
          method: 'POST',
          headers: { 'Accept': 'application/json', 'X-CSRF-TOKEN': form.querySelector('input[name="_token"]').value },
          body: data
        });
        const json = await res.json();
        if (json.success) {
          Swal.fire('¡Enviado!', json.message, 'success');
          form.reset();
        }
      } catch(err) {
        Swal.fire('Error', 'No se pudo enviar el mensaje', 'error');
      }
    });

    // ============ SMOOTH SCROLL ============
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        document.getElementById('navLinks').classList.remove('show');
      });
    });

    // ============ PWA SERVICE WORKER ============
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/service-worker.js')
        .then(reg => console.log('✅ Service Worker registrado'))
        .catch(err => console.log('⚠️ Service Worker error:', err));
    }
  </script>
</body>
</html>

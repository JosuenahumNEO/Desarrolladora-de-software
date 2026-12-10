<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="PortDevs Solutions — desarrolladora de software: sistemas listos para tu empresa y software a la medida.">
  <title>Desarrolladora de Software — PortDevs Solutions</title>
  <link rel="icon" href="/svg/cube-hole.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="stylesheet" href="/css/tokens.css">
  <link rel="stylesheet" href="/css/diseno.css">
</head>
<body>

  <a class="skip-link" href="#contenido">Saltar al contenido</a>

  <header class="header">
    <a href="/?url=home" class="logo-container" aria-label="PortDevs Solutions, inicio">
      <span class="logo-chip"><img src="/svg/cube-hole.svg" alt="" class="logo-img"></span>
      <span class="logo-text">PortDevs Solutions</span>
    </a>

    <nav class="nav" aria-label="Secciones">
      <a href="#sistemas">Sistemas</a>
      <a href="#trabajar">Cómo trabajamos</a>
      <a href="/?url=home/conocenos">Conócenos</a>
      <a href="#contacto">Contacto</a>
    </nav>

    <a href="/?url=auth/login" class="btn-ingresar">Ingresar</a>
  </header>

  <main id="contenido">

    <!-- ===== Hero ===== -->
    <section class="hero-section">
      <div class="hero-inner animate-on-scroll">
        <span class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>Desarrolladora de software</span>
        <h1 class="main-title">Desarrolladora de software <span class="title-accent">| tu próxima solución</span></h1>
        <p class="hero-lead">Sistemas listos para operar en tu empresa y software a la medida, con desarrolladores que te responden en menos de 24 horas.</p>
        <div class="hero-actions">
          <a href="#sistemas" class="btn-black scroll-btn">Conocer más sistemas</a>
          <a href="/?url=home/solicitud" class="btn-outline">Contáctanos</a>
        </div>
      </div>
    </section>

    <!-- ===== Sistemas ===== -->
    <section id="sistemas" class="systems-section animate-on-scroll" aria-labelledby="titulo-sistemas">
      <div class="section-head">
        <p class="section-kicker">Catálogo</p>
        <h2 class="section-title" id="titulo-sistemas">Sistemas disponibles</h2>
      </div>

      <div class="cards-container flex-cards">
        <article class="card card-small">
          <span class="card-icon" aria-hidden="true"><i class="fa-solid fa-chalkboard-user"></i></span>
          <h3>Sistema de capacitación multiempresarial</h3>
          <p>Cursos, avance y reportes por empresa desde un mismo sistema.</p>
          <a href="/?url=home/sistema/capacitacion" class="btn-ver-mas">Ver más <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
        </article>

        <article class="card card-featured">
          <span class="card-badge">Destacado</span>
          <span class="card-icon" aria-hidden="true"><i class="fa-solid fa-building"></i></span>
          <h3>Sistema de venta de inmuebles</h3>
          <p>Propiedades, clientes, citas y documentos de cada operación en un solo lugar.</p>
          <a href="/?url=home/sistema/inmuebles" class="btn-ver-mas">Ver más <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
        </article>

        <article class="card card-small">
          <span class="card-icon" aria-hidden="true"><i class="fa-solid fa-graduation-cap"></i></span>
          <h3>Sistema de control escolar</h3>
          <p>Alumnos, grupos, calificaciones y pagos de tu institución.</p>
          <a href="/?url=home/sistema/escolar" class="btn-ver-mas">Ver más <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
        </article>
      </div>
    </section>

    <!-- ===== Cómo trabajamos ===== -->
    <section id="trabajar" class="feature-section animate-on-scroll" aria-labelledby="titulo-trabajar">
      <div class="section-head">
        <p class="section-kicker">Cómo trabajamos</p>
        <h2 class="section-title" id="titulo-trabajar">¿Sabes cómo es trabajar con nosotros?</h2>
      </div>

      <div class="cards-container grid-cards">
        <div class="card feature-card">
          <span class="card-icon" aria-hidden="true"><i class="fa-solid fa-bolt"></i></span>
          <h3>Atención rápida</h3>
          <p>No esperes más de 24 horas para que un desarrollador lea y conteste tu petición, estamos al pendiente en todo momento del cliente.</p>
        </div>

        <div class="card feature-card card-tall">
          <span class="card-icon" aria-hidden="true"><i class="fa-solid fa-code"></i></span>
          <h3>Software personalizado</h3>
          <p>Tu soporte no se detiene al comprar el software, los desarrolladores están disponibles para hacer cambios exclusivos para tu copia.</p>
        </div>

        <div class="card feature-card">
          <span class="card-icon" aria-hidden="true"><i class="fa-solid fa-shield-halved"></i></span>
          <h3>Calidad</h3>
          <p>Garantizamos un software de calidad donde la seguridad de tu información es nuestra prioridad.</p>
        </div>
      </div>
    </section>

    <!-- ===== CTA ===== -->
    <section class="cta-section animate-on-scroll">
      <div class="cta-inner">
        <h2 class="section-title large-title">Desarrollamos tu idea más compleja</h2>
        <p>Cuéntanos qué necesitas y un desarrollador te contactará.</p>
        <div class="center-btn">
          <a href="/?url=home/solicitud" class="btn-black">Contáctanos</a>
        </div>
      </div>
    </section>
  </main>

  <footer id="contacto" class="footer">
    <div class="footer-content">
      <div class="footer-brand">
        <span class="logo-chip"><img src="/svg/cube-hole.svg" alt="" class="logo-img"></span>
        <span class="logo-text">PortDevs Solutions</span>
      </div>

      <ul class="contact-info" aria-label="Contacto">
        <li class="contact-item">
          <i class="fa-brands fa-whatsapp icon" aria-hidden="true"></i>
          <span><span class="sr-only">WhatsApp: </span>3141430259</span>
        </li>
        <li class="contact-item">
          <i class="fa-regular fa-envelope icon" aria-hidden="true"></i>
          <span><span class="sr-only">Correo: </span>empresa@gmail.com</span>
        </li>
        <li class="contact-item">
          <i class="fa-solid fa-headset icon" aria-hidden="true"></i>
          <span><span class="sr-only">Soporte: </span>33 123 4567 89</span>
        </li>
      </ul>
    </div>

    <div class="copyright">
      <p>&copy; Todos los derechos reservados. <?= date('Y') ?></p>
      <nav class="legal-links" aria-label="Información legal">
        <a href="/?url=legal/terminos">Términos y condiciones</a>
        <a href="/?url=legal/privacidad">Política de privacidad</a>
      </nav>
    </div>
  </footer>

  <script src="/js/script.js"></script>
</body>
</html>

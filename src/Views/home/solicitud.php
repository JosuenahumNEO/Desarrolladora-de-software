<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Solicitud de contacto — PortDevs Solutions</title>
    <link rel="icon" href="/svg/cube-hole.svg" type="image/svg+xml">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap">
    <link rel="stylesheet" href="/css/tokens.css">
    <link rel="stylesheet" href="/css/publico.css">
    <link rel="stylesheet" href="/css/estilos-formulario.css">
</head>

<body>
    <header class="cabecera">
        <a href="/?url=home" class="cabecera-marca">
            <img src="/svg/cube-hole.svg" alt="" class="cabecera-logo">
            <span>PortDevs Solutions</span>
        </a>
        <a href="/?url=home" class="cabecera-volver">← Volver al inicio</a>
    </header>

    <main class="pagina-formulario">
        <section class="contenedor-formulario" aria-labelledby="titulo-solicitud">
            <div class="title">
                <p class="eyebrow">Contacto</p>
                <h1 class="H1" id="titulo-solicitud">Solicitud de contacto</h1>
                <p class="subtitulo">Cuéntanos qué necesitas. Un desarrollador revisará tu solicitud y te responderá en menos de 24 horas.</p>
            </div>

            <form id="form-contacto">
                <div class="datos">
                    <label for="user">Nombre</label>
                    <div class="input-datos">
                        <input type="text" name="user" id="user" placeholder="Nombre de tu empresa o persona"
                            autocomplete="organization" required>
                    </div>
                </div>

                <div class="datos">
                    <label for="contacto">Información de contacto</label>
                    <div class="input-datos">
                        <input type="text" name="contacto" id="contacto"
                            placeholder="Teléfono o correo" autocomplete="email" required>
                    </div>
                    <p class="ayuda">Usaremos este dato solo para responder a tu solicitud.</p>
                </div>

                <div class="datos">
                    <label for="descripcion">Descripción del sistema o problema</label>
                    <div class="input-datos">
                        <textarea id="descripcion" name="descripcion" rows="5"
                            placeholder="¿Qué te gustaría resolver con el software?" required></textarea>
                    </div>
                </div>

                <div class="datos">
                    <label for="date">¿Para qué fecha se necesita?</label>
                    <div class="input-datos input-fecha">
                        <input type="date" name="date" id="date" required>
                    </div>
                </div>

                <div class="contenedor-boton">
                    <button type="submit" class="btn-enviar">Enviar solicitud</button>
                </div>
            </form>
        </section>
    </main>

    <div class="modal-overlay" id="modal-overlay">
        <div class="modal-tarjeta" role="dialog" aria-modal="true" aria-labelledby="modal-mensaje">
            <button class="modal-cerrar-x" id="modal-cerrar-x" type="button" aria-label="Cerrar">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
            </button>
            <span class="modal-icono" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
            </span>
            <p class="modal-mensaje" id="modal-mensaje">Interesante idea, pronto nos comunicaremos con usted. ¡Muchas gracias!</p>
            <button class="btn-volver" id="btn-volver" type="button">Volver</button>
        </div>
    </div>

   <script src="/js/solicitud.js" defer></script>

</body>

</html>

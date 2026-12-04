/* ========================================
   PLantilla del JS de configuracion
======================================== */

const menu = document.getElementById('menu');
const sidebar = document.getElementById('sidebar');
const imagen = document.getElementById('keyframes2');
const main = document.getElementById('main');

const itemModo = document.getElementById('item-modo');
const iconoModo = document.getElementById('icono-modo');

const ICONO_LUNA = '/svg/moon-sat.svg';
const ICONO_SOL = '/svg/sun-light.svg';

/* CAmbio importante ahora cada icono guarda su ruta normal en "data-base" (esto para hacer cambio mas rapido de iconos negros a blanco).
   En modo oscuro se usa la version "White" de los iconos (ej: sun-lightWhite.svg) todos tienen su version white */
function rutaBase(img) {
    if (!img.dataset.base) {
        img.dataset.base = img.getAttribute('src');
    }
    return img.dataset.base;
}

function aplicarIcono(img, oscuro) {
    const base = rutaBase(img);
    img.src = oscuro ? base.replace(/\.svg$/, 'White.svg') : base;
}

function actualizarIconos(oscuro) {
    document.querySelectorAll('img[src*="svg/"]').forEach(img => aplicarIcono(img, oscuro));
}

/* menú hamburguesa del header */
if (menu && sidebar && main) {
    menu.addEventListener('click', () => {
        sidebar.classList.toggle('menu-toggle');
        main.classList.toggle('menu-toggle');

        if (imagen) {
            const actual = rutaBase(imagen);
            imagen.dataset.base = actual.endsWith('/keyframes.svg')
                ? '/svg/keyframes-solid.svg'
                : '/svg/keyframes.svg';
            aplicarIcono(imagen, document.body.classList.contains('modo-oscuro'));
        }
    });
}

/* modo oscuro */
function aplicarModoOscuro(activo) {
    document.body.classList.toggle('modo-oscuro', activo);
    if (itemModo) itemModo.setAttribute('aria-checked', String(activo));
    if (iconoModo) iconoModo.dataset.base = activo ? ICONO_SOL : ICONO_LUNA;
    actualizarIconos(activo);
    localStorage.setItem('modoOscuro', activo ? '1' : '0');
}

if (itemModo) {
    itemModo.addEventListener('click', () => {
        aplicarModoOscuro(!document.body.classList.contains('modo-oscuro'));
    });
}

aplicarModoOscuro(localStorage.getItem('modoOscuro') === '1');

/* ========================================
   INTERRUPTOR DE NOTIFICACIONES
======================================== */

const interruptorNotificaciones = document.getElementById(
    'interruptor-notificaciones'
);

// Recuperar la preferencia guardada
if (interruptorNotificaciones) {

    // Si no existe una preferencia guardada, inicia activado
    interruptorNotificaciones.checked =
        localStorage.getItem('notificacionesActivas') !== '0';

    // Evitar que al presionar el switch se abra otra vista
    interruptorNotificaciones.addEventListener('click', (event) => {
        event.stopPropagation();
    });

    // Guardar el estado cuando se active o desactive
    interruptorNotificaciones.addEventListener('change', () => {

        localStorage.setItem(
            'notificacionesActivas',
            interruptorNotificaciones.checked ? '1' : '0'
        );

    });
}







document.addEventListener("DOMContentLoaded", function () {



    // ========================================
    // INTERRUPTOR DE NOTIFICACIONES
    // ========================================

    const interruptorNotificaciones = document.getElementById(
        "interruptor-notificaciones"
    );

    const estadoNotificaciones = document.getElementById(
        "estado-notificaciones"
    );

// Recuperar la preferencia guardada al abrir la página
const notificacionesGuardadas = localStorage.getItem(
    "notificacionesActivas"
);

if (interruptorNotificaciones && notificacionesGuardadas !== null) {
    interruptorNotificaciones.checked =
        notificacionesGuardadas === "1";
}
    
    function actualizarEstadoNotificaciones() {
        if (!interruptorNotificaciones || !estadoNotificaciones) {
            return;
        }

        if (interruptorNotificaciones.checked) {
            estadoNotificaciones.textContent =
                "Notificaciones activadas";
        } else {
            estadoNotificaciones.textContent =
                "Notificaciones desactivadas";
        }
    }

    if (interruptorNotificaciones) {
        interruptorNotificaciones.addEventListener(
            "change",
            actualizarEstadoNotificaciones
        );

// Guardar la preferencia cuando cambie el interruptor
interruptorNotificaciones.addEventListener("change", function () {
    localStorage.setItem(
        "notificacionesActivas",
        interruptorNotificaciones.checked ? "1" : "0"
    );
});

        actualizarEstadoNotificaciones();
    }

});


// ==========================================
// 9. NAVEGACIÓN DEL MENÚ LATERAL
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // Rutas de las vistas
    const rutasVistas = {
        menu: "/?url=home",
        chat: "/?url=chat",
        configuracion: "/?url=configuracion"
    };

    // Seleccionar los botones del menú lateral
    const botonesSidebar = document.querySelectorAll(".btn-sidebar[data-accion]");

    botonesSidebar.forEach(boton => {

        boton.addEventListener("click", () => {

            const accion = boton.dataset.accion;

            // Verificar si existe una ruta para el botón seleccionado
            if (rutasVistas[accion]) {
                window.location.href = rutasVistas[accion];
            }

        });

    });

});


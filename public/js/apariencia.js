
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. ELEMENTOS DEL DISEÑO GENERAL
    // ==========================================

    const menu = document.getElementById("menu");
    const sidebar = document.getElementById("sidebar");
    const imagen = document.getElementById("keyframes2");
    const main = document.getElementById("main");

    const itemModo = document.getElementById("item-modo");
    const iconoModo = document.getElementById("icono-modo");

    const ICONO_LUNA = "/svg/moon-sat.svg";
    const ICONO_SOL = "/svg/sun-light.svg";


    // ==========================================
    // 2. FUNCIONES PARA CAMBIAR LOS ICONOS
    // ==========================================

    // Guardar la ruta original de cada icono
    function rutaBase(img) {

        if (!img.dataset.base) {
            img.dataset.base = img.getAttribute("src");
        }

        return img.dataset.base;
    }


    // Cambiar entre el icono normal y su versión blanca
    function aplicarIcono(img, oscuro) {

        const base = rutaBase(img);

        img.src = oscuro
            ? base.replace(/\.svg$/, "White.svg")
            : base;
    }


    // Actualizar todos los iconos SVG de la página
    function actualizarIconos(oscuro) {

        document.querySelectorAll('img[src*="svg/"]').forEach(img => {

            // El icono de luna/sol se controla por separado
            if (img === iconoModo) return;

            aplicarIcono(img, oscuro);

        });
    }


    // ==========================================
    // 3. MENÚ HAMBURGUESA
    // ==========================================

    if (menu && sidebar && main) {

        menu.addEventListener("click", () => {

            sidebar.classList.toggle("menu-toggle");
            main.classList.toggle("menu-toggle");

            if (imagen) {

                const actual = rutaBase(imagen);

                imagen.dataset.base = actual.endsWith("/keyframes.svg")
                    ? "/svg/keyframes-solid.svg"
                    : "/svg/keyframes.svg";

                aplicarIcono(
                    imagen,
                    document.body.classList.contains("modo-oscuro")
                );

            }

        });

    }


    // ==========================================
    // 4. TARJETAS DE APARIENCIA
    // ==========================================

    const tarjetas = document.querySelectorAll(".tarjeta");

    function actualizarTarjetas(modo) {

        tarjetas.forEach((tarjeta) => {

            const boton = tarjeta.querySelector(".boton-modo");
            const texto = tarjeta.querySelector(".texto-seleccion");

            if (!boton || !texto) return;

            const seleccionada = tarjeta.dataset.modo === modo;

            tarjeta.classList.toggle("seleccionada", seleccionada);

            boton.setAttribute(
                "aria-pressed",
                String(seleccionada)
            );

            texto.textContent = seleccionada
                ? "✓ Modo " + modo + " seleccionado"
                : "Seleccionar modo " + tarjeta.dataset.modo;

        });

    }


    // ==========================================
    // 5. APLICAR MODO CLARO U OSCURO
    // ==========================================

    function aplicarModoOscuro(activo, guardar = true) {

        document.body.classList.toggle("modo-oscuro", activo);

        // Sincronizar el interruptor lateral
        if (itemModo) {
            itemModo.setAttribute("aria-checked", String(activo));
        }

        // Cambiar el icono de luna por el de sol
        if (iconoModo) {
    iconoModo.dataset.base = activo ? ICONO_SOL : ICONO_LUNA;
    aplicarIcono(iconoModo, activo);
}

        // Cambiar los colores de todos los iconos SVG
        actualizarIconos(activo);

        // Actualizar las tarjetas de apariencia
        actualizarTarjetas(activo ? "oscuro" : "claro");

        // Guardar el modo seleccionado
        if (guardar) {

            try {

                localStorage.setItem(
                    "modoOscuro",
                    activo ? "1" : "0"
                );

            } catch (error) {

                console.warn(
                    "No se pudo guardar la preferencia de apariencia.",
                    error
                );

            }

        }

    }


    // ==========================================
    // 6. INTERRUPTOR DEL MENÚ LATERAL
    // ==========================================

    if (itemModo) {

        itemModo.addEventListener("click", () => {

            const oscuroActivado =
                !document.body.classList.contains("modo-oscuro");

            aplicarModoOscuro(oscuroActivado);

        });

    }


    // ==========================================
    // 7. BOTONES DE LAS TARJETAS
    // ==========================================

    tarjetas.forEach((tarjeta) => {

        const boton = tarjeta.querySelector(".boton-modo");

        if (!boton) return;

        boton.addEventListener("click", () => {

            const modoElegido = tarjeta.dataset.modo;

            aplicarModoOscuro(modoElegido === "oscuro");

        });

    });


    // ==========================================
    // 8. RESTAURAR EL MODO GUARDADO
    // ==========================================

    let modoGuardado = "0";

    try {

        modoGuardado = localStorage.getItem("modoOscuro") || "0";

    } catch (error) {

        console.warn(
            "No se pudo recuperar la preferencia de apariencia.",
            error
        );

    }

    aplicarModoOscuro(modoGuardado === "1", false);


    // ==========================================
    // 9. BOTONES PREPARADOS PARA CONECTARSE
    // ==========================================

    document.querySelectorAll("[data-accion]").forEach((boton) => {

        boton.addEventListener("click", () => {

            const accion = boton.dataset.accion;

            console.log("Clic en:", accion);

        });

    });


    // ==========================================
    // 10. NAVEGACIÓN ENTRE LAS VISTAS
    // ==========================================

    const rutasVistas = {

        menu: "/?url=home",
        chat: "/?url=chat",
        configuracion: "/?url=configuracion"

    };

    document.querySelectorAll(".btn-sidebar[data-accion]").forEach((boton) => {

        boton.addEventListener("click", () => {

            const accion = boton.dataset.accion;
            const ruta = rutasVistas[accion];

            if (ruta) {
                window.location.href = ruta;
            }

        });

    });

});

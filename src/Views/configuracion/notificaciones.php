<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Notificaciones</title>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap">
    <link rel="stylesheet" href="/css/tokens.css">
    <link rel="stylesheet" href="/css/base.css">
    <link rel="stylesheet" href="/css/notificaciones.css">
    <link rel="stylesheet" href="/css/modal-usuario.css">
    <script src="/js/notificaciones.js"></script>
</head>

<body>

    <!--header-->
    <header>
        <div class="left">
            <div class="menu-container">
                <div class="menu" id="menu">
                    <img src="/svg/keyframes.svg" alt="" id="keyframes2">
                </div>
            </div>
            <div class="brand">
                <img src="/svg/cube-hole.svg" alt="" class="logo">
                <span class="name"> PortDevs Solutions</span>
            </div>
        </div>

        <div class="right">
            <!--AQUI IRA FOTO DEL USUARIO NO ICO, luego cambiar-->
            <img src="/img/usuario.jpeg" alt="" class="user" id="enviar" style="cursor:pointer;">
        </div>

        <!-- MODAL DE USUARIO -->
        <div class="modal" id="modal">
            <div class="contenido">
                <button class="volver" id="volver" type="button" aria-label="Cerrar">X</button>
        
                <div class="imagen">
                    <img src="/img/usuario.jpeg" alt="Imagen de usuario" class="imagen-usuario">
                </div>
        
                <div class="datos">
                    <label class="etiqueta">Nombre:</label>
                    <span class="info"><?= htmlspecialchars($_SESSION['usuario_nombre'] ?? 'Usuario') ?></span>
                </div>
        
                <div class="datos">
                    <label class="etiqueta">Correo:</label>
                    <span class="info"><?= htmlspecialchars($_SESSION['usuario_correo'] ?? '') ?></span>
                </div>
        
                <div class="seccion">
                    <button class="log-out" id="log-out" type="button" onclick="window.location.href='/?url=auth/logout'">Cerrar sesión</button>
                    <button class="perfil" id="perfil" type="button" onclick="window.location.href='/?url=configuracion/cuenta'">Editar perfil</button>
                </div>
            </div>
        </div>

    </header>

    <!--Sidebar-->
    <div class="sidebar" id="sidebar">
        <nav>
            <ul>
                <li>
                    <button class="btn-sidebar" data-accion="menu">
                        <img src="/svg/border-all-solid-full.svg" alt="">
                        <span class="texto">Menú</span>
                    </button>
                </li>
                <li>
                    <button class="btn-sidebar" data-accion="chat">
                        <img src="/svg/comment-dots-regular-full.svg" alt="">
                        <span class="texto">Chat</span>
                    </button>
                </li>
                <li>
                    <button class="btn-sidebar" data-accion="configuracion" aria-current="page">
                        <img src="/svg/gear-solid-full.svg" alt="">
                        <span class="texto">Configuración</span>
                    </button>
                </li>
                <li>
                    <!-- No lleva algun data-accion porque el JS la maneja aparte (para el modo oscuro) -->
                    <button class="btn-sidebar" id="item-modo" role="switch" aria-checked="false">
                        <img id="icono-modo" src="/svg/moon-sat.svg" alt="">
                        <span class="texto">Modo oscuro</span>
                        <span class="switch">
                            <span class="slider"></span>
                        </span>
                    </button>
                </li>

                <!--Logout-->
                <li class="down">
                    <button class="btn-sidebar red-jhon" data-accion="logout">
                        <img src="/svg/right-from-bracket-solid-full.svg" alt="">
                        <span class="texto">Cerrar Sesión</span>
                    </button>
                </li>
            </ul>
        </nav>
    </div>

    <main id="main">
        <p class="titulo-pagina">Notificaciones</p>


        <p class="descripcion">
            Activa o desactiva las notificaciones según tus preferencias.
        </p>


        <div class="lista-notificaciones">

            <div class="opcion-notificacion">

                <label class="control-notificaciones" for="interruptor-notificaciones">

                    <svg class="icono-campana" xmlns="http://www.w3.org/2000/svg" width="36" height="36"
                        viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                        stroke-linejoin="round" aria-hidden="true">

                        <path d="M18 8a6 6 0 0 0-12 0
                    c0 7-3 7-3 9h18c0-2-3-2-3-9" />

                        <path d="M10 21h4" />
                        <path d="M10 3a2 2 0 0 1 4 0" />

                    </svg>

                    <input type="checkbox" id="interruptor-notificaciones" class="entrada-interruptor"
                        aria-label="Activar o desactivar notificaciones" checked>

                    <span class="interruptor-visual" aria-hidden="true">
                        <span class="circulo-interruptor"></span>
                    </span>

                </label>

                <span class="texto-notificacion">
                    Notificaciones
                </span>

            </div>

            <p class="estado-notificaciones" id="estado-notificaciones" aria-live="polite">
                Notificaciones activadas
            </p>

        </div>



    </main>

    <script src="/js/modal-usuario.js"></script>

</body>

</html>

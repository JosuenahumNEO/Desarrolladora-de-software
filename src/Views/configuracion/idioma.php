<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Configuración de idioma</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap">
    <link rel="stylesheet" href="/css/tokens.css">
    <link rel="stylesheet" href="/css/base.css">
    <link rel="stylesheet" href="/css/idioma.css">
    <link rel="stylesheet" href="/css/modal-usuario.css">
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
        <p class="titulo-pagina">Idioma</p>

        <section class="panel-idioma">
            <div class="idioma-actual" id="idioma-actual" aria-live="polite">
                Idioma actual:
                <span data-i18n="espanolMexico">Español (México)</span>
            </div>

            <div class="selector-contenedor">
                <label for="selector-idioma" class="texto-oculto">
                    Seleccionar otro idioma
                </label>

                <select id="selector-idioma">
                    <option value="" disabled selected>otro idioma</option>
                    <option value="es-MX">🇲🇽 Español (México)</option>
                    <option value="zh-CN">🇨🇳 Chino (Simplificado)</option>
                    <option value="hi-IN">🇮🇳 Hindi</option>
                    <option value="en-GB">🇬🇧 Inglés (Reino Unido)</option>
                    <option value="ru-RU">🇷🇺 Ruso</option>
                    <option value="fr-FR">🇫🇷 Francés</option>
                </select>
            </div>
        </section>


        <section class="lista-idiomas" aria-label="Idiomas disponibles">

            <button class="tarjeta-idioma" type="button" data-idioma="zh-CN" aria-label="Chino simplificado">
                <img src="/img/china.jpg" alt="Chino simplificado">
            </button>

            <button class="tarjeta-idioma" type="button" data-idioma="es-MX" aria-label="Español de México">
                <img src="/img/mexico.jpg" alt="Español de México">
            </button>

            <button class="tarjeta-idioma" type="button" data-idioma="hi-IN" aria-label="Hindi">
                <img src="/img/india.png" alt="Hindi">
            </button>

            <button class="tarjeta-idioma" type="button" data-idioma="en-GB" aria-label="Inglés británico">
                <img src="/img/reino-unido.png" alt="Inglés británico">
            </button>

            <button class="tarjeta-idioma" type="button" data-idioma="ru-RU" aria-label="Ruso">
                <img src="/img/rusia.png" alt="Ruso">
            </button>

            <button class="tarjeta-idioma" type="button" data-idioma="fr-FR" aria-label="Francés">
                <img src="/img/francia.png" alt="Francés">
            </button>

        </section>


        <div class="ilustracion" aria-hidden="true">
            <span>文</span>
            <span>A</span>
        </div>

    </main>

    <script src="/js/idioma.js"></script>
    <script src="/js/modal-usuario.js"></script>

</body>

</html>

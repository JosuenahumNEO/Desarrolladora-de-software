<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($systemTitle ?? 'Sistema') ?> — PortDevs Solutions</title>
    <link rel="icon" href="/svg/cube-hole.svg" type="image/svg+xml">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap">
    <link rel="stylesheet" href="/css/tokens.css">
    <link rel="stylesheet" href="/css/sistema.css">
</head>
<body>

    <header class="page-header">
        <a href="/?url=home" class="brand" aria-label="PortDevs Solutions, inicio">
            <span class="brand-chip"><img src="/svg/cube-hole.svg" alt=""></span>
            <span class="brand-name">PortDevs Solutions</span>
        </a>

        <div class="header-actions">
            <button type="button" class="btn-theme-toggle" id="themeToggleBtn" aria-pressed="false">
                <svg class="icon-moon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>
                <svg class="icon-sun" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
                <span id="themeText">Modo oscuro</span>
            </button>
            <a href="<?= htmlspecialchars($actionUrl ?? '#') ?>" class="btn-interactive"><?= htmlspecialchars($actionText ?? 'Ingresar') ?></a>
        </div>
    </header>

    <main class="page-main">
        <nav class="breadcrumb" aria-label="Ruta">
            <a href="<?= htmlspecialchars($backUrl ?? '#') ?>" class="btn-action">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
                <?= htmlspecialchars($backText ?? 'Volver') ?>
            </a>
        </nav>

        <div class="system-content-wrapper">

            <div class="content-info-col">
                <p class="eyebrow">Sistema</p>
                <h1 class="page-title"><?= htmlspecialchars($systemTitle ?? 'Sistema') ?></h1>

                <p class="content-description">
                    <?= htmlspecialchars($description ?? 'Descripción general del sistema. En este espacio se detalla el funcionamiento principal, propósito y beneficios para los usuarios.') ?>
                </p>

                <?php if (!empty($features)): ?>
                    <ul class="content-features">
                        <?php foreach ($features as $feature): ?>
                            <li><?= htmlspecialchars($feature) ?></li>
                        <?php endforeach; ?>
                    </ul>
                <?php endif; ?>

                <div class="content-actions">
                    <a href="<?= htmlspecialchars($actionUrl ?? '#') ?>" class="btn-interactive btn-lg"><?= htmlspecialchars($actionText ?? 'Ingresar') ?></a>
                    <a href="/?url=home/solicitud" class="btn-secondary-lg">Solicitar información</a>
                </div>
            </div>

            <div class="content-media-slot">
                <?php if (!empty($imageUrl)): ?>
                    <img src="<?= htmlspecialchars($imageUrl) ?>" alt="<?= htmlspecialchars($systemTitle ?? 'Imagen del Sistema') ?>">
                <?php else: ?>
                    <svg class="slot-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                        <circle cx="8.5" cy="8.5" r="1.5"></circle>
                        <polyline points="21 15 16 10 5 21"></polyline>
                    </svg>
                    <span class="slot-label">Imagen del sistema próximamente</span>
                <?php endif; ?>
            </div>

        </div>
    </main>

    <footer class="page-footer">
        <p>&copy; PortDevs Solutions <?= date('Y') ?></p>
    </footer>

    <script>
        // Modo oscuro: misma clave de localStorage que el resto del sitio
        (function () {
            const btn = document.getElementById('themeToggleBtn');
            const texto = document.getElementById('themeText');

            function aplicar(oscuro) {
                document.body.classList.toggle('modo-oscuro', oscuro);
                btn.setAttribute('aria-pressed', oscuro ? 'true' : 'false');
                texto.textContent = oscuro ? 'Modo claro' : 'Modo oscuro';
            }

            let guardado = false;
            try { guardado = localStorage.getItem('modoOscuro') === '1'; } catch (e) {}
            aplicar(guardado);

            btn.addEventListener('click', function () {
                const oscuro = !document.body.classList.contains('modo-oscuro');
                aplicar(oscuro);
                try { localStorage.setItem('modoOscuro', oscuro ? '1' : '0'); } catch (e) {}
            });
        })();
    </script>
</body>
</html>

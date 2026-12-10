# PortDevs Solutions — Frontend (React + Vite)

Interfaz del sitio y de los paneles. El backend PHP (`../public`, `../src`) queda como API.

## Arrancar en desarrollo

Se necesitan dos procesos:

```bash
# 1) API PHP (desde la raíz del repo)
php -S localhost:8000 -t public

# 2) Frontend (desde frontend/)
npm install
npm run dev        # http://localhost:5173
```

Vite redirige `/api/*` a `localhost:8000`, así que la cookie de sesión de PHP funciona sin configurar CORS.

`npm run build` genera `dist/` (estático). En producción hay que servir `dist/` y redirigir `/api/*` al `public/index.php` de PHP.

## API usada

| Método | Ruta            | Descripción                    |
|--------|-----------------|--------------------------------|
| GET    | `/api/me`       | Usuario en sesión (401 si no)  |
| POST   | `/api/login`    | `{ correo, contrasena }`       |
| POST   | `/api/registro` | `{ nombre, correo, contrasena, confirmar, terminos }` |
| POST   | `/api/logout`   | Cierra la sesión               |

Implementada en `src/Controllers/ApiController.php`. Las acciones de configuración (cambiar contraseña, 2FA, teléfono, descarga/eliminación de datos), la solicitud de contacto y el chat **todavía no tienen endpoint**: están simuladas en `src/lib/api.js` (`pendiente.*`) y en `src/data/chat.js`, marcadas con `TODO(backend)`.

## Estructura

```
src/
  styles/        tokens.css (sistema de diseño) · base · components · layouts · pages
  components/ui/ Button, Field (TextField/PasswordField/…), Modal, Switch, Avatar, Logo…
  layouts/       PublicLayout · AuthLayout · AppLayout (sidebar) · SettingsLayout
  context/       AuthContext (sesión) · PreferencesContext (tema y accesibilidad) · ToastContext
  pages/         public/ · auth/ · app/ (paneles y chat) · settings/
  data/          catálogo de sistemas, datos de la empresa, chat de demostración
  content/       términos y política de privacidad (HTML estático)
```

## Sistema de diseño

Dirección "Trust & Authority" para servicios B2B (generada con la skill UI/UX Pro Max).

- **Color:** tinta navy (`#0B1120`) para bloques de marca, azul de confianza para acciones
  (`#2563EB` en claro, `#60A5FA` en oscuro), ámbar solo decorativo. Todos los textos ≥ 4.5:1.
- **Tipografía:** Space Grotesk (títulos), DM Sans (texto), JetBrains Mono (etiquetas).
- **Iconos:** `lucide-react` (SVG). Nada de emojis como iconos.
- **Temas:** claro, oscuro o del sistema (`html[data-theme]`), más contraste alto, tamaño de texto,
  fuente y reducir movimiento desde Configuración → Accesibilidad.

Reglas: los componentes usan solo tokens semánticos (`--bg`, `--text`, `--primary`…), nunca hex sueltos;
áreas táctiles de 44 px; foco visible; etiquetas visibles en todos los campos.

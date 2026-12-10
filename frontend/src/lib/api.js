/**
 * Cliente HTTP del backend PHP. En desarrollo Vite redirige /api → localhost:8000.
 * Las respuestas son JSON con la forma { ok, data?, error? }.
 */
export class ApiError extends Error {
  constructor(message, status, fields) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

async function request(path, { method = 'GET', body } = {}) {
  let res;
  try {
    res = await fetch(`/api/${path}`, {
      method,
      credentials: 'same-origin',
      headers: {
        Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        'X-Requested-With': 'XMLHttpRequest',
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('No pudimos conectar con el servidor. Revisa tu conexión e intenta de nuevo.', 0);
  }

  let json = null;
  try { json = await res.json(); } catch { /* respuesta vacía o no JSON */ }

  if (!res.ok || !json?.ok) {
    throw new ApiError(json?.error || 'Ocurrió un error inesperado. Intenta de nuevo.', res.status, json?.fields);
  }
  return json.data;
}

export const api = {
  me: () => request('me'),
  login: (correo, contrasena) => request('login', { method: 'POST', body: { correo, contrasena } }),
  registro: (datos) => request('registro', { method: 'POST', body: datos }),
  logout: () => request('logout', { method: 'POST' }),
};

/**
 * Acciones de configuración que aún no tienen endpoint en el backend.
 * Simulan latencia para que la interfaz muestre estados de carga reales.
 * TODO(backend): reemplazar cada una por request('...').
 */
const simular = (valor, ms = 700) => new Promise((r) => setTimeout(() => r(valor), ms));
export const pendiente = {
  actualizarPerfil: (datos) => simular(datos),
  cambiarContrasena: () => simular(true),
  enviarCodigo2fa: () => simular(true),
  verificarCodigo2fa: (codigo) => simular(/^\d{6}$/.test(codigo)),
  guardarTelefono: (tel) => simular(tel),
  solicitarDescargaDatos: () => simular(true, 1600),
  solicitarEliminacion: () => simular(true),
  enviarSolicitud: (datos) => simular(datos, 900),
};

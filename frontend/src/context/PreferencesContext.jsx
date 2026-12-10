import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const CLAVE = 'pd-preferencias';

const PREDETERMINADAS = {
  tema: 'sistema',          // 'claro' | 'oscuro' | 'sistema'
  escalaTexto: 100,         // % del tamaño base
  contraste: 'normal',      // 'normal' | 'alto'
  fuente: 'predeterminada', // ver FUENTES
  movimiento: 'auto',       // 'auto' | 'reducido'
  idioma: 'es-MX',
  notificaciones: { general: true, mensajes: true, solicitudes: true, novedades: false },
  permisos: { camara: false, microfono: false, notificaciones: false, telefono: false, sms: false },
};

export const FUENTES = {
  predeterminada: { nombre: 'Predeterminada (DM Sans)', css: "'DM Sans', ui-sans-serif, system-ui, sans-serif" },
  sistema: { nombre: 'Fuente del sistema', css: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" },
  verdana: { nombre: 'Verdana (alta legibilidad)', css: 'Verdana, Geneva, sans-serif' },
  tahoma: { nombre: 'Tahoma', css: 'Tahoma, Geneva, sans-serif' },
  georgia: { nombre: 'Georgia (serif)', css: 'Georgia, serif' },
  mono: { nombre: 'Monoespaciada', css: "'JetBrains Mono', ui-monospace, monospace" },
};

function leer() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) || '{}');
    return {
      ...PREDETERMINADAS,
      ...guardado,
      notificaciones: { ...PREDETERMINADAS.notificaciones, ...guardado.notificaciones },
      permisos: { ...PREDETERMINADAS.permisos, ...guardado.permisos },
    };
  } catch {
    return PREDETERMINADAS;
  }
}

const PreferencesContext = createContext(null);

export function PreferencesProvider({ children }) {
  const [prefs, setPrefs] = useState(leer);
  const [sistemaOscuro, setSistemaOscuro] = useState(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const fn = (e) => setSistemaOscuro(e.matches);
    mq.addEventListener('change', fn);
    return () => mq.removeEventListener('change', fn);
  }, []);

  const temaEfectivo = prefs.tema === 'sistema' ? (sistemaOscuro ? 'dark' : 'light') : prefs.tema === 'oscuro' ? 'dark' : 'light';

  // Refleja las preferencias en <html> para que el CSS reaccione.
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = temaEfectivo;
    root.dataset.contrast = prefs.contraste === 'alto' ? 'high' : 'normal';
    root.dataset.motion = prefs.movimiento === 'reducido' ? 'reduce' : 'auto';
    root.style.fontSize = `${prefs.escalaTexto}%`;
    root.style.setProperty('--font-user', (FUENTES[prefs.fuente] ?? FUENTES.predeterminada).css);
    root.lang = prefs.idioma.split('-')[0];
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', temaEfectivo === 'dark' ? '#0B1120' : '#F7F9FC');
    localStorage.setItem(CLAVE, JSON.stringify(prefs));
  }, [prefs, temaEfectivo]);

  const setPreferencia = useCallback((clave, valor) => {
    setPrefs((p) => ({ ...p, [clave]: typeof valor === 'function' ? valor(p[clave]) : valor }));
  }, []);

  const restablecerAccesibilidad = useCallback(() => {
    setPrefs((p) => ({
      ...p,
      escalaTexto: PREDETERMINADAS.escalaTexto,
      contraste: PREDETERMINADAS.contraste,
      fuente: PREDETERMINADAS.fuente,
      movimiento: PREDETERMINADAS.movimiento,
    }));
  }, []);

  const value = useMemo(
    () => ({ ...prefs, temaEfectivo, setPreferencia, restablecerAccesibilidad }),
    [prefs, temaEfectivo, setPreferencia, restablecerAccesibilidad],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error('usePreferences debe usarse dentro de <PreferencesProvider>');
  return ctx;
}

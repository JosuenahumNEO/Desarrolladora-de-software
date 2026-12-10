import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../lib/api';

const AuthContext = createContext(null);

/** Ruta de inicio según el rol que devuelve el backend. */
export function rutaInicio(rol) {
  if (rol === 'superadmin') return '/superadmin';
  if (rol === 'admin') return '/admin';
  return '/cliente';
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let activo = true;
    api.me()
      .then((u) => activo && setUsuario(u))
      .catch(() => activo && setUsuario(null))
      .finally(() => activo && setCargando(false));
    return () => { activo = false; };
  }, []);

  const login = useCallback(async (correo, contrasena) => {
    const u = await api.login(correo, contrasena);
    setUsuario(u);
    return u;
  }, []);

  const registro = useCallback(async (datos) => {
    const u = await api.registro(datos);
    setUsuario(u);
    return u;
  }, []);

  const logout = useCallback(async () => {
    try { await api.logout(); } finally { setUsuario(null); }
  }, []);

  const actualizarLocal = useCallback((cambios) => setUsuario((u) => (u ? { ...u, ...cambios } : u)), []);

  const value = useMemo(
    () => ({ usuario, cargando, login, registro, logout, actualizarLocal }),
    [usuario, cargando, login, registro, logout, actualizarLocal],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
}

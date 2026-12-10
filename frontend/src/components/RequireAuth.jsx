import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth, rutaInicio } from '../context/AuthContext';

export function PantallaCarga() {
  return (
    <div style={{ minHeight: '100dvh', display: 'grid', placeItems: 'center' }} role="status">
      <span className="spinner" style={{ width: 28, height: 28, color: 'var(--primary)' }} aria-hidden="true" />
      <span className="sr-only">Cargando…</span>
    </div>
  );
}

/** Protege rutas privadas. Si se pasan `roles`, además restringe por rol. */
export default function RequireAuth({ roles }) {
  const { usuario, cargando } = useAuth();
  const location = useLocation();

  if (cargando) return <PantallaCarga />;
  if (!usuario) return <Navigate to="/login" replace state={{ desde: location.pathname }} />;
  if (roles && !roles.includes(usuario.rol)) return <Navigate to={rutaInicio(usuario.rol)} replace />;
  return <Outlet />;
}

/** Para /login y /registro: si ya hay sesión, manda al panel. */
export function SoloInvitados() {
  const { usuario, cargando } = useAuth();
  if (cargando) return <PantallaCarga />;
  if (usuario) return <Navigate to={rutaInicio(usuario.rol)} replace />;
  return <Outlet />;
}

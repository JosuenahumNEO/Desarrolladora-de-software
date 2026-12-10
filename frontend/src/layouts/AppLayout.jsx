import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LayoutGrid, LogOut, Menu, MessagesSquare, Settings, X } from 'lucide-react';
import Logo from '../components/ui/Logo';
import Avatar from '../components/ui/Avatar';
import ThemeToggle from '../components/ui/ThemeToggle';
import UserMenu, { ETIQUETA_ROL } from '../components/UserMenu';
import { useAuth, rutaInicio } from '../context/AuthContext';

export default function AppLayout() {
  const { usuario, logout } = useAuth();
  const [abierto, setAbierto] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const inicio = rutaInicio(usuario?.rol);

  useEffect(() => setAbierto(false), [location.pathname]);
  useEffect(() => {
    if (!abierto) return;
    const esc = (e) => e.key === 'Escape' && setAbierto(false);
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [abierto]);

  const items = [
    { to: inicio, label: usuario?.rol === 'usuario' ? 'Sistemas' : 'Panel', icono: LayoutGrid, end: true },
    { to: '/chat', label: 'Chat', icono: MessagesSquare },
    { to: '/configuracion', label: 'Configuración', icono: Settings },
  ];

  const salir = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="app">
      <a className="skip-link" href="#contenido">Saltar al contenido</a>

      <aside className={`sidebar${abierto ? ' is-open' : ''}`} id="sidebar" aria-label="Navegación de la cuenta">
        <div className="sidebar__head">
          <Logo to={inicio} />
          <button type="button" className="btn btn--ghost btn--icon hide-lg" onClick={() => setAbierto(false)} aria-label="Cerrar menú">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <nav className="sidebar__nav">
          <ul>
            {items.map(({ to, label, icono: Icono, end }) => (
              <li key={to}>
                <NavLink to={to} end={end} className="sidebar__link">
                  <Icono size={20} aria-hidden="true" />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="sidebar__foot">
          <div className="sidebar__user">
            <Avatar name={usuario?.nombre} src={usuario?.foto} />
            <div style={{ minWidth: 0 }}>
              <p className="sidebar__name">{usuario?.nombre}</p>
              <p className="sidebar__role">{ETIQUETA_ROL[usuario?.rol] ?? 'Cliente'}</p>
            </div>
          </div>
          <button type="button" className="sidebar__link" onClick={salir}>
            <LogOut size={20} aria-hidden="true" /> Cerrar sesión
          </button>
        </div>
      </aside>
      {abierto && <div className="sidebar-scrim" onClick={() => setAbierto(false)} aria-hidden="true" />}

      <div className="app__main">
        <header className="topbar">
          <button
            type="button"
            className="btn btn--ghost btn--icon hide-lg"
            onClick={() => setAbierto(true)}
            aria-label="Abrir menú"
            aria-controls="sidebar"
            aria-expanded={abierto}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
          <span className="hide-lg"><Logo to={inicio} compact /></span>
          <div className="topbar__spacer" />
          <ThemeToggle />
          <UserMenu />
        </header>
        <main id="contenido" className="app__content" tabIndex={-1}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

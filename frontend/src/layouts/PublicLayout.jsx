import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowRight, Mail, Menu, MessageCircle, Phone, X } from 'lucide-react';
import Logo from '../components/ui/Logo';
import Button from '../components/ui/Button';
import ThemeToggle from '../components/ui/ThemeToggle';
import { useAuth, rutaInicio } from '../context/AuthContext';
import { CONTACTO } from '../data/empresa';

const NAV = [
  { to: '/#sistemas', label: 'Sistemas' },
  { to: '/#como-trabajamos', label: 'Cómo trabajamos' },
  { to: '/conocenos', label: 'Conócenos' },
  { to: '/solicitud', label: 'Contacto' },
];

export default function PublicLayout() {
  const { usuario } = useAuth();
  const [abierto, setAbierto] = useState(false);
  const location = useLocation();

  useEffect(() => setAbierto(false), [location]);

  return (
    <div className="public">
      <a className="skip-link" href="#contenido">Saltar al contenido</a>

      <header className="site-header">
        <div className="container site-header__inner">
          <Logo />
          <nav className={`site-nav${abierto ? ' is-open' : ''}`} aria-label="Principal" id="nav-principal">
            <ul>
              {NAV.map((n) => (
                <li key={n.to}>
                  <NavLink to={n.to} className="site-nav__link">{n.label}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="site-header__actions">
            <ThemeToggle />
            {usuario ? (
              <Button variant="primary" to={rutaInicio(usuario.rol)} className="hide-sm">Mi panel</Button>
            ) : (
              <Button variant="primary" to="/login" className="hide-sm">Ingresar</Button>
            )}
            <button
              type="button"
              className="btn btn--ghost btn--icon show-sm"
              aria-expanded={abierto}
              aria-controls="nav-principal"
              aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setAbierto((v) => !v)}
            >
              {abierto ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
        {abierto && (
          <div className="site-nav-mobile show-sm">
            <ul className="container">
              {NAV.map((n) => (
                <li key={n.to}><Link to={n.to}>{n.label}</Link></li>
              ))}
              <li>
                <Button variant="primary" block to={usuario ? rutaInicio(usuario.rol) : '/login'}>
                  {usuario ? 'Mi panel' : 'Ingresar'}
                </Button>
              </li>
            </ul>
          </div>
        )}
      </header>

      <main id="contenido" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container site-footer__grid">
          <div className="stack" style={{ gap: 'var(--space-3)' }}>
            <Logo onInk />
            <p className="site-footer__tagline">
              Sistemas listos para operar y software a la medida, con soporte directo de quienes lo construyen.
            </p>
          </div>
          <div>
            <h2 className="site-footer__title">Contacto</h2>
            <ul className="site-footer__list">
              <li><MessageCircle size={16} aria-hidden="true" /><a href={CONTACTO.whatsapp.href}>WhatsApp {CONTACTO.whatsapp.texto}</a></li>
              <li><Mail size={16} aria-hidden="true" /><a href={CONTACTO.correo.href}>{CONTACTO.correo.texto}</a></li>
              <li><Phone size={16} aria-hidden="true" /><a href={CONTACTO.soporte.href}>Soporte {CONTACTO.soporte.texto}</a></li>
            </ul>
          </div>
          <div>
            <h2 className="site-footer__title">Empresa</h2>
            <ul className="site-footer__list">
              <li><Link to="/conocenos">Conócenos</Link></li>
              <li><Link to="/solicitud">Solicitar un sistema <ArrowRight size={14} aria-hidden="true" /></Link></li>
              <li><Link to="/legal/terminos">Términos y condiciones</Link></li>
              <li><Link to="/legal/privacidad">Política de privacidad</Link></li>
            </ul>
          </div>
        </div>
        <div className="container site-footer__bottom">
          <p>© {new Date().getFullYear()} PortDevs Solutions. Todos los derechos reservados.</p>
          <p>{CONTACTO.ubicacion}</p>
        </div>
      </footer>
    </div>
  );
}

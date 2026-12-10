import { Outlet } from 'react-router-dom';
import { Clock3, Headset, ShieldCheck } from 'lucide-react';
import Logo, { LogoMark } from '../components/ui/Logo';
import ThemeToggle from '../components/ui/ThemeToggle';

const PUNTOS = [
  { icono: Clock3, texto: 'Respuesta en menos de 24 horas' },
  { icono: Headset, texto: 'Soporte directo de los desarrolladores' },
  { icono: ShieldCheck, texto: 'Tu información, siempre protegida' },
];

export default function AuthLayout() {
  return (
    <div className="auth">
      <a className="skip-link" href="#contenido">Saltar al formulario</a>
      <aside className="auth__brand" aria-label="PortDevs Solutions">
        <div className="grid-bg" aria-hidden="true" />
        <LogoMark className="auth__cube" size={360} strokeWidth={0.6} />
        <Logo onInk />
        <div className="auth__pitch">
          <h2>Desarrollamos software a tu medida y te acompañamos después de la compra.</h2>
          <ul>
            {PUNTOS.map(({ icono: Icono, texto }) => (
              <li key={texto}><span><Icono size={18} aria-hidden="true" /></span>{texto}</li>
            ))}
          </ul>
        </div>
        <p className="auth__foot">© {new Date().getFullYear()} PortDevs Solutions</p>
      </aside>

      <div className="auth__panel">
        <div className="auth__top">
          <span className="show-md"><Logo /></span>
          <ThemeToggle />
        </div>
        <main id="contenido" className="auth__form" tabIndex={-1}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

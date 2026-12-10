import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { SECCIONES } from '../pages/settings/secciones';

export default function SettingsLayout() {
  const { pathname } = useLocation();
  const enIndice = pathname.replace(/\/$/, '') === '/configuracion';

  return (
    <div className={`settings${enIndice ? ' settings--index' : ''}`}>
      <aside className="settings__nav" aria-label="Secciones de configuración">
        <h1 className="settings__title">Configuración</h1>
        <ul>
          {SECCIONES.map(({ slug, titulo, icono: Icono }) => (
            <li key={slug}>
              <NavLink to={`/configuracion/${slug}`} className="settings__link">
                <Icono size={18} aria-hidden="true" /> {titulo}
              </NavLink>
            </li>
          ))}
        </ul>
      </aside>
      <section className="settings__content">
        {!enIndice && (
          <NavLink to="/configuracion" className="settings__back hide-lg">
            <ChevronLeft size={18} aria-hidden="true" /> Configuración
          </NavLink>
        )}
        <Outlet />
      </section>
    </div>
  );
}

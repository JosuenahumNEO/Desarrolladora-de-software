import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SECCIONES } from './secciones';
import usePageTitle from '../../lib/usePageTitle';

/** En escritorio: resumen de secciones. En móvil la lista la pinta SettingsLayout. */
export default function SettingsIndex() {
  usePageTitle('Configuración');
  return (
    <>
      <div className="settings-head">
        <h2 style={{ fontSize: 'var(--text-2xl)' }}>Tu cuenta y preferencias</h2>
        <p className="muted">Elige una sección para ver y cambiar sus opciones.</p>
      </div>
      <div className="panel">
        {SECCIONES.map(({ slug, titulo, desc, icono: Icono }) => (
          <Link key={slug} to={`/configuracion/${slug}`} className="row">
            <span className="row__icon"><Icono size={20} aria-hidden="true" /></span>
            <span className="row__text">
              <span className="row__title" style={{ display: 'block' }}>{titulo}</span>
              <span className="row__desc">{desc}</span>
            </span>
            <ChevronRight size={18} aria-hidden="true" className="muted" />
          </Link>
        ))}
      </div>
    </>
  );
}

import { Check } from 'lucide-react';
import { usePreferences } from '../../context/PreferencesContext';
import usePageTitle from '../../lib/usePageTitle';

const OPCIONES = [
  { valor: 'claro', titulo: 'Claro', preview: 'light' },
  { valor: 'oscuro', titulo: 'Oscuro', preview: 'dark' },
  { valor: 'sistema', titulo: 'Igual que el sistema', preview: 'auto' },
];

export default function Apariencia() {
  usePageTitle('Apariencia');
  const { tema, setPreferencia } = usePreferences();
  return (
    <>
      <div className="settings-head">
        <h1>Apariencia</h1>
        <p className="muted">Elige el estilo visual de la plataforma. Se guarda en este dispositivo.</p>
      </div>
      <div className="panel">
        <div className="panel__body">
          <div className="theme-options" role="radiogroup" aria-label="Tema">
            {OPCIONES.map((o) => (
              <button key={o.valor} type="button" role="radio" aria-checked={tema === o.valor}
                className="theme-option" onClick={() => setPreferencia('tema', o.valor)}>
                <span className={`theme-preview theme-preview--${o.preview}`} aria-hidden="true">
                  <span className="tp-side" />
                  <span className="tp-main"><span className="tp-line" /><span className="tp-line" /><span className="tp-btn" /></span>
                </span>
                <span className="theme-option__label">
                  {o.titulo}
                  <span className="theme-option__check">{tema === o.valor && <Check size={14} aria-hidden="true" />}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

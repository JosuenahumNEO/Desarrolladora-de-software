import { Check, Info } from 'lucide-react';
import { usePreferences } from '../../context/PreferencesContext';
import usePageTitle from '../../lib/usePageTitle';

const IDIOMAS = [
  { codigo: 'es-MX', corto: 'ES', nombre: 'Español (México)', nativo: 'Español' },
  { codigo: 'en-GB', corto: 'EN', nombre: 'Inglés (Reino Unido)', nativo: 'English' },
  { codigo: 'fr-FR', corto: 'FR', nombre: 'Francés', nativo: 'Français' },
  { codigo: 'zh-CN', corto: 'ZH', nombre: 'Chino (simplificado)', nativo: '简体中文' },
  { codigo: 'hi-IN', corto: 'HI', nombre: 'Hindi', nativo: 'हिन्दी' },
  { codigo: 'ru-RU', corto: 'RU', nombre: 'Ruso', nativo: 'Русский' },
];

export default function Idioma() {
  usePageTitle('Idioma');
  const { idioma, setPreferencia } = usePreferences();
  return (
    <>
      <div className="settings-head">
        <h1>Idioma</h1>
        <p className="muted">Elige el idioma de la interfaz.</p>
      </div>
      <div className="alert alert--info">
        <Info size={18} aria-hidden="true" />
        Por ahora la plataforma está solo en español. Guardaremos tu preferencia para cuando haya traducciones.
      </div>
      <div className="panel">
        <div className="panel__body">
          <ul className="lang-list" role="radiogroup" aria-label="Idioma">
            {IDIOMAS.map((l) => (
              <li key={l.codigo}>
                <button type="button" role="radio" aria-checked={idioma === l.codigo} className="lang"
                  onClick={() => setPreferencia('idioma', l.codigo)} lang={l.codigo}>
                  <span className="lang__code" aria-hidden="true">{l.corto}</span>
                  <span className="lang__name">{l.nombre}<span className="lang__native">{l.nativo}</span></span>
                  {idioma === l.codigo && <Check size={18} aria-hidden="true" style={{ color: 'var(--primary-text)' }} />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

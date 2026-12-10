import { RotateCcw } from 'lucide-react';
import Button from '../../components/ui/Button';
import Switch from '../../components/ui/Switch';
import { SelectField } from '../../components/ui/Field';
import { FUENTES, usePreferences } from '../../context/PreferencesContext';
import usePageTitle from '../../lib/usePageTitle';

export default function Accesibilidad() {
  usePageTitle('Accesibilidad');
  const { escalaTexto, contraste, fuente, movimiento, setPreferencia, restablecerAccesibilidad } = usePreferences();

  return (
    <>
      <div className="settings-head">
        <h1>Accesibilidad</h1>
        <p className="muted">Ajusta la lectura a tu comodidad. Los cambios se aplican al momento.</p>
      </div>

      <div className="panel">
        <div className="panel__body">
          <div className="field">
            <label className="field__label" htmlFor="rango-texto">Tamaño de texto</label>
            <div className="range-row">
              <span aria-hidden="true" style={{ fontSize: 'var(--text-sm)' }}>A</span>
              <input id="rango-texto" className="range" type="range" min="87.5" max="150" step="12.5"
                value={escalaTexto} onChange={(e) => setPreferencia('escalaTexto', Number(e.target.value))}
                aria-valuetext={`${escalaTexto}%`} />
              <span aria-hidden="true" style={{ fontSize: 'var(--text-xl)' }}>A</span>
              <output htmlFor="rango-texto">{escalaTexto}%</output>
            </div>
          </div>

          <SelectField label="Fuente" value={fuente} onChange={(e) => setPreferencia('fuente', e.target.value)}>
            {Object.entries(FUENTES).map(([k, f]) => <option key={k} value={k}>{f.nombre}</option>)}
          </SelectField>

          <div className="a11y-preview" aria-hidden="true">
            <h3>Vista previa</h3>
            <p className="muted">Así se verá el texto en la plataforma con tu configuración actual.</p>
          </div>
        </div>
        <div className="row">
          <div className="row__text">
            <p className="row__title" id="lbl-contraste">Contraste alto</p>
            <p className="row__desc">Oscurece textos secundarios y bordes.</p>
          </div>
          <Switch checked={contraste === 'alto'} label="Contraste alto"
            onChange={(v) => setPreferencia('contraste', v ? 'alto' : 'normal')} />
        </div>
        <div className="row">
          <div className="row__text">
            <p className="row__title">Reducir movimiento</p>
            <p className="row__desc">Desactiva animaciones y transiciones.</p>
          </div>
          <Switch checked={movimiento === 'reducido'} label="Reducir movimiento"
            onChange={(v) => setPreferencia('movimiento', v ? 'reducido' : 'auto')} />
        </div>
        <div className="panel__foot">
          <Button icon={RotateCcw} onClick={restablecerAccesibilidad}>Restablecer valores</Button>
        </div>
      </div>
    </>
  );
}

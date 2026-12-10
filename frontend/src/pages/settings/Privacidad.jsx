import { Bell, Camera, ChevronRight, FileText, MessageSquareText, Mic, Phone, ScrollText, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import Switch from '../../components/ui/Switch';
import { usePreferences } from '../../context/PreferencesContext';
import usePageTitle from '../../lib/usePageTitle';

const PERMISOS = [
  { clave: 'camara', titulo: 'Cámara', desc: 'Usar la cámara de tu dispositivo', icono: Camera },
  { clave: 'microfono', titulo: 'Micrófono', desc: 'Grabar y enviar mensajes de audio', icono: Mic },
  { clave: 'notificaciones', titulo: 'Notificaciones', desc: 'Recibir avisos de la aplicación', icono: Bell },
  { clave: 'telefono', titulo: 'Teléfono', desc: 'Acceso a las funciones de llamada', icono: Phone },
  { clave: 'sms', titulo: 'Mensajes (SMS)', desc: 'Enviar y recibir mensajes de texto', icono: MessageSquareText },
];

const LEGAL = [
  { to: '/conocenos', titulo: '¿Quiénes somos?', icono: Users },
  { to: '/legal/privacidad', titulo: 'Política de privacidad', icono: FileText },
  { to: '/legal/terminos', titulo: 'Términos y condiciones', icono: ScrollText },
];

export default function Privacidad() {
  usePageTitle('Privacidad');
  const { permisos, setPreferencia } = usePreferences();
  const set = (clave) => (v) => setPreferencia('permisos', (p) => ({ ...p, [clave]: v }));

  return (
    <>
      <div className="settings-head">
        <h1>Privacidad</h1>
        <p className="muted">Tú decides qué compartir. Todos los permisos están desactivados por defecto.</p>
      </div>
      <section className="panel" aria-labelledby="titulo-permisos">
        <div className="panel__head"><h2 id="titulo-permisos">Permisos</h2></div>
        {PERMISOS.map(({ clave, titulo, desc, icono: Icono }) => (
          <div className="row" key={clave}>
            <span className="row__icon"><Icono size={20} aria-hidden="true" /></span>
            <div className="row__text">
              <p className="row__title">{titulo}</p>
              <p className="row__desc">{desc}</p>
            </div>
            <Switch checked={permisos[clave]} onChange={set(clave)} label={titulo} />
          </div>
        ))}
      </section>
      <section className="panel" aria-labelledby="titulo-legal">
        <div className="panel__head"><h2 id="titulo-legal">Información legal</h2></div>
        {LEGAL.map(({ to, titulo, icono: Icono }) => (
          <Link key={to} to={to} className="row">
            <span className="row__icon"><Icono size={20} aria-hidden="true" /></span>
            <span className="row__text row__title">{titulo}</span>
            <ChevronRight size={18} aria-hidden="true" className="muted" />
          </Link>
        ))}
      </section>
    </>
  );
}

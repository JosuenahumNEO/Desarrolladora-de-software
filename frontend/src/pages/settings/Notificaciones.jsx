import { Bell, Megaphone, MessagesSquare, Inbox } from 'lucide-react';
import Switch from '../../components/ui/Switch';
import { usePreferences } from '../../context/PreferencesContext';
import usePageTitle from '../../lib/usePageTitle';

const TIPOS = [
  { clave: 'mensajes', titulo: 'Mensajes del chat', desc: 'Cuando un desarrollador te responda.', icono: MessagesSquare },
  { clave: 'solicitudes', titulo: 'Estado de solicitudes', desc: 'Cuando cambie el estado de lo que pediste.', icono: Inbox },
  { clave: 'novedades', titulo: 'Novedades', desc: 'Nuevos sistemas y mejoras de la plataforma.', icono: Megaphone },
];

export default function Notificaciones() {
  usePageTitle('Notificaciones');
  const { notificaciones: n, setPreferencia } = usePreferences();
  const set = (clave) => (v) => setPreferencia('notificaciones', (prev) => ({ ...prev, [clave]: v }));

  return (
    <>
      <div className="settings-head">
        <h1>Notificaciones</h1>
        <p className="muted">Activa o desactiva las notificaciones según tus preferencias.</p>
      </div>
      <div className="panel">
        <div className="row">
          <span className="row__icon"><Bell size={20} aria-hidden="true" /></span>
          <div className="row__text">
            <p className="row__title">Permitir notificaciones</p>
            <p className="row__desc">{n.general ? 'Notificaciones activadas' : 'No recibirás ningún aviso'}</p>
          </div>
          <Switch checked={n.general} onChange={set('general')} label="Permitir notificaciones" />
        </div>
        {TIPOS.map(({ clave, titulo, desc, icono: Icono }) => (
          <div className="row" key={clave} style={{ opacity: n.general ? 1 : 0.55 }}>
            <span className="row__icon"><Icono size={20} aria-hidden="true" /></span>
            <div className="row__text">
              <p className="row__title">{titulo}</p>
              <p className="row__desc">{desc}</p>
            </div>
            <Switch checked={n.general && n[clave]} onChange={set(clave)} label={titulo} disabled={!n.general} />
          </div>
        ))}
      </div>
    </>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useParams } from 'react-router-dom';
import { ArrowLeft, Clock3, MessageSquarePlus, MessagesSquare, Search, SendHorizontal } from 'lucide-react';
import Avatar from '../../components/ui/Avatar';
import Button from '../../components/ui/Button';
import { CONVERSACIONES } from '../../data/chat';
import usePageTitle from '../../lib/usePageTitle';

const ahora = () => new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });

export default function Chat() {
  const { id } = useParams();
  usePageTitle('Chat');
  const [conversaciones, setConversaciones] = useState(CONVERSACIONES);
  const [filtro, setFiltro] = useState('');
  const [texto, setTexto] = useState('');
  const finRef = useRef(null);

  const nueva = id === 'nuevo';
  const actual = nueva
    ? { id: 'nuevo', nombre: 'Desarrollador', rol: 'Responde en máximo 24 h', mensajes: [] }
    : conversaciones.find((c) => c.id === id);

  useEffect(() => { finRef.current?.scrollIntoView({ block: 'end' }); }, [actual?.mensajes.length, id]);

  const visibles = conversaciones.filter((c) => c.nombre.toLowerCase().includes(filtro.toLowerCase()));

  const enviar = (e) => {
    e.preventDefault();
    const t = texto.trim();
    if (!t || !actual) return;
    // TODO(backend): enviar el mensaje al servidor.
    const msg = { id: crypto.randomUUID(), de: 'yo', texto: t, hora: ahora() };
    if (nueva) {
      setConversaciones((cs) => [{ id: 'nuevo', nombre: 'Desarrollador', rol: 'Responde en máximo 24 h', hora: msg.hora, noLeidos: 0, mensajes: [msg] }, ...cs.filter((c) => c.id !== 'nuevo')]);
    } else {
      setConversaciones((cs) => cs.map((c) => (c.id === actual.id ? { ...c, hora: msg.hora, mensajes: [...c.mensajes, msg] } : c)));
    }
    setTexto('');
  };

  const mensajes = nueva ? conversaciones.find((c) => c.id === 'nuevo')?.mensajes ?? [] : actual?.mensajes ?? [];

  return (
    <div className={`chat${id ? ' chat--thread' : ''}`}>
      <aside className="chat__list" aria-label="Conversaciones">
        <div className="chat__list-head">
          <h1>Chat</h1>
          <div className="search" style={{ maxWidth: 'none' }}>
            <Search size={18} aria-hidden="true" />
            <label htmlFor="buscar-chat" className="sr-only">Buscar conversación</label>
            <input id="buscar-chat" className="input" type="search" placeholder="Buscar conversación…"
              value={filtro} onChange={(e) => setFiltro(e.target.value)} />
          </div>
        </div>
        <ul className="chat__items">
          {visibles.map((c) => {
            const ultimo = c.mensajes.at(-1);
            return (
              <li key={c.id}>
                <NavLink to={`/chat/${c.id}`} className="chat__item">
                  <Avatar name={c.nombre} />
                  <span className="chat__item-body">
                    <span className="chat__item-top">
                      <span className="chat__item-name">{c.nombre} <span className="muted" style={{ fontWeight: 400 }}>· {c.rol}</span></span>
                      <span className="chat__item-time">{c.hora}</span>
                    </span>
                    <span className="chat__item-preview" style={{ display: 'block' }}>
                      {ultimo?.de === 'yo' && 'Tú: '}{ultimo?.texto}
                    </span>
                  </span>
                  {c.noLeidos > 0 && <span className="chat__unread" aria-label={`${c.noLeidos} sin leer`}>{c.noLeidos}</span>}
                </NavLink>
              </li>
            );
          })}
        </ul>
        <div className="chat__list-foot">
          <Button variant="primary" block icon={MessageSquarePlus} to="/chat/nuevo">Contactar desarrolladores</Button>
        </div>
      </aside>

      <section className="chat__thread" aria-label={actual ? `Conversación con ${actual.nombre}` : 'Conversación'}>
        {actual ? (
          <>
            <header className="chat__thread-head">
              <Link to="/chat" className="btn btn--ghost btn--icon hide-lg" aria-label="Volver a conversaciones">
                <ArrowLeft size={20} aria-hidden="true" />
              </Link>
              <Avatar name={actual.nombre} />
              <div>
                <h2>{actual.nombre}</h2>
                <p className="muted" style={{ fontSize: 'var(--text-sm)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Clock3 size={14} aria-hidden="true" /> {nueva ? actual.rol : `${actual.rol} · responde en máximo 24 h`}
                </p>
              </div>
            </header>
            <div className="chat__messages" role="log" aria-live="polite">
              <p className="chat__notice">Esta conversación se guarda en tu apartado de Chat y no desaparecerá.</p>
              {mensajes.length === 0 && (
                <p className="chat__notice">Escribe tu primer mensaje para empezar la conversación.</p>
              )}
              {mensajes.map((m) => (
                <div key={m.id} className={`msg${m.de === 'yo' ? ' msg--yo' : ''}`}>
                  <p className="msg__bubble">{m.texto}</p>
                  <span className="msg__time">{m.hora}</span>
                </div>
              ))}
              <div ref={finRef} />
            </div>
            <form className="chat__composer" onSubmit={enviar}>
              <label htmlFor="input-mensaje" className="sr-only">Mensaje</label>
              <input id="input-mensaje" className="input" placeholder="Escribe un mensaje…" autoComplete="off"
                value={texto} onChange={(e) => setTexto(e.target.value)} />
              <Button type="submit" variant="primary" icon={SendHorizontal} disabled={!texto.trim()} aria-label="Enviar mensaje">
                <span className="hide-sm">Enviar</span>
              </Button>
            </form>
          </>
        ) : (
          <div className="empty" style={{ margin: 'auto' }}>
            <span className="empty__icon"><MessagesSquare size={26} aria-hidden="true" /></span>
            <p style={{ fontWeight: 600, color: 'var(--text)' }}>Selecciona una conversación</p>
            <p>O inicia una nueva con el equipo de desarrollo.</p>
          </div>
        )}
      </section>
    </div>
  );
}

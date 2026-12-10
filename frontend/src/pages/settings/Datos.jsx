import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Download, Trash2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import { PasswordField } from '../../components/ui/Field';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { pendiente } from '../../lib/api';
import usePageTitle from '../../lib/usePageTitle';

export default function Datos() {
  usePageTitle('Datos');
  const { usuario } = useAuth();
  const toast = useToast();
  const [descarga, setDescarga] = useState('inicial'); // inicial | preparando | lista
  const [modal, setModal] = useState(false);
  const [paso, setPaso] = useState(1);
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const [eliminacion, setEliminacion] = useState(false);

  const solicitarDescarga = async () => {
    setDescarga('preparando');
    await pendiente.solicitarDescargaDatos();
    setDescarga('lista');
  };

  const cerrar = () => { setModal(false); setPaso(1); setPass(''); setError(''); };

  const continuar = async (e) => {
    e.preventDefault();
    if (paso === 1) {
      if (!pass) return setError('Escribe tu contraseña para continuar.');
      setPaso(2);
      return;
    }
    setCargando(true);
    await pendiente.solicitarEliminacion(pass);
    setCargando(false);
    setEliminacion(true);
    cerrar();
  };

  return (
    <>
      <div className="settings-head">
        <h1>Datos</h1>
        <p className="muted">Consulta o elimina la información que guardamos sobre ti.</p>
      </div>

      <section className="panel" aria-labelledby="titulo-descarga">
        <div className="panel__head"><h2 id="titulo-descarga">Descargar tus datos</h2></div>
        <div className="panel__body">
          <p className="muted">Te enviaremos por correo un archivo con tus datos personales, conversaciones y solicitudes. El proceso tarda de 3 a 10 minutos.</p>
          {descarga === 'preparando' && (
            <div className="stack" style={{ gap: 'var(--space-2)' }} role="status">
              <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Estamos preparando tus datos…</p>
              <div className="progress"><div className="progress__bar" /></div>
            </div>
          )}
          {descarga === 'lista' && (
            <div className="alert alert--success" role="status"><CheckCircle2 size={18} aria-hidden="true" />¡Listo! Enviamos el archivo a {usuario?.correo}.</div>
          )}
        </div>
        <div className="panel__foot">
          <Button icon={Download} onClick={solicitarDescarga} disabled={descarga !== 'inicial'}>
            Solicitar descarga
          </Button>
        </div>
      </section>

      <section className="panel danger-zone" aria-labelledby="titulo-eliminar">
        <div className="panel__head"><h2 id="titulo-eliminar">Eliminar cuenta</h2></div>
        <div className="panel__body">
          {eliminacion ? (
            <div className="alert alert--warning" role="status">
              <AlertTriangle size={18} aria-hidden="true" />
              Tu cuenta se eliminará en 15 días. Antes de esa fecha puedes cancelar la solicitud y conservar tus datos.
            </div>
          ) : (
            <p className="muted">Tu cuenta se eliminará 15 días después de la solicitud. Durante ese tiempo podrás cancelarla y conservar tus datos.</p>
          )}
        </div>
        <div className="panel__foot">
          {eliminacion ? (
            <Button onClick={() => { setEliminacion(false); toast('Solicitud de eliminación cancelada'); }}>Cancelar solicitud</Button>
          ) : (
            <Button variant="danger" icon={Trash2} onClick={() => setModal(true)}>Solicitar eliminación</Button>
          )}
        </div>
      </section>

      <Modal open={modal} onClose={cerrar}
        title={paso === 1 ? 'Confirma tu identidad' : '¿Eliminar tu cuenta?'}
        description={paso === 1 ? 'Escribe tu contraseña para solicitar la eliminación de tu cuenta.' : undefined}
        footer={<>
          <Button onClick={cerrar}>Cancelar</Button>
          <Button variant={paso === 2 ? 'danger' : 'primary'} type="submit" form="form-eliminar" loading={cargando}>
            {paso === 1 ? 'Continuar' : 'Eliminar cuenta'}
          </Button>
        </>}>
        <form id="form-eliminar" onSubmit={continuar} noValidate className="stack">
          {paso === 1 ? (
            <PasswordField id="pass-eliminar" label="Contraseña actual" autoComplete="current-password"
              value={pass} onChange={(e) => { setPass(e.target.value); setError(''); }} error={error} />
          ) : (
            <div className="alert alert--error">
              <AlertTriangle size={18} aria-hidden="true" />
              Pasados los 15 días la eliminación es irreversible: perderás tus datos y no se podrán recuperar.
            </div>
          )}
        </form>
      </Modal>
    </>
  );
}

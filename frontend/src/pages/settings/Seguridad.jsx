import { useState } from 'react';
import { CheckCircle2, KeyRound, Lock, Mail, Phone, ShieldCheck } from 'lucide-react';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Switch from '../../components/ui/Switch';
import { PasswordField, SelectField, TextField } from '../../components/ui/Field';
import PasswordRequirements, { isStrongPassword } from '../../components/ui/PasswordRequirements';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { pendiente } from '../../lib/api';
import usePageTitle from '../../lib/usePageTitle';

const LADAS = [
  { v: '+52', t: 'México +52' }, { v: '+1', t: 'EE. UU. +1' }, { v: '+57', t: 'Colombia +57' },
  { v: '+54', t: 'Argentina +54' }, { v: '+34', t: 'España +34' },
];

function CambiarContrasena({ open, onClose }) {
  const toast = useToast();
  const [v, setV] = useState({ actual: '', nueva: '', confirmar: '' });
  const [e, setE] = useState({});
  const [cargando, setCargando] = useState(false);
  const set = (k) => (ev) => { setV((s) => ({ ...s, [k]: ev.target.value })); setE((s) => ({ ...s, [k]: undefined })); };
  const cerrar = () => { setV({ actual: '', nueva: '', confirmar: '' }); setE({}); onClose(); };

  const enviar = async (ev) => {
    ev.preventDefault();
    const er = {};
    if (!v.actual) er.actual = 'Escribe tu contraseña actual.';
    if (!isStrongPassword(v.nueva)) er.nueva = 'La nueva contraseña no cumple todos los requisitos.';
    else if (v.nueva === v.actual) er.nueva = 'La nueva contraseña debe ser distinta de la actual.';
    if (v.confirmar !== v.nueva) er.confirmar = 'Las contraseñas no coinciden.';
    setE(er);
    if (Object.keys(er).length) return;
    setCargando(true);
    await pendiente.cambiarContrasena(v.actual, v.nueva);
    setCargando(false);
    cerrar();
    toast('Contraseña actualizada');
  };

  return (
    <Modal open={open} onClose={cerrar} title="Cambiar contraseña"
      footer={<><Button onClick={cerrar}>Cancelar</Button><Button variant="primary" type="submit" form="form-pass" loading={cargando}>Confirmar cambio</Button></>}>
      <form id="form-pass" className="stack" onSubmit={enviar} noValidate>
        <PasswordField id="pass-actual" label="Contraseña actual" autoComplete="current-password" value={v.actual} onChange={set('actual')} error={e.actual} />
        <PasswordField id="pass-nueva" label="Nueva contraseña" autoComplete="new-password" value={v.nueva} onChange={set('nueva')} error={e.nueva} />
        <PasswordRequirements value={v.nueva} />
        <PasswordField id="pass-confirmar" label="Confirmar nueva contraseña" autoComplete="new-password" value={v.confirmar} onChange={set('confirmar')} error={e.confirmar} />
      </form>
    </Modal>
  );
}

function Activar2fa({ open, onClose, onActivado, correo }) {
  const [paso, setPaso] = useState(1);
  const [pass, setPass] = useState('');
  const [codigo, setCodigo] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const cerrar = () => { setPaso(1); setPass(''); setCodigo(''); setError(''); onClose(); };

  const continuar = async (ev) => {
    ev.preventDefault();
    setError('');
    if (paso === 1) {
      if (!pass) return setError('Escribe tu contraseña actual.');
      setCargando(true);
      await pendiente.enviarCodigo2fa(pass);
      setCargando(false);
      setPaso(2);
    } else if (paso === 2) {
      setCargando(true);
      const ok = await pendiente.verificarCodigo2fa(codigo.replace(/\D/g, ''));
      setCargando(false);
      if (!ok) return setError('El código debe tener 6 dígitos. Revísalo e intenta de nuevo.');
      setPaso(3);
      onActivado();
    } else {
      cerrar();
    }
  };

  const textoBoton = paso === 3 ? 'Listo' : paso === 2 ? 'Verificar' : 'Enviar código';

  return (
    <Modal open={open} onClose={cerrar} title="Verificación en dos pasos"
      description={paso === 1 ? 'Confirma tu identidad con tu contraseña actual. Te enviaremos un código por correo.' : undefined}
      footer={<>{paso < 3 && <Button onClick={cerrar}>Cancelar</Button>}<Button variant="primary" type="submit" form="form-2fa" loading={cargando}>{textoBoton}</Button></>}>
      <form id="form-2fa" className="stack" onSubmit={continuar} noValidate>
        {paso === 1 && (
          <PasswordField id="pass-2fa" label="Contraseña actual" autoComplete="current-password"
            value={pass} onChange={(e) => { setPass(e.target.value); setError(''); }} error={error} />
        )}
        {paso === 2 && (
          <>
            <div className="alert alert--info"><Mail size={18} aria-hidden="true" />Enviamos un código de 6 dígitos a {correo}.</div>
            <TextField id="codigo-2fa" label="Código de verificación" className="input code-input" inputMode="numeric"
              autoComplete="one-time-code" maxLength={7} placeholder="000000" value={codigo}
              onChange={(e) => { setCodigo(e.target.value); setError(''); }} error={error} />
            <p className="field__hint">¿No lo recibiste? <button type="button" className="btn btn--ghost btn--sm" onClick={() => pendiente.enviarCodigo2fa()}>Reenviar código</button></p>
          </>
        )}
        {paso === 3 && (
          <div className="alert alert--success"><CheckCircle2 size={18} aria-hidden="true" />Verificado. La autenticación en dos pasos está activada.</div>
        )}
      </form>
    </Modal>
  );
}

function EditarTelefono({ open, onClose, onGuardar }) {
  const [lada, setLada] = useState('+52');
  const [numero, setNumero] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const guardar = async (ev) => {
    ev.preventDefault();
    const digitos = numero.replace(/\D/g, '');
    if (digitos.length !== 10) return setError('Escribe un número de 10 dígitos.');
    setCargando(true);
    const tel = `${lada} ${digitos.slice(0, 3)} ${digitos.slice(3, 6)} ${digitos.slice(6)}`;
    await pendiente.guardarTelefono(tel);
    setCargando(false);
    onGuardar(tel);
    setNumero('');
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Número de teléfono"
      footer={<><Button onClick={onClose}>Cancelar</Button><Button variant="primary" type="submit" form="form-tel" loading={cargando}>Guardar</Button></>}>
      <form id="form-tel" onSubmit={guardar} noValidate className="phone-row">
        <SelectField id="tel-lada" label="Lada" value={lada} onChange={(e) => setLada(e.target.value)}>
          {LADAS.map((l) => <option key={l.v} value={l.v}>{l.t}</option>)}
        </SelectField>
        <TextField id="tel-numero" label="Número" type="tel" inputMode="tel" autoComplete="tel-national"
          placeholder="314 000 0000" value={numero} onChange={(e) => { setNumero(e.target.value); setError(''); }} error={error} />
      </form>
    </Modal>
  );
}

export default function Seguridad() {
  usePageTitle('Seguridad');
  const { usuario } = useAuth();
  const toast = useToast();
  const [modal, setModal] = useState(null);
  const [dosPasos, setDosPasos] = useState(false);
  const [telefono, setTelefono] = useState(usuario?.telefono ?? '');

  return (
    <>
      <div className="settings-head">
        <h1>Seguridad</h1>
        <p className="muted">Administra tu contraseña, tus datos de contacto y la verificación en dos pasos.</p>
      </div>

      <section className="panel" aria-labelledby="titulo-acceso">
        <div className="panel__head"><h2 id="titulo-acceso">Acceso a tu cuenta</h2></div>
        <div className="row">
          <span className="row__icon"><KeyRound size={20} aria-hidden="true" /></span>
          <div className="row__text">
            <p className="row__title">Contraseña</p>
            <p className="row__desc">Usa una contraseña que no utilices en otros sitios.</p>
          </div>
          <Button size="sm" onClick={() => setModal('pass')}>Cambiar</Button>
        </div>
        <div className="row">
          <span className="row__icon"><Mail size={20} aria-hidden="true" /></span>
          <div className="row__text">
            <p className="row__title">Correo</p>
            <p className="row__desc" style={{ wordBreak: 'break-all' }}>{usuario?.correo}</p>
          </div>
        </div>
        <div className="row">
          <span className="row__icon"><Phone size={20} aria-hidden="true" /></span>
          <div className="row__text">
            <p className="row__title">Número de teléfono</p>
            <p className="row__desc">{telefono || 'Sin número registrado'}</p>
          </div>
          <Button size="sm" onClick={() => setModal('tel')}>{telefono ? 'Editar' : 'Añadir'}</Button>
        </div>
      </section>

      <section className="panel" aria-labelledby="titulo-2fa">
        <div className="panel__head">
          <h2 id="titulo-2fa">Autenticación en dos pasos</h2>
          <span className={`badge ${dosPasos ? 'badge--success' : ''}`}>{dosPasos ? 'Activada' : 'Desactivada'}</span>
        </div>
        <div className="row">
          <span className="row__icon"><ShieldCheck size={20} aria-hidden="true" /></span>
          <div className="row__text">
            <p className="row__title">Código por correo al iniciar sesión</p>
            <p className="row__desc">Además de tu contraseña, te pediremos un código que enviaremos a tu correo.</p>
          </div>
          <Switch checked={dosPasos} label="Autenticación en dos pasos"
            onChange={(v) => { if (v) setModal('2fa'); else { setDosPasos(false); toast('Verificación en dos pasos desactivada'); } }} />
        </div>
      </section>

      <div className="alert alert--info"><Lock size={18} aria-hidden="true" />Tu información está protegida y nunca compartimos tu contraseña.</div>

      <CambiarContrasena open={modal === 'pass'} onClose={() => setModal(null)} />
      <Activar2fa open={modal === '2fa'} onClose={() => setModal(null)} onActivado={() => setDosPasos(true)} correo={usuario?.correo} />
      <EditarTelefono open={modal === 'tel'} onClose={() => setModal(null)} onGuardar={(t) => { setTelefono(t); toast('Teléfono guardado'); }} />
    </>
  );
}

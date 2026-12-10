import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, Lock, Mail, UserRound } from 'lucide-react';
import Button from '../../components/ui/Button';
import { PasswordField, TextField } from '../../components/ui/Field';
import PasswordRequirements, { isStrongPassword } from '../../components/ui/PasswordRequirements';
import { useAuth, rutaInicio } from '../../context/AuthContext';
import usePageTitle from '../../lib/usePageTitle';

const VACIO = { nombre: '', correo: '', contrasena: '', confirmar: '', terminos: false };

export default function Registro() {
  usePageTitle('Crear cuenta');
  const { registro } = useAuth();
  const navigate = useNavigate();
  const [v, setV] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const [cargando, setCargando] = useState(false);

  const set = (k) => (e) => {
    const valor = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setV((s) => ({ ...s, [k]: valor }));
    if (errores[k]) setErrores((er) => ({ ...er, [k]: undefined }));
  };

  const validar = () => {
    const e = {};
    if (!v.nombre.trim()) e.nombre = 'Escribe tu nombre o el de tu empresa.';
    if (!/^\S+@\S+\.\S+$/.test(v.correo.trim())) e.correo = 'Escribe un correo válido.';
    if (!isStrongPassword(v.contrasena)) e.contrasena = 'La contraseña no cumple todos los requisitos.';
    if (!v.confirmar) e.confirmar = 'Repite tu contraseña.';
    else if (v.confirmar !== v.contrasena) e.confirmar = 'Las contraseñas no coinciden.';
    if (!v.terminos) e.terminos = 'Debes aceptar los términos para continuar.';
    return e;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const e = validar();
    setErrores(e);
    setErrorGeneral('');
    const primero = Object.keys(e)[0];
    if (primero) {
      document.getElementById(`reg-${primero}`)?.focus();
      return;
    }
    setCargando(true);
    try {
      const u = await registro({ ...v, nombre: v.nombre.trim(), correo: v.correo.trim() });
      navigate(rutaInicio(u.rol), { replace: true });
    } catch (err) {
      if (err.fields) setErrores(err.fields);
      setErrorGeneral(err.message);
      setCargando(false);
    }
  };

  return (
    <>
      <div className="auth__heading">
        <p className="eyebrow">Nueva cuenta</p>
        <h1>Crea tu cuenta</h1>
        <p className="muted">Ingresa tus datos para explorar y gestionar nuestros sistemas.</p>
      </div>

      <form className="stack" style={{ gap: 'var(--space-5)' }} onSubmit={onSubmit} noValidate>
        {errorGeneral && (
          <div className="alert alert--error" role="alert">
            <AlertCircle size={18} aria-hidden="true" /> {errorGeneral}
          </div>
        )}
        <TextField id="reg-nombre" label="Nombre (persona o empresa)" icon={UserRound} required
          placeholder="Ej. Innova Tech / María Gómez" autoComplete="name"
          value={v.nombre} onChange={set('nombre')} error={errores.nombre} />
        <TextField id="reg-correo" label="Correo electrónico" type="email" icon={Mail} required
          placeholder="ejemplo@empresa.com" autoComplete="email" inputMode="email"
          value={v.correo} onChange={set('correo')} error={errores.correo} />
        <div className="stack" style={{ gap: 'var(--space-3)' }}>
          <PasswordField id="reg-contrasena" label="Contraseña" icon={Lock} required
            placeholder="Crea una contraseña segura" autoComplete="new-password"
            value={v.contrasena} onChange={set('contrasena')} error={errores.contrasena} />
          <PasswordRequirements value={v.contrasena} />
        </div>
        <PasswordField id="reg-confirmar" label="Repetir contraseña" icon={Lock} required
          placeholder="Repite tu contraseña" autoComplete="new-password"
          value={v.confirmar} onChange={set('confirmar')} error={errores.confirmar} />

        <div className="field">
          <label className="checkbox" htmlFor="reg-terminos">
            <input id="reg-terminos" type="checkbox" checked={v.terminos} onChange={set('terminos')}
              aria-invalid={errores.terminos ? true : undefined}
              aria-describedby={errores.terminos ? 'reg-terminos-error' : undefined} />
            <span>
              Acepto los <Link to="/legal/terminos" target="_blank">Términos y Condiciones</Link> y la{' '}
              <Link to="/legal/privacidad" target="_blank">Política de Privacidad</Link>.
            </span>
          </label>
          {errores.terminos && (
            <p className="field__error" id="reg-terminos-error" role="alert">
              <AlertCircle size={16} aria-hidden="true" /> {errores.terminos}
            </p>
          )}
        </div>

        <Button type="submit" variant="primary" size="lg" block loading={cargando}>
          {cargando ? 'Creando cuenta…' : 'Crear cuenta'}
        </Button>
      </form>

      <p className="auth__alt">¿Ya tienes una cuenta? <Link to="/login">Inicia sesión</Link></p>
    </>
  );
}

import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Lock, Mail } from 'lucide-react';
import Button from '../../components/ui/Button';
import { PasswordField, TextField } from '../../components/ui/Field';
import { useAuth, rutaInicio } from '../../context/AuthContext';
import usePageTitle from '../../lib/usePageTitle';

export default function Login() {
  usePageTitle('Iniciar sesión');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const [cargando, setCargando] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!correo.trim()) er.correo = 'Escribe tu correo electrónico.';
    else if (!/^\S+@\S+\.\S+$/.test(correo.trim())) er.correo = 'Escribe un correo válido.';
    if (!contrasena) er.contrasena = 'Escribe tu contraseña.';
    setErrores(er);
    setErrorGeneral('');
    if (Object.keys(er).length) {
      document.getElementById(er.correo ? 'login-correo' : 'login-contrasena')?.focus();
      return;
    }
    setCargando(true);
    try {
      const u = await login(correo.trim(), contrasena);
      const destino = location.state?.desde;
      navigate(destino && destino !== '/login' ? destino : rutaInicio(u.rol), { replace: true });
    } catch (err) {
      setErrorGeneral(err.message);
      setCargando(false);
    }
  };

  return (
    <>
      <div className="auth__heading">
        <h1>Iniciar sesión</h1>
        <p className="muted">Ingresa con tu correo y tu contraseña.</p>
      </div>

      <form className="stack" style={{ gap: 'var(--space-5)' }} onSubmit={onSubmit} noValidate>
        {errorGeneral && (
          <div className="alert alert--error" role="alert">
            <AlertCircle size={18} aria-hidden="true" /> {errorGeneral}
          </div>
        )}
        <TextField id="login-correo" label="Correo electrónico" type="email" icon={Mail}
          placeholder="correo@ejemplo.com" autoComplete="email" inputMode="email"
          value={correo} onChange={(e) => setCorreo(e.target.value)} error={errores.correo} />
        <PasswordField id="login-contrasena" label="Contraseña" icon={Lock} placeholder="Tu contraseña"
          autoComplete="current-password" value={contrasena}
          onChange={(e) => setContrasena(e.target.value)} error={errores.contrasena} />
        <Button type="submit" variant="primary" size="lg" block loading={cargando}>
          {cargando ? 'Ingresando…' : 'Ingresar'}
        </Button>
      </form>

      <p className="auth__alt">¿No tienes una cuenta? <Link to="/registro">Crea una cuenta</Link></p>
    </>
  );
}

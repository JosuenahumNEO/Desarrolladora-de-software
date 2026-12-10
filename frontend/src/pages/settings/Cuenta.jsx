import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, ChevronRight, Lock, Mail, Trash2, UserRound } from 'lucide-react';
import Avatar from '../../components/ui/Avatar';
import Button from '../../components/ui/Button';
import { TextField } from '../../components/ui/Field';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { pendiente } from '../../lib/api';
import usePageTitle from '../../lib/usePageTitle';

const MAX_MB = 2;

export default function Cuenta() {
  usePageTitle('Cuenta');
  const { usuario, actualizarLocal } = useAuth();
  const toast = useToast();
  const fileRef = useRef(null);
  const [nombre, setNombre] = useState(usuario?.nombre ?? '');
  const [foto, setFoto] = useState(usuario?.foto ?? null);
  const [error, setError] = useState({});
  const [guardando, setGuardando] = useState(false);

  const cambios = nombre.trim() !== (usuario?.nombre ?? '') || foto !== (usuario?.foto ?? null);

  const elegirFoto = (e) => {
    const archivo = e.target.files?.[0];
    e.target.value = '';
    if (!archivo) return;
    if (!archivo.type.startsWith('image/')) return setError({ foto: 'Elige un archivo de imagen (JPG, PNG o WebP).' });
    if (archivo.size > MAX_MB * 1024 * 1024) return setError({ foto: `La imagen debe pesar menos de ${MAX_MB} MB.` });
    const lector = new FileReader();
    lector.onload = () => { setFoto(lector.result); setError({}); };
    lector.readAsDataURL(archivo);
  };

  const descartar = () => { setNombre(usuario?.nombre ?? ''); setFoto(usuario?.foto ?? null); setError({}); };

  const guardar = async (e) => {
    e.preventDefault();
    if (!nombre.trim()) return setError({ nombre: 'El nombre no puede quedar vacío.' });
    setGuardando(true);
    await pendiente.actualizarPerfil({ nombre: nombre.trim(), foto });
    actualizarLocal({ nombre: nombre.trim(), foto });
    setGuardando(false);
    toast('Cambios guardados');
  };

  return (
    <>
      <div className="settings-head">
        <h1>Cuenta</h1>
        <p className="muted">Así te verán los desarrolladores cuando converses con ellos.</p>
      </div>

      <form className="panel" onSubmit={guardar} noValidate>
        <div className="panel__head"><h2>Perfil</h2></div>
        <div className="panel__body">
          <div className="profile-photo">
            <Avatar name={nombre || usuario?.nombre} src={foto} size="lg" />
            <div className="stack" style={{ gap: 'var(--space-2)' }}>
              <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                <Button icon={Camera} onClick={() => fileRef.current?.click()}>Cambiar foto</Button>
                {foto && <Button variant="ghost" icon={Trash2} onClick={() => setFoto(null)}>Quitar</Button>}
              </div>
              <p className="field__hint">JPG, PNG o WebP de hasta {MAX_MB} MB.</p>
              {error.foto && <p className="field__error" role="alert">{error.foto}</p>}
              <input ref={fileRef} type="file" accept="image/*" hidden onChange={elegirFoto} aria-label="Elegir foto de perfil" />
            </div>
          </div>
          <TextField id="cuenta-nombre" label="Nombre" icon={UserRound} autoComplete="name"
            value={nombre} onChange={(e) => { setNombre(e.target.value); setError({}); }} error={error.nombre} />
          <TextField id="cuenta-correo" label="Correo electrónico" icon={Mail} value={usuario?.correo ?? ''}
            readOnly hint="Para cambiar tu correo, escríbenos a soporte." />
        </div>
        <div className="panel__foot">
          <Button onClick={descartar} disabled={!cambios || guardando}>Descartar</Button>
          <Button type="submit" variant="primary" disabled={!cambios} loading={guardando}>Guardar cambios</Button>
        </div>
      </form>

      <div className="panel">
        <Link to="/configuracion/seguridad" className="row">
          <span className="row__icon"><Lock size={20} aria-hidden="true" /></span>
          <span className="row__text">
            <span className="row__title" style={{ display: 'block' }}>Contraseña y seguridad</span>
            <span className="row__desc">Cambia tu contraseña o activa la verificación en dos pasos.</span>
          </span>
          <ChevronRight size={18} aria-hidden="true" className="muted" />
        </Link>
      </div>
    </>
  );
}

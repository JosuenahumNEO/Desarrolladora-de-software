import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Settings, UserRound } from 'lucide-react';
import Avatar from './ui/Avatar';
import { useAuth } from '../context/AuthContext';

export const ETIQUETA_ROL = { superadmin: 'Super admin', admin: 'Administrador', usuario: 'Cliente' };

export default function UserMenu() {
  const { usuario, logout } = useAuth();
  const [abierto, setAbierto] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!abierto) return;
    const cerrarFuera = (e) => { if (!ref.current?.contains(e.target)) setAbierto(false); };
    const cerrarEsc = (e) => { if (e.key === 'Escape') setAbierto(false); };
    document.addEventListener('pointerdown', cerrarFuera);
    document.addEventListener('keydown', cerrarEsc);
    return () => {
      document.removeEventListener('pointerdown', cerrarFuera);
      document.removeEventListener('keydown', cerrarEsc);
    };
  }, [abierto]);

  const salir = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="user-menu" ref={ref}>
      <button
        type="button"
        className="user-menu__trigger"
        aria-haspopup="menu"
        aria-expanded={abierto}
        onClick={() => setAbierto((v) => !v)}
      >
        <Avatar name={usuario?.nombre} src={usuario?.foto} size="sm" />
        <span className="sr-only">Menú de {usuario?.nombre}</span>
      </button>
      {abierto && (
        <div className="menu" role="menu">
          <div className="menu__header">
            <p style={{ fontWeight: 600 }}>{usuario?.nombre}</p>
            <p className="muted" style={{ fontSize: 'var(--text-sm)', wordBreak: 'break-all' }}>{usuario?.correo}</p>
          </div>
          <Link role="menuitem" className="menu__item" to="/configuracion/cuenta" onClick={() => setAbierto(false)}>
            <UserRound size={18} aria-hidden="true" /> Editar perfil
          </Link>
          <Link role="menuitem" className="menu__item" to="/configuracion" onClick={() => setAbierto(false)}>
            <Settings size={18} aria-hidden="true" /> Configuración
          </Link>
          <button role="menuitem" type="button" className="menu__item menu__item--danger" onClick={salir}>
            <LogOut size={18} aria-hidden="true" /> Cerrar sesión
          </button>
        </div>
      )}
    </div>
  );
}

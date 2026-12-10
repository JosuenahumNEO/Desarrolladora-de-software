import { Accessibility, Bell, Database, Languages, Lock, Palette, ShieldCheck, UserRound } from 'lucide-react';

export const SECCIONES = [
  { slug: 'cuenta', titulo: 'Cuenta', desc: 'Nombre, correo y foto de perfil', icono: UserRound },
  { slug: 'seguridad', titulo: 'Seguridad', desc: 'Contraseña, teléfono y verificación en dos pasos', icono: Lock },
  { slug: 'apariencia', titulo: 'Apariencia', desc: 'Modo claro, oscuro o del sistema', icono: Palette },
  { slug: 'accesibilidad', titulo: 'Accesibilidad', desc: 'Tamaño de texto, contraste, fuente y movimiento', icono: Accessibility },
  { slug: 'idioma', titulo: 'Idioma', desc: 'Idioma de la interfaz', icono: Languages },
  { slug: 'notificaciones', titulo: 'Notificaciones', desc: 'Qué avisos quieres recibir', icono: Bell },
  { slug: 'privacidad', titulo: 'Privacidad', desc: 'Permisos e información legal', icono: ShieldCheck },
  { slug: 'datos', titulo: 'Datos', desc: 'Descarga tus datos o elimina tu cuenta', icono: Database },
];

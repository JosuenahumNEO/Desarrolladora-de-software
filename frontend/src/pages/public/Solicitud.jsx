import { useState } from 'react';
import { ArrowLeft, Clock3, Mail, Send, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import { SelectField, TextArea, TextField } from '../../components/ui/Field';
import { pendiente } from '../../lib/api';
import { SISTEMAS } from '../../data/sistemas';
import usePageTitle from '../../lib/usePageTitle';

const VACIO = { nombre: '', contacto: '', sistema: '', descripcion: '', fecha: '' };

function validar(v) {
  const e = {};
  if (!v.nombre.trim()) e.nombre = 'Escribe tu nombre o el de tu empresa.';
  const c = v.contacto.trim();
  if (!c) e.contacto = 'Necesitamos un teléfono o correo para responderte.';
  else if (!/^\S+@\S+\.\S+$/.test(c) && c.replace(/\D/g, '').length < 10) e.contacto = 'Escribe un correo válido o un teléfono de 10 dígitos.';
  if (v.descripcion.trim().length < 20) e.descripcion = 'Cuéntanos un poco más (mínimo 20 caracteres).';
  return e;
}

export default function Solicitud() {
  usePageTitle('Solicitud de contacto');
  const [valores, setValores] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const set = (k) => (e) => {
    setValores((v) => ({ ...v, [k]: e.target.value }));
    if (errores[k]) setErrores((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const e = validar(valores);
    setErrores(e);
    if (Object.keys(e).length) {
      document.getElementById(`sol-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setEnviando(true);
    await pendiente.enviarSolicitud(valores);
    setEnviando(false);
    setEnviado(true);
    setValores(VACIO);
  };

  const hoy = new Date().toISOString().slice(0, 10);

  return (
    <div className="container contact">
      <div className="contact__intro">
        <Link to="/" className="back-link"><ArrowLeft size={18} aria-hidden="true" /> Volver al inicio</Link>
        <p className="eyebrow">Contacto</p>
        <h1 id="titulo-solicitud">Solicitud de contacto</h1>
        <p className="contact__lead">
          Cuéntanos qué necesitas. Un desarrollador revisará tu solicitud y te responderá en menos de 24 horas.
        </p>
        <ul className="contact__points">
          <li><Clock3 size={18} aria-hidden="true" /> Respuesta en menos de 24 horas</li>
          <li><ShieldCheck size={18} aria-hidden="true" /> Usamos tus datos solo para responderte</li>
          <li><Mail size={18} aria-hidden="true" /> Sin compromiso ni costo por cotizar</li>
        </ul>
      </div>

      <form className="card card--pad contact__form" onSubmit={onSubmit} noValidate aria-labelledby="titulo-solicitud">
        <TextField id="sol-nombre" label="Nombre" required placeholder="Tu nombre o el de tu empresa"
          autoComplete="organization" value={valores.nombre} onChange={set('nombre')} error={errores.nombre} />
        <TextField id="sol-contacto" label="Teléfono o correo" required placeholder="correo@empresa.com o 314 000 0000"
          autoComplete="email" value={valores.contacto} onChange={set('contacto')} error={errores.contacto}
          hint={!errores.contacto ? 'Usaremos este dato solo para responder a tu solicitud.' : undefined} />
        <SelectField id="sol-sistema" label="Sistema de interés" value={valores.sistema} onChange={set('sistema')}>
          <option value="">Software a la medida / aún no lo sé</option>
          {SISTEMAS.map((s) => <option key={s.slug} value={s.slug}>{s.titulo}</option>)}
        </SelectField>
        <TextArea id="sol-descripcion" label="Descripción del sistema o problema" required
          placeholder="¿Qué te gustaría resolver con el software?" value={valores.descripcion}
          onChange={set('descripcion')} error={errores.descripcion} />
        <TextField id="sol-fecha" label="¿Para qué fecha lo necesitas?" type="date" min={hoy}
          value={valores.fecha} onChange={set('fecha')} hint="Opcional." />
        <Button type="submit" variant="primary" size="lg" block loading={enviando} icon={enviando ? undefined : Send}>
          {enviando ? 'Enviando…' : 'Enviar solicitud'}
        </Button>
      </form>

      <Modal
        open={enviado}
        onClose={() => setEnviado(false)}
        title="¡Solicitud enviada!"
        description="Interesante idea. Un desarrollador se comunicará contigo en menos de 24 horas. ¡Muchas gracias!"
        footer={<Button variant="primary" onClick={() => setEnviado(false)}>Entendido</Button>}
      />
    </div>
  );
}

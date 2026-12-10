import { ArrowRight, BadgeCheck, Clock3, Code2, MessagesSquare, ShieldCheck, Wrench } from 'lucide-react';
import Button from '../../components/ui/Button';
import { LogoMark } from '../../components/ui/Logo';
import SystemCard from '../../components/SystemCard';
import { SISTEMAS } from '../../data/sistemas';
import usePageTitle from '../../lib/usePageTitle';

const DATOS = [
  { valor: '< 24 h', etiqueta: 'para responder tu solicitud' },
  { valor: '3', etiqueta: 'sistemas listos para operar' },
  { valor: '100%', etiqueta: 'soporte de quien lo programó' },
];

const PILARES = [
  {
    icono: Clock3,
    titulo: 'Atención rápida',
    texto: 'Un desarrollador lee y contesta tu petición en menos de 24 horas. Estamos al pendiente del cliente en todo momento.',
  },
  {
    icono: Wrench,
    titulo: 'Software personalizado',
    texto: 'Tu soporte no termina con la compra: los desarrolladores pueden hacer cambios exclusivos para tu copia.',
  },
  {
    icono: ShieldCheck,
    titulo: 'Calidad y seguridad',
    texto: 'Garantizamos software de calidad en el que la seguridad de tu información es la prioridad.',
  },
];

const PASOS = [
  { icono: MessagesSquare, titulo: 'Nos cuentas tu idea', texto: 'Llenas la solicitud o eliges un sistema del catálogo.' },
  { icono: Code2, titulo: 'Lo adaptamos', texto: 'Ajustamos el sistema o lo construimos a la medida contigo.' },
  { icono: BadgeCheck, titulo: 'Te acompañamos', texto: 'Soporte y cambios directos con el equipo de desarrollo.' },
];

export default function Home() {
  usePageTitle(null);
  return (
    <>
      {/* Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow hero__eyebrow">Desarrolladora de software</p>
            <h1 id="hero-title" className="hero__title">
              Software que trabaja para tu empresa, <span>no al revés.</span>
            </h1>
            <p className="hero__lead">
              Sistemas listos para operar y software a la medida, con desarrolladores que te responden en menos de 24 horas.
            </p>
            <div className="hero__ctas">
              <Button variant="primary" size="lg" to="/solicitud" iconRight={ArrowRight}>Solicitar un sistema</Button>
              <Button variant="on-ink" size="lg" to="/#sistemas">Ver catálogo</Button>
            </div>
          </div>
          <div className="hero__art" aria-hidden="true">
            <div className="hero__cube"><LogoMark size={260} strokeWidth={0.9} /></div>
            <div className="hero__chip hero__chip--a"><Clock3 size={16} /> Respuesta &lt; 24 h</div>
            <div className="hero__chip hero__chip--b"><ShieldCheck size={16} /> Datos protegidos</div>
          </div>
        </div>
        <div className="container">
          <dl className="hero__stats">
            {DATOS.map((d) => (
              <div key={d.etiqueta}>
                <dt>{d.etiqueta}</dt>
                <dd>{d.valor}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Catálogo */}
      <section className="section" id="sistemas" aria-labelledby="titulo-sistemas">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Catálogo</p>
            <h2 id="titulo-sistemas">Sistemas disponibles</h2>
            <p className="section__lead">Soluciones probadas que adaptamos a tu operación en lugar de empezar desde cero.</p>
          </div>
          <div className="system-grid">
            {SISTEMAS.map((s) => <SystemCard key={s.slug} sistema={s} to={`/sistemas/${s.slug}`} />)}
          </div>
        </div>
      </section>

      {/* Cómo trabajamos */}
      <section className="section section--alt" id="como-trabajamos" aria-labelledby="titulo-trabajar">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Cómo trabajamos</p>
            <h2 id="titulo-trabajar">¿Sabes cómo es trabajar con nosotros?</h2>
          </div>
          <div className="pillars">
            {PILARES.map(({ icono: Icono, titulo, texto }) => (
              <article key={titulo} className="pillar">
                <span className="pillar__icon"><Icono size={22} aria-hidden="true" /></span>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </article>
            ))}
          </div>
          <ol className="steps" aria-label="Proceso de trabajo">
            {PASOS.map(({ icono: Icono, titulo, texto }, i) => (
              <li key={titulo} className="step">
                <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3><Icono size={18} aria-hidden="true" /> {titulo}</h3>
                  <p>{texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="section" id="contacto" aria-labelledby="titulo-cta">
        <div className="container">
          <div className="cta">
            <div className="grid-bg" aria-hidden="true" />
            <div className="cta__text">
              <h2 id="titulo-cta">Desarrollamos tu idea más compleja</h2>
              <p>Cuéntanos qué necesitas y un desarrollador te contactará.</p>
            </div>
            <Button variant="primary" size="lg" to="/solicitud" iconRight={ArrowRight}>Contáctanos</Button>
          </div>
        </div>
      </section>
    </>
  );
}

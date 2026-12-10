import { ArrowRight } from 'lucide-react';
import Avatar from '../../components/ui/Avatar';
import Button from '../../components/ui/Button';
import { EQUIPO } from '../../data/empresa';
import usePageTitle from '../../lib/usePageTitle';

export default function Conocenos() {
  usePageTitle('Conócenos');
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <p className="eyebrow">Nuestro equipo</p>
          <h1>Conócenos</h1>
          <p className="page-hero__lead">
            ¿Conoces al equipo de desarrolladores detrás de PortDevs Solutions? Tomamos tu problema y lo convertimos
            en una solución mediante software robusto y completo.
          </p>
        </div>
      </section>
      <section className="section" aria-label="Integrantes">
        <div className="container">
          <ul className="team">
            {EQUIPO.map((p) => (
              <li key={p.nombre} className="team__card">
                <Avatar name={p.nombre} size="lg" />
                <h2>{p.nombre}</h2>
                <p>{p.rol}</p>
              </li>
            ))}
          </ul>
          <div className="team__cta">
            <p>¿Tienes un proyecto en mente?</p>
            <Button variant="primary" to="/solicitud" iconRight={ArrowRight}>Hablemos</Button>
          </div>
        </div>
      </section>
    </>
  );
}

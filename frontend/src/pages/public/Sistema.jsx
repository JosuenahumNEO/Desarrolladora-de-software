import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import Button from '../../components/ui/Button';
import { buscarSistema, SISTEMAS } from '../../data/sistemas';
import usePageTitle from '../../lib/usePageTitle';
import NotFound from '../NotFound';

export default function Sistema() {
  const { slug } = useParams();
  const sistema = buscarSistema(slug);
  usePageTitle(sistema?.titulo ?? 'Sistema no encontrado');
  if (!sistema) return <NotFound />;

  const { icono: Icono } = sistema;
  const otros = SISTEMAS.filter((s) => s.slug !== slug);

  return (
    <div className="container detail">
      <Link to="/#sistemas" className="back-link"><ArrowLeft size={18} aria-hidden="true" /> Volver al catálogo</Link>

      <div className="detail__grid">
        <div className="detail__main">
          <p className="eyebrow">{sistema.categoria}</p>
          <h1 className="detail__title">{sistema.titulo}</h1>
          <p className="detail__lead">{sistema.descripcion}</p>

          <h2 className="detail__subtitle">Qué incluye</h2>
          <ul className="checklist">
            {sistema.caracteristicas.map((c) => (
              <li key={c}><span><Check size={16} aria-hidden="true" /></span>{c}</li>
            ))}
          </ul>

          <div className="detail__ctas">
            <Button variant="primary" size="lg" to="/solicitud" iconRight={ArrowRight}>Solicitar información</Button>
            <Button size="lg" to="/login">Ingresar a mi cuenta</Button>
          </div>
        </div>

        <aside className="detail__visual" aria-label="Vista previa">
          <div className="detail__mock" aria-hidden="true">
            <div className="detail__mock-bar"><i /><i /><i /></div>
            <div className="detail__mock-body">
              <span className="detail__mock-icon"><Icono size={40} /></span>
              <div className="detail__mock-lines"><i /><i /><i /></div>
            </div>
          </div>
          <p className="muted" style={{ fontSize: 'var(--text-sm)', textAlign: 'center' }}>
            Capturas del sistema próximamente.
          </p>
        </aside>
      </div>

      <section className="detail__more" aria-labelledby="otros">
        <h2 id="otros">Otros sistemas</h2>
        <ul>
          {otros.map((s) => (
            <li key={s.slug}>
              <Link to={`/sistemas/${s.slug}`} className="row card">
                <span className="row__icon"><s.icono size={20} aria-hidden="true" /></span>
                <span className="row__text">
                  <span className="row__title" style={{ display: 'block' }}>{s.titulo}</span>
                  <span className="row__desc">{s.resumen}</span>
                </span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

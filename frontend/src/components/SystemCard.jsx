import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

/** Tarjeta de sistema del catálogo; toda la tarjeta es clicable vía el enlace del título. */
export default function SystemCard({ sistema, to }) {
  const { icono: Icono, titulo, resumen, categoria, destacado } = sistema;
  return (
    <article className="system-card">
      <div className="system-card__top">
        <span className="system-card__icon"><Icono size={24} aria-hidden="true" /></span>
        {destacado && <span className="badge badge--accent">Destacado</span>}
      </div>
      <p className="system-card__cat">{categoria}</p>
      <h3 className="system-card__title">
        <Link to={to} className="system-card__link">{titulo}</Link>
      </h3>
      <p className="system-card__desc">{resumen}</p>
      <span className="system-card__more" aria-hidden="true">
        Ver detalles <ArrowUpRight size={16} />
      </span>
    </article>
  );
}

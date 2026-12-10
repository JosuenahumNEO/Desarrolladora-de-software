import { useMemo, useState } from 'react';
import { SearchX, Search } from 'lucide-react';
import SystemCard from './SystemCard';
import { SISTEMAS } from '../data/sistemas';

const normalizar = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/** Catálogo con búsqueda, compartido por los tres paneles. */
export default function Catalogo({ titulo = 'Descubre nuestros sistemas', acciones }) {
  const [q, setQ] = useState('');
  const resultados = useMemo(() => {
    const n = normalizar(q.trim());
    if (!n) return SISTEMAS;
    return SISTEMAS.filter((s) => normalizar(`${s.titulo} ${s.resumen} ${s.categoria}`).includes(n));
  }, [q]);

  return (
    <section aria-labelledby="titulo-catalogo">
      <div className="section-title">
        <h2 id="titulo-catalogo">{titulo}</h2>
        <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', flex: '1 1 280px', justifyContent: 'flex-end' }}>
          <div className="search">
            <Search size={18} aria-hidden="true" />
            <label htmlFor="buscar-sistema" className="sr-only">Buscar sistema</label>
            <input id="buscar-sistema" className="input" type="search" placeholder="Buscar sistema…"
              value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          {acciones}
        </div>
      </div>
      <p className="sr-only" role="status">{resultados.length} sistemas encontrados</p>
      {resultados.length ? (
        <div className="system-grid">
          {resultados.map((s) => <SystemCard key={s.slug} sistema={s} to={`/sistemas/${s.slug}`} />)}
        </div>
      ) : (
        <div className="empty card">
          <span className="empty__icon"><SearchX size={26} aria-hidden="true" /></span>
          <p style={{ fontWeight: 600, color: 'var(--text)' }}>Sin resultados para “{q}”</p>
          <p>Prueba con otro nombre o categoría.</p>
        </div>
      )}
    </section>
  );
}

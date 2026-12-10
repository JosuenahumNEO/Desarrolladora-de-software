import { BarChart3, Boxes, Inbox, ShieldCheck, UserPlus, Users, PackagePlus, UserCog } from 'lucide-react';
import Button from '../../components/ui/Button';
import Catalogo from '../../components/Catalogo';
import usePageTitle from '../../lib/usePageTitle';

// TODO(backend): sustituir por métricas reales (conteos de producto, usuario por rol, solicitudes).
const METRICAS = [
  { icono: Boxes, valor: 3, etiqueta: 'Sistemas activos' },
  { icono: ShieldCheck, valor: 3, etiqueta: 'Administradores' },
  { icono: Users, valor: 128, etiqueta: 'Usuarios registrados' },
  { icono: Inbox, valor: 7, etiqueta: 'Solicitudes pendientes' },
];

const ACCIONES = [
  { icono: UserPlus, texto: 'Nuevo administrador' },
  { icono: PackagePlus, texto: 'Nuevo sistema' },
  { icono: UserCog, texto: 'Ver solicitudes' },
  { icono: BarChart3, texto: 'Reportes' },
];

export default function SuperadminHome() {
  usePageTitle('Panel de control');
  return (
    <>
      <div className="page-head">
        <div className="page-head__text">
          <p className="eyebrow">Super admin</p>
          <h1>Panel de control</h1>
        </div>
        <span className="badge badge--warning">Datos de ejemplo</span>
      </div>

      <dl className="stats">
        {METRICAS.map(({ icono: Icono, valor, etiqueta }) => (
          <div key={etiqueta} className="card stat">
            <span className="stat__icon"><Icono size={22} aria-hidden="true" /></span>
            <div style={{ display: 'flex', flexDirection: 'column-reverse' }}>
              <dt className="stat__label">{etiqueta}</dt>
              <dd className="stat__value" style={{ margin: 0 }}>{valor}</dd>
            </div>
          </div>
        ))}
      </dl>

      <section aria-labelledby="gestion" style={{ marginBottom: 'var(--space-10)' }}>
        <div className="section-title"><h2 id="gestion">Gestión rápida</h2></div>
        <div className="quick" style={{ marginBottom: 0 }}>
          {ACCIONES.map(({ icono, texto }) => (
            <Button key={texto} icon={icono} aria-disabled="true" title="Próximamente">{texto}</Button>
          ))}
        </div>
      </section>

      <Catalogo titulo="Sistemas" />
    </>
  );
}

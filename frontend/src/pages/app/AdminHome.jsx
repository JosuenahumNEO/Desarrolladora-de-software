import { Plus } from 'lucide-react';
import Button from '../../components/ui/Button';
import Catalogo from '../../components/Catalogo';
import usePageTitle from '../../lib/usePageTitle';

export default function AdminHome() {
  usePageTitle('Panel de administrador');
  return (
    <>
      <div className="page-head">
        <div className="page-head__text">
          <p className="eyebrow">Administrador</p>
          <h1>Panel de administrador</h1>
          <p className="muted">Gestiona los sistemas que se muestran a los clientes.</p>
        </div>
      </div>
      <Catalogo
        titulo="Sistemas publicados"
        acciones={
          <Button variant="primary" icon={Plus} aria-disabled="true" title="Disponible cuando exista la API de productos">
            Nuevo sistema
          </Button>
        }
      />
    </>
  );
}

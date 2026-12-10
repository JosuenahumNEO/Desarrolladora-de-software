import { Compass } from 'lucide-react';
import Button from '../components/ui/Button';
import usePageTitle from '../lib/usePageTitle';

export default function NotFound() {
  usePageTitle('Página no encontrada');
  return (
    <div className="container empty" style={{ minHeight: '60vh', alignContent: 'center' }}>
      <span className="empty__icon"><Compass size={28} aria-hidden="true" /></span>
      <p className="eyebrow">Error 404</p>
      <h1 style={{ fontSize: 'var(--text-3xl)', color: 'var(--text)' }}>No encontramos esta página</h1>
      <p>Puede que el enlace esté roto o que la página se haya movido.</p>
      <Button variant="primary" to="/">Volver al inicio</Button>
    </div>
  );
}

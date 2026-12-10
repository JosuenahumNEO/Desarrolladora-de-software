import { ArrowRight } from 'lucide-react';
import Button from '../../components/ui/Button';
import Catalogo from '../../components/Catalogo';
import { useAuth } from '../../context/AuthContext';
import usePageTitle from '../../lib/usePageTitle';

export default function ClienteHome() {
  usePageTitle('Inicio');
  const { usuario } = useAuth();
  const nombre = usuario?.nombre?.split(' ')[0] ?? '';
  return (
    <>
      <div className="welcome">
        <div className="grid-bg" aria-hidden="true" />
        <h1>Hola, {nombre}</h1>
        <p>Explora los sistemas disponibles o cuéntale a un desarrollador lo que necesitas. Te responderemos en menos de 24 horas.</p>
        <Button variant="primary" to="/chat" iconRight={ArrowRight}>Contactar a un desarrollador</Button>
      </div>
      <Catalogo />
    </>
  );
}

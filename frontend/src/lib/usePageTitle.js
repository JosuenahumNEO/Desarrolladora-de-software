import { useEffect } from 'react';

export default function usePageTitle(titulo) {
  useEffect(() => {
    document.title = titulo ? `${titulo} · PortDevs Solutions` : 'PortDevs Solutions';
  }, [titulo]);
}

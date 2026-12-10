import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Lleva el scroll arriba al navegar, o al ancla (#id) si la URL la trae. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

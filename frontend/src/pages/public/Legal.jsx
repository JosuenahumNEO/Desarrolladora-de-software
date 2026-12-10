import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import terminos from '../../content/terminos.html?raw';
import privacidad from '../../content/privacidad.html?raw';
import usePageTitle from '../../lib/usePageTitle';

const DOCS = {
  terminos: { titulo: 'Términos y condiciones', html: terminos },
  privacidad: { titulo: 'Política de privacidad', html: privacidad },
};

const slugify = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Documento legal (contenido estático del repositorio) con índice lateral. */
export default function Legal({ doc }) {
  const { titulo, html } = DOCS[doc];
  usePageTitle(titulo);
  const ref = useRef(null);
  const navigate = useNavigate();
  const [indice, setIndice] = useState([]);

  useEffect(() => {
    const h2s = [...ref.current.querySelectorAll('h2')];
    h2s.forEach((h) => { h.id = slugify(h.textContent); });
    setIndice(h2s.map((h) => ({ id: h.id, texto: h.textContent })));
  }, [html]);

  // Navegación SPA para los enlaces internos del documento.
  const onClick = (e) => {
    const a = e.target.closest('a');
    const href = a?.getAttribute('href');
    if (href?.startsWith('/')) {
      e.preventDefault();
      navigate(href);
    }
  };

  return (
    <div className="container legal">
      <nav className="legal__toc" aria-label="Contenido del documento">
        <p className="eyebrow">Contenido</p>
        <ol>
          {indice.map((i) => <li key={i.id}><a href={`#${i.id}`}>{i.texto}</a></li>)}
        </ol>
      </nav>
      {/* eslint-disable-next-line react/no-danger -- HTML estático versionado en el repo */}
      <article ref={ref} className="prose" onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

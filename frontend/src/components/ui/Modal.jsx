import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';

/**
 * Modal basado en <dialog>: el navegador gestiona foco, Escape y capa inerte.
 */
export default function Modal({ open, onClose, title, description, children, footer, size }) {
  const ref = useRef(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      dlg.showModal();
      // Lleva el foco al primer campo del formulario (si lo hay) en vez del botón Cerrar.
      dlg.querySelector('.modal__body :is(input, select, textarea):not([type="hidden"]):not(:disabled)')?.focus();
    }
    if (!open && dlg.open) dlg.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="modal"
      style={size === 'lg' ? { width: 'min(100% - 2rem, 640px)' } : undefined}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      onClose={onClose}
      onCancel={(e) => { e.preventDefault(); onClose?.(); }}
      onClick={(e) => { if (e.target === ref.current) onClose?.(); }}
    >
      {open && (
        <>
          <div className="modal__head">
            <div className="stack" style={{ gap: 'var(--space-1)' }}>
              <h2 className="modal__title" id={titleId}>{title}</h2>
              {description && <p className="muted" id={descId}>{description}</p>}
            </div>
            <button type="button" className="btn btn--ghost btn--icon" onClick={onClose} aria-label="Cerrar">
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="modal__body">{children}</div>
          {footer && <div className="modal__foot">{footer}</div>}
        </>
      )}
    </dialog>
  );
}

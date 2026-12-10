import { useId, useState } from 'react';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';

/** Envoltorio accesible: etiqueta visible, ayuda y error ligados al control. */
export function Field({ label, hint, error, required, children, id: idProp }) {
  const autoId = useId();
  const id = idProp || autoId;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="field">
      {label && (
        <label className="field__label" htmlFor={id}>
          {label}{required && <span className="req" aria-hidden="true">*</span>}
        </label>
      )}
      {children({ id, 'aria-describedby': describedBy, 'aria-invalid': error ? true : undefined, required })}
      {hint && <p className="field__hint" id={hintId}>{hint}</p>}
      {error && (
        <p className="field__error" id={errorId} role="alert">
          <AlertCircle size={16} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}

export function TextField({ label, hint, error, required, icon: Icon, id, ...inputProps }) {
  return (
    <Field label={label} hint={hint} error={error} required={required} id={id}>
      {(a11y) => (
        <div className="field__control">
          {Icon && <Icon size={18} className="field__icon" aria-hidden="true" />}
          <input className={`input${Icon ? ' input--with-icon' : ''}`} {...a11y} {...inputProps} />
        </div>
      )}
    </Field>
  );
}

export function PasswordField({ label = 'Contraseña', hint, error, required, icon: Icon, id, ...inputProps }) {
  const [visible, setVisible] = useState(false);
  return (
    <Field label={label} hint={hint} error={error} required={required} id={id}>
      {(a11y) => (
        <div className="field__control">
          {Icon && <Icon size={18} className="field__icon" aria-hidden="true" />}
          <input
            className={`input input--with-action${Icon ? ' input--with-icon' : ''}`}
            type={visible ? 'text' : 'password'}
            {...a11y}
            {...inputProps}
          />
          <button
            type="button"
            className="field__action"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            aria-pressed={visible}
          >
            {visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
          </button>
        </div>
      )}
    </Field>
  );
}

export function TextArea({ label, hint, error, required, id, ...props }) {
  return (
    <Field label={label} hint={hint} error={error} required={required} id={id}>
      {(a11y) => <textarea className="textarea" {...a11y} {...props} />}
    </Field>
  );
}

export function SelectField({ label, hint, error, required, id, children, ...props }) {
  return (
    <Field label={label} hint={hint} error={error} required={required} id={id}>
      {(a11y) => <select className="select" {...a11y} {...props}>{children}</select>}
    </Field>
  );
}

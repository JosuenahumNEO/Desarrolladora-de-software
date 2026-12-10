import { Check, Circle } from 'lucide-react';

export const passwordRules = [
  { id: 'len', label: 'Al menos 8 caracteres', test: (v) => v.length >= 8 },
  { id: 'upper', label: 'Una letra mayúscula', test: (v) => /[A-ZÁÉÍÓÚÑ]/.test(v) },
  { id: 'lower', label: 'Una letra minúscula', test: (v) => /[a-záéíóúñ]/.test(v) },
  { id: 'num', label: 'Un número', test: (v) => /\d/.test(v) },
];

export const isStrongPassword = (v) => passwordRules.every((r) => r.test(v));

export default function PasswordRequirements({ value, id }) {
  return (
    <ul className="reqs" id={id} aria-label="Requisitos de la contraseña">
      {passwordRules.map((r) => {
        const ok = r.test(value);
        return (
          <li key={r.id} data-ok={ok}>
            {ok ? <Check size={16} aria-hidden="true" /> : <Circle size={14} aria-hidden="true" />}
            {r.label}
            <span className="sr-only">{ok ? ' (cumplido)' : ' (pendiente)'}</span>
          </li>
        );
      })}
    </ul>
  );
}

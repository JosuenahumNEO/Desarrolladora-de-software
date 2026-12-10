import { Moon, Sun } from 'lucide-react';
import { usePreferences } from '../../context/PreferencesContext';

export default function ThemeToggle({ onInk = false }) {
  const { temaEfectivo, setPreferencia } = usePreferences();
  const oscuro = temaEfectivo === 'dark';
  return (
    <button
      type="button"
      className={`btn btn--icon ${onInk ? 'btn--on-ink' : 'btn--ghost'}`}
      onClick={() => setPreferencia('tema', oscuro ? 'claro' : 'oscuro')}
      aria-label={oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      title={oscuro ? 'Modo claro' : 'Modo oscuro'}
    >
      {oscuro ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
    </button>
  );
}

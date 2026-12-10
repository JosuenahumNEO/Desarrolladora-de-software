import { Link } from 'react-router-dom';

/** Isotipo de PortDevs: el cubo con núcleo (mismo trazo que public/svg/cube-hole.svg). */
export function LogoMark({ size = 22, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
      <path d="M21 7.353v9.294a.6.6 0 0 1-.309.525l-8.4 4.666a.6.6 0 0 1-.582 0l-8.4-4.666A.6.6 0 0 1 3 16.647V7.353a.6.6 0 0 1 .309-.524l8.4-4.667a.6.6 0 0 1 .582 0l8.4 4.667a.6.6 0 0 1 .309.524Z" />
      <path d="M3.528 7.294 8.4 10M20.5 7.278 15.6 10M12 21v-5" />
    </svg>
  );
}

export default function Logo({ to = '/', onInk = false, compact = false }) {
  return (
    <Link to={to} className={`logo${onInk ? ' logo--on-ink' : ''}`} aria-label="PortDevs Solutions, ir al inicio">
      <span className="logo__mark"><LogoMark /></span>
      {!compact && (
        <span className="logo__name">Port<span>Devs</span></span>
      )}
    </Link>
  );
}

import { Link } from 'react-router-dom';

/**
 * Botón del sistema. Variantes: default | primary | ghost | danger | on-ink.
 * Si recibe `to` se renderiza como <Link>; si recibe `href`, como <a>.
 */
export default function Button({
  variant = 'default', size, block, icon: Icon, iconRight: IconRight,
  loading = false, to, href, className = '', children, disabled, ...props
}) {
  const cls = [
    'btn',
    variant !== 'default' && `btn--${variant}`,
    size && `btn--${size}`,
    block && 'btn--block',
    !children && 'btn--icon',
    className,
  ].filter(Boolean).join(' ');

  const content = (
    <>
      {loading ? <span className="spinner" aria-hidden="true" /> : Icon && <Icon size={18} aria-hidden="true" />}
      {children}
      {IconRight && <IconRight size={18} aria-hidden="true" />}
    </>
  );

  if (to) return <Link to={to} className={cls} {...props}>{content}</Link>;
  if (href) return <a href={href} className={cls} {...props}>{content}</a>;
  return (
    <button type="button" className={cls} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>
      {content}
    </button>
  );
}

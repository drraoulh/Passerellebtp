// Ligne de cote d'architecte : le détail signature du site.
export default function Cote({ children, className = '' }) {
  return (
    <div className={`cote ${className}`.trim()} aria-hidden={children ? undefined : 'true'}>
      <span className="cote__line" />
      {children && <span className="cote__label">{children}</span>}
      <span className="cote__line" />
    </div>
  );
}

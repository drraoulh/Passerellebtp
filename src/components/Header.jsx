import { useState } from 'react';
import Brand from './Brand.jsx';
import { navLinks } from '../data.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header" id="top">
      <div className="container header__inner">
        <a href="#top" aria-label="Accueil" className="brand-link"><Brand /></a>
        <button
          className="nav-toggle"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>
        <nav className={`nav${open ? ' is-open' : ''}`} id="nav">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>{l.label}</a>
          ))}
          <a href="#contact" className="btn btn--small" onClick={close}>Devis gratuit</a>
        </nav>
      </div>
    </header>
  );
}

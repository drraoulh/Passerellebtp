import { ArrowUpRight } from 'lucide-react';
import Brand from './Brand.jsx';
import { company, navLinks } from '../data.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <Brand light />
            <p className="footer__slogan">{company.slogan}</p>
          </div>
          <nav className="footer__nav" aria-label="Pied de page">
            {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
            <a href="#contact">Contact</a>
          </nav>
          <a href="#contact" className="btn">Demander un devis <ArrowUpRight size={18} /></a>
        </div>
        <p className="footer__word" aria-hidden="true">PASSERELLE</p>
        <div className="footer__legal">
          <p>{company.name} — {company.address} · RCCM {company.rccm} · NIU {company.niu}</p>
          <p>© {new Date().getFullYear()} Passerelle International BTP. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

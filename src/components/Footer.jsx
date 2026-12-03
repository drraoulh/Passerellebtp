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
          <div className="footer__contact">
            {company.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="mono">{p.label}</a>)}
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </div>
        </div>
        <div className="footer__legal">
          <p>{company.name} · {company.address} · RCCM <span className="mono">{company.rccm}</span> · NIU <span className="mono">{company.niu}</span></p>
          <p>© {new Date().getFullYear()} Passerelle International BTP</p>
        </div>
      </div>
    </footer>
  );
}

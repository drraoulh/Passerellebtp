import Brand from './Brand.jsx';
import { company } from '../data.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <Brand light />
          <p className="footer__slogan">{company.slogan}</p>
        </div>
        <div className="footer__legal">
          <p>{company.name} — {company.address}</p>
          <p>N° RCCM : {company.rccm} · N° Contribuable : {company.niu}</p>
          <p>© {new Date().getFullYear()} Passerelle International BTP. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

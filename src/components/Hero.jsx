import { ArrowRight } from 'lucide-react';
import { company, services } from '../data.js';

const facts = [
  { value: '2020', label: 'Année de création' },
  { value: '9', label: "Domaines d'expertise" },
  { value: '100%', label: 'Suivi de chantier' },
];

export default function Hero() {
  const marquee = services.map((s) => s.title);
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true">
        <img src="/img/inspirations/villa-contemporaine.jpg" alt="" />
      </div>
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="pill"><span className="pill__dot" /> Bâtiment & Travaux Publics · Douala</p>
          <h1>
            Construire l'avenir,
            <br /><span className="gradient-text">brique après brique.</span>
          </h1>
          <p className="hero__lead">
            {company.name} conçoit, réalise et suit vos projets de bâtiments et d'ouvrages d'art —
            de l'étude à la remise des clés.
          </p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn--lg">Démarrer mon projet <ArrowRight size={18} strokeWidth={2.4} /></a>
            <a href="#savoir-faire" className="btn btn--glass btn--lg">Découvrir notre savoir-faire</a>
          </div>
        </div>
        <div className="hero__panel glass">
          <img src="/img/chantier-entree.jpg" alt="Villa en finition réalisée par Passerelle International BTP" />
          <div className="hero__panel-body">
            <span className="hero__panel-tag">Chantier en cours</span>
            <strong>Villa R+1 — Douala</strong>
          </div>
        </div>
        <ul className="hero__facts">
          {facts.map((f) => (
            <li key={f.label}><strong>{f.value}</strong><span>{f.label}</span></li>
          ))}
        </ul>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i}>{t}<i>✦</i></span>
          ))}
        </div>
      </div>
    </section>
  );
}

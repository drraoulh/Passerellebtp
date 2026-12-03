import { company } from '../data.js';

const facts = [
  { value: 'Depuis 2020', label: 'au service du BTP' },
  { value: '9', label: "domaines d'expertise" },
  { value: '1', label: 'interlocuteur unique' },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="eyebrow">Bâtiment & Travaux Publics · Douala, Cameroun</p>
          <h1>Nous bâtissons vos projets,<br /><span>de l'étude à la remise des clés.</span></h1>
          <p className="hero__lead">
            {company.name} accompagne particuliers, entreprises et investisseurs dans la conception,
            la réalisation et le suivi de leurs bâtiments et ouvrages d'art.
          </p>
          <div className="hero__actions">
            <a href="#contact" className="btn">Demander un devis</a>
            <a href="#realisations" className="btn btn--ghost">Voir nos chantiers</a>
          </div>
          <ul className="hero__facts">
            {facts.map((f) => (
              <li key={f.label}><strong>{f.value}</strong><span>{f.label}</span></li>
            ))}
          </ul>
        </div>
        <div className="hero__media">
          <img src="/img/chantier-entree.jpg" alt="Façade d'une villa en finition réalisée par Passerelle International BTP" width="750" height="1000" />
          <div className="hero__badge">{company.slogan}</div>
        </div>
      </div>
    </section>
  );
}

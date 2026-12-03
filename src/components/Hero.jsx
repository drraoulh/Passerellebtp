import { ArrowRight } from 'lucide-react';
import Cote from './Cote.jsx';
import { company } from '../data.js';

const facts = [
  { value: '2020', label: 'Création à Douala' },
  { value: '9', label: 'Métiers du bâtiment' },
  { value: 'Douala', label: 'Siège à Bonamoussadi' },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__meta">Bâtiment et travaux publics · Bonamoussadi, Douala</p>
          <h1>Vos bâtiments à Douala, de l'étude à la remise des clés</h1>
          <p className="hero__lead">
            {company.name} conçoit, construit et suit maisons, immeubles et ouvrages d'art pour les
            particuliers, les entreprises et les investisseurs.
          </p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn--lg">Demander un devis <ArrowRight size={18} strokeWidth={1.5} /></a>
            <a href="#realisations" className="btn btn--secondary btn--lg">Voir nos chantiers</a>
          </div>
          <dl className="hero__facts">
            {facts.map((f) => (
              <div key={f.value}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="hero__media">
          <img
            src="/img/chantier-entree.jpg"
            alt="Entrée d'une villa R+1 en finition à Douala, avec escalier en marbre et garde-corps inox"
            width="750"
            height="1000"
            fetchPriority="high"
          />
          <figcaption>
            <Cote>Villa R+1 · Bonamoussadi</Cote>
            <span>Chantier en finition, suivi par nos conducteurs de travaux</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

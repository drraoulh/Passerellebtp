import Reveal from './Reveal.jsx';
import { company } from '../data.js';

const commitments = [
  'Respect des délais et du budget convenus',
  'Rapports de suivi de chantier chaque semaine',
  "Matériaux contrôlés et main-d'œuvre qualifiée",
  'Sécurité et propreté des chantiers',
];

export default function About() {
  return (
    <section className="section" id="apropos">
      <div className="container split">
        <Reveal>
          <p className="eyebrow">Qui sommes-nous ?</p>
          <h2>Une entreprise camerounaise du BTP, exigeante et proche de ses clients</h2>
          <p>
            Basée à Bonamoussadi, Douala, {company.name} est immatriculée au RCCM sous le numéro{' '}
            <strong>{company.rccm}</strong>. Notre équipe d'ingénieurs, de conducteurs de travaux et de
            techniciens qualifiés prend en charge votre projet dans sa globalité : de la première esquisse
            aux finitions décoratives.
          </p>
          <p>
            Sur chacun de nos chantiers, nous veillons au respect du cahier des charges, à la disponibilité
            des matériaux, à la propreté et à la sécurité, avec un suivi hebdomadaire transmis au maître d'ouvrage.
          </p>
          <ul className="checks">
            {commitments.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </Reveal>
        <Reveal className="split__media">
          <img src="/img/chantier-allee.jpg" alt="Conductrice de travaux inspectant une allée carrelée" width="750" height="1000" loading="lazy" />
        </Reveal>
      </div>
    </section>
  );
}

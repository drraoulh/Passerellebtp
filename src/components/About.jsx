import { CalendarCheck, ClipboardList, BadgeCheck, ShieldCheck } from 'lucide-react';
import SectionHead from './SectionHead.jsx';
import { company } from '../data.js';

const commitments = [
  { Icon: CalendarCheck, title: 'Délais et budget tenus', text: 'Un planning clair, validé avec vous avant le démarrage' },
  { Icon: ClipboardList, title: 'Suivi chaque semaine', text: 'Un rapport de chantier hebdomadaire transmis au maître d’ouvrage' },
  { Icon: BadgeCheck, title: 'Matériaux contrôlés', text: 'Besoins anticipés, stocks suivis, main-d’œuvre qualifiée' },
  { Icon: ShieldCheck, title: 'Chantiers sûrs et propres', text: 'Sécurité des équipes et propreté du site à chaque étape' },
];

export default function About() {
  return (
    <section className="section" id="apropos">
      <div className="container about">
        <div className="about__text">
          <SectionHead
            index="01"
            label="Qui sommes-nous"
            title="Une entreprise camerounaise du BTP, exigeante et proche de ses clients"
          />
          <p>
            Basée à Bonamoussadi et immatriculée au RCCM sous le numéro <span className="mono">{company.rccm}</span>,
            notre équipe d'ingénieurs, de conducteurs de travaux et de techniciens prend en charge votre projet
            dans sa globalité, de la première esquisse aux finitions décoratives.
          </p>
          <ul className="commitments">
            {commitments.map(({ Icon, title, text }) => (
              <li key={title}>
                <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <figure className="about__media">
          <img src="/img/chantier-allee.jpg" alt="Conductrice de travaux sur l'allée carrelée d'un chantier à Douala" loading="lazy" width="750" height="1000" />
        </figure>
      </div>
    </section>
  );
}

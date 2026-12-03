import { CalendarCheck, ClipboardList, ShieldCheck, BadgeCheck } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { company } from '../data.js';

const commitments = [
  { Icon: CalendarCheck, title: 'Délais tenus', text: 'Planning clair et respect du budget convenu.' },
  { Icon: ClipboardList, title: 'Suivi hebdomadaire', text: 'Rapport de chantier chaque semaine.' },
  { Icon: BadgeCheck, title: 'Qualité contrôlée', text: "Matériaux vérifiés, main-d'œuvre qualifiée." },
  { Icon: ShieldCheck, title: 'Sécurité', text: 'Chantiers propres et sécurisés.' },
];

export default function About() {
  return (
    <section className="section" id="apropos">
      <div className="container">
        <div className="bento">
          <Reveal className="bento__intro">
            <p className="eyebrow">Qui sommes-nous ?</p>
            <h2>Une entreprise camerounaise du BTP, <span className="muted">exigeante et proche de ses clients.</span></h2>
            <p>
              Basée à Bonamoussadi, Douala, et immatriculée au RCCM sous le numéro <strong>{company.rccm}</strong>,
              notre équipe d'ingénieurs, de conducteurs de travaux et de techniciens prend en charge votre projet
              dans sa globalité : de la première esquisse aux finitions décoratives.
            </p>
          </Reveal>
          <Reveal className="bento__img">
            <img src="/img/chantier-allee.jpg" alt="Conductrice de travaux inspectant une allée carrelée" loading="lazy" />
          </Reveal>
          <Reveal className="bento__stat">
            <strong>9</strong>
            <span>métiers du bâtiment réunis chez un seul interlocuteur</span>
          </Reveal>
          {commitments.map(({ Icon, title, text }) => (
            <Reveal className="bento__item" key={title}>
              <span className="icon-chip"><Icon size={22} strokeWidth={2} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

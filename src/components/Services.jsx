import {
  PencilRuler, HardHat, Building2, Droplets, PaintRoller, Zap, Waves, Sofa, Lightbulb, ArrowRight,
} from 'lucide-react';
import SectionHead from './SectionHead.jsx';
import { services } from '../data.js';

const icons = { PencilRuler, HardHat, Building2, Droplets, PaintRoller, Zap, Waves, Sofa, Lightbulb };

export default function Services() {
  return (
    <section className="section section--raised" id="services">
      <div className="container">
        <SectionHead
          index="02"
          label="Nos services"
          title="Tous les métiers du bâtiment, sous un même toit"
          aside={<a href="#contact" className="link">Parler à un conducteur de travaux <ArrowRight size={16} strokeWidth={1.5} /></a>}
        />
        <div className="cards">
          {services.map((s) => {
            const Icon = icons[s.icon];
            return (
              <article className="card" key={s.title}>
                <img src={s.img} alt="" loading="lazy" width="800" height="600" />
                <div className="card__body">
                  <h3><Icon size={18} strokeWidth={1.5} aria-hidden="true" />{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

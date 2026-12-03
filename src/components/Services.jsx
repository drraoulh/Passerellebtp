import {
  PencilRuler, HardHat, Building2, Droplets, PaintRoller, Zap, Waves, Sofa, Lightbulb, ArrowUpRight,
} from 'lucide-react';
import Reveal from './Reveal.jsx';
import { services } from '../data.js';

const icons = { PencilRuler, HardHat, Building2, Droplets, PaintRoller, Zap, Waves, Sofa, Lightbulb };

export default function Services() {
  return (
    <section className="section section--alt" id="services">
      <div className="container">
        <Reveal className="section__head section__head--split">
          <div>
            <p className="eyebrow">Nos services</p>
            <h2>Tous les métiers du bâtiment, <span className="muted">réunis sous un même toit.</span></h2>
          </div>
          <a href="#contact" className="link-arrow">Parler à un expert <ArrowUpRight size={18} /></a>
        </Reveal>
        <div className="cards">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal as="article" className="card" key={s.title}>
                <div className="card__img">
                  <img src={s.img} alt="" loading="lazy" width="800" height="600" />
                  <span className="card__num">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="card__body">
                  <span className="icon-chip icon-chip--orange"><Icon size={22} strokeWidth={2} /></span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

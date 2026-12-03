import Reveal from './Reveal.jsx';
import { services } from '../data.js';

export default function Services() {
  return (
    <section className="section section--alt" id="services">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">Nos services</p>
          <h2>Tous les métiers du bâtiment, réunis sous un même toit</h2>
        </Reveal>
        <div className="cards">
          {services.map((s) => (
            <Reveal as="article" className="card card--media" key={s.title}>
              <div className="card__img">
                <img src={s.img} alt="" loading="lazy" width="800" height="600" />
                <span className="card__icon" aria-hidden="true">{s.icon}</span>
              </div>
              <div className="card__body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

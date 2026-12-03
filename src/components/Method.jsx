import Reveal from './Reveal.jsx';
import { steps } from '../data.js';

export default function Method() {
  return (
    <section className="section section--dark" id="methode">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">Notre méthode</p>
          <h2>Un projet maîtrisé, <span className="gradient-text">étape par étape.</span></h2>
        </Reveal>
        <ol className="steps">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

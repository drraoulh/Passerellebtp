import SectionHead from './SectionHead.jsx';
import { steps } from '../data.js';

export default function Method() {
  return (
    <section className="section" id="methode">
      <div className="container">
        <SectionHead index="05" label="Notre méthode" title="Un projet maîtrisé, étape par étape" />
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title}>
              <div className="steps__mark" aria-hidden="true">
                <span>{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

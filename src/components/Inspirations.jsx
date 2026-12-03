import { useEffect, useState } from 'react';
import Reveal from './Reveal.jsx';
import { inspirations, inspirationCategories } from '../data.js';

export default function Inspirations() {
  const [cat, setCat] = useState('Tout');
  const [active, setActive] = useState(null);
  const items = cat === 'Tout' ? inspirations : inspirations.filter((i) => i.cat === cat);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => e.key === 'Escape' && setActive(null);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active]);

  return (
    <section className="section" id="savoir-faire">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">Notre savoir-faire</p>
          <h2>Ce que nous pouvons <span className="gradient-text">réaliser pour vous.</span></h2>
          <p>Villas, intérieurs, piscines, jardins, réseaux techniques : un aperçu des ouvrages que nos équipes conçoivent et réalisent.</p>
        </Reveal>

        <div className="filters" role="tablist" aria-label="Filtrer par catégorie">
          {inspirationCategories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              className={`filter${cat === c ? ' is-active' : ''}`}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mosaic">
          {items.map((i) => (
            <figure key={i.src + cat} className={`mosaic__item${i.wide && cat === 'Tout' ? ' mosaic__item--wide' : ''}`}>
              <button type="button" className="gallery__btn" onClick={() => setActive(i)} aria-label={`Agrandir : ${i.title}`}>
                <img src={i.src} alt={i.title} loading="lazy" />
              </button>
              <figcaption>
                <span className="mosaic__tag">{i.cat}</span>
                <strong>{i.title}</strong>
                <span>{i.text}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="credit">Photos d'illustration : Unsplash. Nos chantiers réels sont présentés ci-dessous.</p>
      </div>

      {active && (
        <div className="lightbox is-open" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setActive(null)}>
          <img src={active.src} alt={active.title} />
        </div>
      )}
    </section>
  );
}

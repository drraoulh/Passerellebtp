import { useEffect, useState } from 'react';
import SectionHead from './SectionHead.jsx';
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
        <SectionHead
          index="03"
          label="Savoir-faire"
          title="Ce que nous pouvons réaliser pour vous"
          text="Villas, intérieurs, piscines, jardins et réseaux techniques : les ouvrages que nos équipes conçoivent et réalisent"
        />

        <div className="segmented" role="tablist" aria-label="Filtrer par catégorie">
          {inspirationCategories.map((c) => (
            <button key={c} type="button" role="tab" aria-selected={cat === c} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>

        <div className="grid">
          {items.map((i) => (
            <figure key={i.src} className="tile">
              <button type="button" className="tile__btn" onClick={() => setActive(i)} aria-label={`Agrandir : ${i.title}`}>
                <img src={i.src} alt={i.title} loading="lazy" />
              </button>
              <figcaption>
                <strong>{i.title}</strong>
                <span>{i.text}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="credit">Photos d'illustration Unsplash. Nos chantiers réels sont présentés dans la section suivante</p>
      </div>

      {active && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setActive(null)}>
          <img src={active.src} alt={active.title} />
        </div>
      )}
    </section>
  );
}

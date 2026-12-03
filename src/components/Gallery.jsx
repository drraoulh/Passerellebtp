import { useEffect, useState } from 'react';
import Reveal from './Reveal.jsx';
import { projects } from '../data.js';

export default function Gallery() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => e.key === 'Escape' && setActive(null);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active]);

  return (
    <section className="section section--alt" id="realisations">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">Nos réalisations</p>
          <h2>Sur le terrain, <span className="muted">au plus près de vos chantiers.</span></h2>
          <p>Quelques images de nos chantiers en cours de finition à Douala : carrelage extérieur, menuiserie métallique, staff, garde-corps inox.</p>
        </Reveal>
        <div className="gallery">
          {projects.map((p) => (
            <Reveal as="figure" key={p.src} className={`gallery__item${p.tall ? ' gallery__item--tall' : ''}`}>
              <button type="button" className="gallery__btn" onClick={() => setActive(p)} aria-label={`Agrandir : ${p.caption}`}>
                <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" />
              </button>
              <figcaption>{p.caption}</figcaption>
            </Reveal>
          ))}
        </div>
      </div>
      {active && (
        <div className="lightbox is-open" role="dialog" aria-modal="true" aria-label={active.caption} onClick={() => setActive(null)}>
          <img src={active.src} alt={active.alt} />
        </div>
      )}
    </section>
  );
}

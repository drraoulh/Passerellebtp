import { useEffect, useState } from 'react';
import SectionHead from './SectionHead.jsx';
import Cote from './Cote.jsx';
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
    <section className="section section--raised" id="realisations">
      <div className="container">
        <SectionHead
          index="04"
          label="Réalisations"
          title="Nos chantiers à Douala"
          text="Carrelage extérieur, menuiserie métallique, staff et garde-corps inox, photographiés en cours de finition"
        />
        <div className="works">
          {projects.map((p, n) => (
            <figure key={p.src} className={`work${p.tall ? ' work--lead' : ''}`}>
              <button type="button" className="tile__btn" onClick={() => setActive(p)} aria-label={`Agrandir : ${p.caption}`}>
                <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" />
              </button>
              <figcaption>
                {p.tall ? <Cote>Chantier {String(n + 1).padStart(2, '0')}</Cote> : <span className="mono">Chantier {String(n + 1).padStart(2, '0')}</span>}
                <span>{p.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      {active && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={active.caption} onClick={() => setActive(null)}>
          <img src={active.src} alt={active.alt} />
        </div>
      )}
    </section>
  );
}

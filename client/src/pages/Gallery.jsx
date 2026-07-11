import { useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import { GALLERY } from '../data.js';

export default function Gallery() {
  const [active, setActive] = useState(null);
  return (
    <main className="section" style={{ paddingTop: 160 }}>
      <div className="container">
        <Reveal>
          <p className="eyebrow">Virtual tour</p>
          <h1 className="section-title">Walk the grounds</h1>
          <p className="section-sub">From the pool at golden hour to the quiet corners of the gardens — tap any frame to step closer.</p>
        </Reveal>
        <div style={{ height: 48 }} />
        <Reveal className="gallery-grid" stagger={0.06}>
          {GALLERY.map(g => (
            <figure className="gallery-item" key={g.src} onClick={() => setActive(g)}>
              <img src={g.src} alt={g.label} loading="lazy" />
              <span>{g.label}</span>
            </figure>
          ))}
        </Reveal>
      </div>
      {active && (
        <div className="lightbox" onClick={() => setActive(null)}>
          <img src={active.src} alt={active.label} />
        </div>
      )}
    </main>
  );
}

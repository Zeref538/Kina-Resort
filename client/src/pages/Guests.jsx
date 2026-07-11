import { useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import { REVIEWS, FAQ } from '../data.js';

export default function Guests() {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <main className="section" style={{ paddingTop: 160 }}>
      <div className="container">
        <Reveal>
          <p className="eyebrow">Word of mouth</p>
          <h1 className="section-title">Guests &amp; FAQ</h1>
        </Reveal>
        <div style={{ height: 48 }} />
        <Reveal className="grid cols-2">
          {REVIEWS.map(r => (
            <article className="review-card" key={r.name}>
              <div className="stars">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
              <p>“{r.text}”</p>
              <footer>{r.name} — {r.origin}</footer>
            </article>
          ))}
        </Reveal>

        <div style={{ height: 90 }} />
        <Reveal>
          <p className="eyebrow">Before you pack</p>
          <h2 className="section-title">Frequently asked</h2>
        </Reveal>
        <div style={{ height: 30 }} />
        <Reveal stagger={0.05}>
          {FAQ.map((f, i) => (
            <div className="faq-item" key={f.q}>
              <button className="faq-q" onClick={() => setOpenIdx(openIdx === i ? -1 : i)}>
                {f.q} <span>{openIdx === i ? '–' : '+'}</span>
              </button>
              {openIdx === i && <p className="faq-a">{f.a}</p>}
            </div>
          ))}
        </Reveal>
      </div>
    </main>
  );
}

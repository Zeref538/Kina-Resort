import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import { ROOMS, PACKAGES } from '../data.js';
import { useCurrency } from '../context/Currency.jsx';

export default function Suites() {
  const { format } = useCurrency();
  return (
    <main className="section" style={{ paddingTop: 160 }}>
      <div className="container">
        <Reveal>
          <p className="eyebrow">Stay</p>
          <h1 className="section-title">Suites &amp; Villas</h1>
          <p className="section-sub">Every stay includes pool and slide access, garden walks, and Selene's breakfast where noted.</p>
        </Reveal>
        <div style={{ height: 54 }} />
        {ROOMS.map((r, i) => (
          <div className={`feature-row ${i % 2 ? 'flip' : ''}`} key={r.id}>
            <Reveal className="feature-media"><img src={r.img} alt={r.name} loading="lazy" /></Reveal>
            <Reveal className="feature-copy">
              <h3>{r.name}</h3>
              <p>{r.desc}</p>
              <div style={{ margin: '20px 0 8px' }}>
                {r.amenities.map(a => <span className="chip" key={a}>{a}</span>)}
              </div>
              <div className="card-meta" style={{ maxWidth: 420 }}>
                <span className="price">{format(r.price)} <small>/ {r.unit}</small></span>
                <span style={{ color: 'var(--ink-dim)', fontSize: 13 }}>{r.capacity}</span>
              </div>
              <div style={{ marginTop: 24 }}>
                <Link to={`/booking?room=${r.id}`} className="btn gold">Reserve</Link>
              </div>
            </Reveal>
          </div>
        ))}

        <div style={{ height: 90 }} />
        <Reveal>
          <p className="eyebrow">Add to your stay</p>
          <h2 className="section-title">Passes &amp; extras</h2>
        </Reveal>
        <div style={{ height: 40 }} />
        <Reveal className="grid cols-3">
          {PACKAGES.slice(0, 3).map(p => (
            <div className="card" key={p.id}>
              <div className="card-media" style={{ backgroundImage: `url('${p.img}')`, height: 200 }} />
              <div className="card-body">
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="card-meta">
                  <span className="price">{format(p.price)} {p.unit && <small>/ {p.unit}</small>}</span>
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </main>
  );
}

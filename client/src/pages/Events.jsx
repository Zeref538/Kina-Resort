import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import { EVENTS, PACKAGES } from '../data.js';
import { useCurrency } from '../context/Currency.jsx';

export default function Events() {
  const { format } = useCurrency();
  const halls = PACKAGES.filter(p => p.id.includes('hall'));
  return (
    <main className="section" style={{ paddingTop: 160 }}>
      <div className="container">
        <Reveal>
          <p className="eyebrow">Celebrate</p>
          <h1 className="section-title">Events &amp; Packages</h1>
          <p className="section-sub">Weddings in the gardens, retreats by the pool, reunions under the pavilions — with coordination handled by our team.</p>
        </Reveal>
        <div style={{ height: 48 }} />
        <Reveal className="grid cols-3">
          {EVENTS.map(e => (
            <div className="card" key={e.id}>
              <div className="card-media" style={{ backgroundImage: `url('${e.img}')` }} />
              <div className="card-body">
                <h3>{e.name}</h3>
                <p>{e.desc}</p>
              </div>
            </div>
          ))}
        </Reveal>

        <div style={{ height: 90 }} />
        <Reveal>
          <p className="eyebrow">Venues</p>
          <h2 className="section-title">The halls</h2>
        </Reveal>
        <div style={{ height: 40 }} />
        <Reveal className="grid cols-2">
          {halls.map(h => (
            <div className="card" key={h.id}>
              <div className="card-media" style={{ backgroundImage: `url('${h.img}')` }} />
              <div className="card-body">
                <h3>{h.name}</h3>
                <p>{h.desc}</p>
                <div className="card-meta">
                  <span className="price">{format(h.price)} <small>/ {h.unit}</small></span>
                  <Link to="/booking?room=grand-hall" style={{ color: 'var(--gold)', fontSize: 13, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Inquire →</Link>
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </main>
  );
}

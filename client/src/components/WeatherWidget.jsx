import { useEffect, useState } from 'react';

export default function WeatherWidget() {
  const [w, setW] = useState(null);
  const [err, setErr] = useState(false);

  useEffect(() => {
    fetch('/api/weather')
      .then(r => r.json())
      .then(setW)
      .catch(() => setErr(true));
  }, []);

  if (err) return null;
  if (!w) return <div className="weather"><p style={{ color: 'var(--ink-dim)' }}>Reading the sky over the cove…</p></div>;

  return (
    <div className="weather">
      <div className="weather-temp">{w.current.tempC}°C</div>
      <div>
        <div>{w.current.icon} {w.current.condition}</div>
        <div style={{ color: 'var(--ink-dim)', fontSize: 14 }}>📍 {w.location}</div>
        <div style={{ color: 'var(--gold)', fontSize: 14, marginTop: 4 }}>{w.suggestion}</div>
      </div>
      <div className="weather-days">
        {w.nextDays.map(d => (
          <div className="weather-day" key={d.d}>
            <b>{d.d}</b>{d.t}°C<div>{d.c}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

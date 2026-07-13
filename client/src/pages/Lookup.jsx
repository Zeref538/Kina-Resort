import { useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import { useCurrency } from '../context/Currency.jsx';

const STATUS_LABELS = {
  confirmed: ['Confirmed', '#8fc78f'],
  pending_payment: ['Awaiting payment', 'var(--gold)'],
  expired: ['Hold expired', '#e8a795'],
  cancelled: ['Cancelled', '#e8a795']
};

export default function Lookup() {
  const { format } = useCurrency();
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  async function find(e) {
    e?.preventDefault();
    const c = code.trim().toUpperCase();
    if (!c) return;
    setBusy(true); setError(null); setResult(null);
    try {
      const res = await fetch(`/api/booking/${encodeURIComponent(c)}`);
      const data = await res.json();
      if (!res.ok) { setError(data.error === 'booking not found' ? `No booking found for "${c}". Check the code on your confirmation.` : data.error); return; }
      setResult(data);
    } catch {
      setError('Could not reach the booking service.');
    } finally {
      setBusy(false);
    }
  }

  const [label, color] = result ? (STATUS_LABELS[result.status] ?? [result.status, 'var(--ink-dim)']) : [];

  return (
    <main className="section" style={{ paddingTop: 160, minHeight: '80vh' }}>
      <div className="container">
        <Reveal>
          <p className="eyebrow">My booking</p>
          <h1 className="section-title">Find your reservation</h1>
          <p className="section-sub">Enter the reference code from your confirmation (e.g. SOL-3F8QK).</p>
        </Reveal>
        <div style={{ height: 44 }} />
        <div className="booking-panel">
          <form onSubmit={find} style={{ display: 'flex', gap: 12 }}>
            <input
              style={{ flex: 1, background: 'var(--bg)', border: '1px solid var(--line)', borderRadius: 12, padding: '14px 16px', color: 'var(--ink)', fontSize: 15, letterSpacing: '0.08em' }}
              value={code} onChange={e => setCode(e.target.value)} placeholder="SOL-XXXXX"
            />
            <button className="btn gold" disabled={busy || !code.trim()}>{busy ? 'Searching…' : 'Find'}</button>
          </form>

          {error && <p style={{ color: '#e8a795', marginTop: 18, fontSize: 14 }}>{error}</p>}

          {result && (
            <div style={{ marginTop: 28, borderTop: '1px solid var(--line)', paddingTop: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 10 }}>
                <h3 style={{ fontSize: 24 }}>{result.roomName}</h3>
                <span style={{ color, fontSize: 13, letterSpacing: '0.14em', textTransform: 'uppercase' }}>● {label}</span>
              </div>
              <p style={{ color: 'var(--ink-dim)', marginTop: 12 }}>
                {result.checkIn} → {result.checkOut} · {result.guests} guest(s)<br />
                Reference <b style={{ color: 'var(--ink)' }}>{result.code}</b> · Total <span style={{ color: 'var(--gold)' }}>{format(result.total)}</span>
                {result.paidAt && <><br />Paid {new Date(result.paidAt).toLocaleString()} via {result.paymentMethod}</>}
              </p>
              {result.status === 'pending_payment' && (
                <p style={{ color: 'var(--ink-dim)', fontSize: 13, marginTop: 12 }}>
                  This hold releases 15 minutes after booking if unpaid. Contact reservations to complete payment.
                </p>
              )}
              {result.status === 'expired' && (
                <p style={{ color: 'var(--ink-dim)', fontSize: 13, marginTop: 12 }}>
                  This hold expired unpaid — the dates were released. You can <a href="#/booking" style={{ color: 'var(--gold)' }}>book again</a>.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

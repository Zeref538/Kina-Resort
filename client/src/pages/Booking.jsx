import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import { ROOMS } from '../data.js';
import { useCurrency } from '../context/Currency.jsx';

const BOOKABLE = [
  ...ROOMS.map(r => ({ id: r.id, name: r.name, price: r.price, unit: r.unit })),
  { id: 'day-pass', name: 'Solmara Day Pass', price: 1200, unit: 'person' },
  { id: 'grand-hall', name: 'The Grand Solmara Hall', price: 15000, unit: 'day' },
  { id: 'garden-hall', name: 'Garden Function Hall', price: 10000, unit: 'day' }
];

const today = new Date().toISOString().slice(0, 10);
const nextDay = (d) => {
  const t = new Date(d); t.setDate(t.getDate() + 1);
  return t.toISOString().slice(0, 10);
};

// Steps: 0 dates → 1 details → 2 review → 3 pay → 4 confirmed
export default function Booking() {
  const [params, setParams] = useSearchParams();
  const { format } = useCurrency();
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [booking, setBooking] = useState(null); // { code, total, status }
  const [form, setForm] = useState({
    room: params.get('room') || 'moonlit-suite',
    checkIn: '', checkOut: '', guests: 2,
    name: '', email: '', phone: '', requests: ''
  });

  // Returning from Stripe: ?code=LUN-XXXXX&session_id=... (or &cancelled=1)
  useEffect(() => {
    const code = params.get('code');
    const sessionId = params.get('session_id');
    const cancelled = params.get('cancelled');
    if (!code) return;
    setParams({}, { replace: true });
    if (cancelled) {
      setBooking({ code });
      setStep(3);
      setError('Payment was cancelled — your reservation is held as pending. You can try paying again.');
      return;
    }
    if (sessionId) {
      setBusy(true);
      fetch('/api/checkout/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, sessionId })
      })
        .then(r => r.json())
        .then(d => {
          setBooking({ code, status: d.status });
          setStep(d.paid ? 4 : 3);
          if (!d.paid) setError(d.error || 'Payment not completed yet.');
        })
        .catch(() => setError('Could not verify payment — contact reservations with your code.'))
        .finally(() => setBusy(false));
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const sel = BOOKABLE.find(b => b.id === form.room) ?? BOOKABLE[0];
  const set = (k) => (e) => { setError(null); setForm(f => ({ ...f, [k]: e.target.value })); };

  // Live availability check as dates/room change
  const [avail, setAvail] = useState(null); // null | 'checking' | {available, bookedFrom, bookedTo}
  useEffect(() => {
    const { room, checkIn, checkOut } = form;
    if (!checkIn || !checkOut || checkOut <= checkIn || room === 'day-pass') { setAvail(null); return; }
    setAvail('checking');
    const t = setTimeout(() => {
      fetch(`/api/availability?room=${room}&checkIn=${checkIn}&checkOut=${checkOut}`)
        .then(r => r.json())
        .then(d => setAvail(d.error ? null : d))
        .catch(() => setAvail(null));
    }, 350);
    return () => clearTimeout(t);
  }, [form.room, form.checkIn, form.checkOut]); // eslint-disable-line react-hooks/exhaustive-deps
  const nights = form.checkIn && form.checkOut
    ? Math.max(1, Math.round((new Date(form.checkOut) - new Date(form.checkIn)) / 86400000))
    : 1;
  const total = sel.unit === 'person' ? sel.price * form.guests : sel.price * nights;

  async function reserve() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not create the reservation.');
        if (res.status === 409) setStep(0); // conflict: back to date selection
        return;
      }
      setBooking(data);
      setStep(3);
    } catch {
      setError('Could not reach the booking service — is the API server running?');
    } finally {
      setBusy(false);
    }
  }

  async function pay() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: booking.code })
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Payment failed to start.'); return; }
      if (data.url) { window.location.href = data.url; return; } // Stripe Checkout
      if (data.paid) setStep(4); // demo mode auto-confirm
    } catch {
      setError('Could not reach the payment service.');
    } finally {
      setBusy(false);
    }
  }

  const canNext = step === 0
    ? form.checkIn && form.checkOut && new Date(form.checkOut) > new Date(form.checkIn)
      && !(avail && avail !== 'checking' && !avail.available)
    : form.name && /\S+@\S+\.\S+/.test(form.email);

  return (
    <main className="section" style={{ paddingTop: 160, minHeight: '90vh' }}>
      <div className="container">
        <Reveal>
          <p className="eyebrow">Reserve</p>
          <h1 className="section-title">Book your stay</h1>
          <p className="section-sub">Secure card payment via Stripe. Free cancellation up to 7 days before arrival.</p>
        </Reveal>
        <div style={{ height: 44 }} />
        <div className="booking-panel">
          <div className="steps">
            {[0, 1, 2, 3].map(i => <div key={i} className={`step-dot ${step >= i ? 'on' : ''}`} />)}
          </div>

          {error && (
            <div style={{ border: '1px solid #b4543f', background: 'rgba(180,84,63,0.12)', color: '#e8a795', borderRadius: 12, padding: '12px 16px', marginBottom: 20, fontSize: 14 }}>
              {error}
            </div>
          )}

          {step === 0 && (
            <>
              <div className="field">
                <label>Stay or venue</label>
                <div className="stay-options">
                  {BOOKABLE.map(b => (
                    <button
                      type="button" key={b.id}
                      className={`stay-option ${form.room === b.id ? 'on' : ''}`}
                      onClick={() => { setError(null); setForm(f => ({ ...f, room: b.id })); }}
                    >
                      <span className="stay-option-name">{b.name}</span>
                      <span className="stay-option-price">{format(b.price)} <em>/ {b.unit}</em></span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="date-range">
                <div className="date-cell">
                  <label>Check-in</label>
                  <input type="date" min={today} value={form.checkIn}
                    onChange={e => {
                      const v = e.target.value;
                      setError(null);
                      setForm(f => ({ ...f, checkIn: v, checkOut: f.checkOut && f.checkOut <= v ? nextDay(v) : f.checkOut }));
                    }} />
                  <span className="date-hint">from 2:00 PM</span>
                </div>
                <div className="date-arrow" aria-hidden="true">
                  <span className="date-nights">{form.checkIn && form.checkOut ? `${nights} ${sel.unit === 'night' ? 'night' : 'day'}${nights > 1 ? 's' : ''}` : ''}</span>
                  →
                </div>
                <div className="date-cell">
                  <label>Check-out</label>
                  <input type="date" min={form.checkIn ? nextDay(form.checkIn) : today} value={form.checkOut} onChange={set('checkOut')} />
                  <span className="date-hint">by 12:00 NN</span>
                </div>
              </div>

              <div className="field">
                <label>Guests</label>
                <div className="guest-stepper">
                  <button type="button" aria-label="Fewer guests" disabled={form.guests <= 1}
                    onClick={() => setForm(f => ({ ...f, guests: Math.max(1, +f.guests - 1) }))}>−</button>
                  <span>{form.guests} <em>guest{form.guests > 1 ? 's' : ''}</em></span>
                  <button type="button" aria-label="More guests" disabled={form.guests >= 100}
                    onClick={() => setForm(f => ({ ...f, guests: Math.min(100, +f.guests + 1) }))}>+</button>
                </div>
              </div>

              <div className={`avail-bar ${avail && avail !== 'checking' ? (avail.available ? 'ok' : 'bad') : ''}`}>
                {avail === 'checking' && <span>Checking availability…</span>}
                {avail && avail !== 'checking' && (avail.available
                  ? <span>✓ Available — estimated {format(total)} for {sel.unit === 'person' ? `${form.guests} pax` : `${nights} ${sel.unit}(s)`}</span>
                  : <span>✗ Already booked {avail.bookedFrom} → {avail.bookedTo}. Try other dates.</span>)}
                {!avail && form.checkIn && form.checkOut && <span>Estimated {format(total)} for {sel.unit === 'person' ? `${form.guests} pax` : `${nights} ${sel.unit}(s)`}</span>}
                {!avail && !(form.checkIn && form.checkOut) && <span>Pick your dates to see the total</span>}
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <div className="field"><label>Full name</label><input value={form.name} onChange={set('name')} placeholder="Juan Dela Cruz" /></div>
              <div className="field"><label>Email</label><input type="email" value={form.email} onChange={set('email')} placeholder="you@email.com" /></div>
              <div className="field"><label>Phone</label><input value={form.phone} onChange={set('phone')} placeholder="+63 9xx xxx xxxx" /></div>
              <div className="field"><label>Special requests</label><textarea rows="3" value={form.requests} onChange={set('requests')} placeholder="Anniversary setup, airport transfer…" /></div>
            </>
          )}

          {step === 2 && (
            <div>
              <h3 style={{ marginBottom: 18 }}>Review your reservation</h3>
              <p style={{ color: 'var(--ink-dim)' }}>{sel.name}<br />
                {form.checkIn} → {form.checkOut} · {form.guests} guest(s)<br />
                {form.name} · {form.email}</p>
              <div style={{ marginTop: 22, paddingTop: 22, borderTop: '1px solid var(--line)' }}>
                <span className="price" style={{ fontSize: 28 }}>{format(total)}</span>
                <span style={{ color: 'var(--ink-dim)', marginLeft: 10, fontSize: 13 }}>
                  estimated total · {sel.unit === 'person' ? `${form.guests} pax` : `${nights} ${sel.unit}(s)`}
                </span>
              </div>
            </div>
          )}

          {step === 3 && booking && (
            <div style={{ textAlign: 'center', padding: '10px 0' }}>
              <p className="eyebrow">Reservation held</p>
              <div className="confirm-code">{booking.code}</div>
              <p style={{ color: 'var(--ink-dim)', margin: '18px 0 26px' }}>
                Your dates are reserved{booking.total ? ` — total ${format(booking.total)}` : ''}. Complete payment to confirm.
              </p>
              <button className="btn gold" disabled={busy} onClick={pay}>
                {busy ? 'Starting payment…' : 'Pay with card · Stripe'}
              </button>
            </div>
          )}

          {step === 4 && booking && (
            <div style={{ padding: '10px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <p className="eyebrow">Payment received — booking confirmed</p>
                <div className="confirm-code">{booking.code}</div>
                <p style={{ color: 'var(--ink-dim)', margin: '18px 0 26px' }}>
                  Salamat! Show your code at check-in. Here's a preview of your receipt:
                </p>
              </div>
              <div className="email-preview">
                <div className="email-head">
                  <span>From: Solmara Resort &amp; Villas &lt;reservations@solmararesort.ph&gt;</span>
                  <span>To: {form.email || 'you'}</span>
                  <span>Subject: Your Solmara reservation {booking.code} is confirmed 🌙</span>
                </div>
                <div className="email-body">
                  <p>Magandang araw{form.name ? `, ${form.name.split(' ')[0]}` : ''}!</p>
                  <p>Your stay is confirmed. We can't wait to welcome you to the cove.</p>
                  <p>
                    <b>{sel.name}</b><br />
                    {form.checkIn && <>Check-in {form.checkIn} from 2:00 PM · Check-out {form.checkOut} by 12:00 NN<br /></>}
                    {form.guests} guest(s) · Reference <b>{booking.code}</b>
                    {booking.total ? <><br />Paid: {format(booking.total)}</> : null}
                  </p>
                  <p>Need anything before you arrive? Reply to this email or ask Selene, our AI concierge, on the website.</p>
                  <p>— The Solmara team</p>
                </div>
              </div>
              <p style={{ color: 'var(--ink-dim)', fontSize: 12, textAlign: 'center', marginTop: 14 }}>
                Demo note: no real email is sent — this is the receipt template. Look up this booking anytime on the <a href="#/lookup" style={{ color: 'var(--gold)' }}>My Booking</a> page.
              </p>
            </div>
          )}

          {step < 3 && (
            <div style={{ display: 'flex', gap: 14, marginTop: 10 }}>
              {step > 0 && <button className="btn ghost" onClick={() => setStep(s => s - 1)}>Back</button>}
              {step < 2 && <button className="btn gold" disabled={!canNext} style={{ opacity: canNext ? 1 : 0.4 }} onClick={() => setStep(s => s + 1)}>Continue</button>}
              {step === 2 && <button className="btn gold" disabled={busy} onClick={reserve}>{busy ? 'Reserving…' : 'Reserve & continue to payment'}</button>}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

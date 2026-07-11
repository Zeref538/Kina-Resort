import { useEffect, useState } from 'react';
import { useCurrency } from '../context/Currency.jsx';

const STATUS_COLORS = {
  confirmed: '#8fc78f',
  pending_payment: 'var(--gold)',
  expired: '#a49c8e',
  cancelled: '#e8a795'
};

export default function Admin() {
  const { format } = useCurrency();
  const [rows, setRows] = useState(null);
  const [error, setError] = useState(null);
  const [adminKey, setAdminKey] = useState('');
  const headers = adminKey ? { 'x-admin-key': adminKey } : {};

  async function load(key = adminKey) {
    setError(null);
    try {
      const res = await fetch('/api/admin/bookings', { headers: key ? { 'x-admin-key': key } : {} });
      if (res.status === 401) { setError('Unauthorized — enter the admin key.'); setRows(null); return; }
      setRows(await res.json());
    } catch {
      setError('Could not reach the API server.');
    }
  }

  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function cancel(code) {
    if (!window.confirm(`Cancel booking ${code}? This releases its dates.`)) return;
    const res = await fetch(`/api/admin/bookings/${code}/cancel`, { method: 'POST', headers });
    if (res.ok) load();
    else setError('Cancel failed.');
  }

  return (
    <main className="section" style={{ paddingTop: 160, minHeight: '85vh' }}>
      <div className="container">
        <p className="eyebrow">Back office</p>
        <h1 className="section-title">Bookings</h1>
        <div style={{ height: 26 }} />

        {error && (
          <div style={{ marginBottom: 20, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ color: '#e8a795', fontSize: 14 }}>{error}</span>
            {error.includes('Unauthorized') && (
              <>
                <input
                  type="password" placeholder="Admin key" value={adminKey} onChange={e => setAdminKey(e.target.value)}
                  style={{ background: 'var(--bg-card)', border: '1px solid var(--line)', borderRadius: 10, padding: '10px 14px', color: 'var(--ink)' }}
                />
                <button className="btn ghost" onClick={() => load()}>Unlock</button>
              </>
            )}
          </div>
        )}

        {rows && rows.length === 0 && <p style={{ color: 'var(--ink-dim)' }}>No bookings yet.</p>}

        {rows && rows.length > 0 && (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr><th>Code</th><th>Stay</th><th>Dates</th><th>Guest</th><th>Total</th><th>Status</th><th></th></tr>
              </thead>
              <tbody>
                {rows.map(b => (
                  <tr key={b.code}>
                    <td style={{ fontFamily: 'var(--serif)', letterSpacing: '0.06em' }}>{b.code}</td>
                    <td>{b.roomName}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{b.checkIn} → {b.checkOut}</td>
                    <td>{b.name}<br /><span style={{ color: 'var(--ink-dim)', fontSize: 12 }}>{b.email}</span></td>
                    <td style={{ color: 'var(--gold)' }}>{format(b.total)}</td>
                    <td><span style={{ color: STATUS_COLORS[b.status] ?? 'var(--ink-dim)', fontSize: 13 }}>● {b.status.replace('_', ' ')}</span></td>
                    <td>
                      {['confirmed', 'pending_payment'].includes(b.status) && (
                        <button className="btn ghost" style={{ padding: '8px 16px', fontSize: 11 }} onClick={() => cancel(b.code)}>Cancel</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}

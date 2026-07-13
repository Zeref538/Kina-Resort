import { useEffect, useRef, useState } from 'react';

// Selene's mark — a crescent with a star, optically centered in its viewBox
function SeleneIcon({ size = 26, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ display: 'block' }}>
      <g transform="translate(0.7 0.4)">
        <path
          d="M19.2 13.9A8.4 8.4 0 0 1 9.4 4.1a.55.55 0 0 0-.75-.62 9.3 9.3 0 1 0 11.17 11.17.55.55 0 0 0-.62-.75Z"
          fill={color}
        />
        <path
          d="M16.9 3.1l.62 1.78 1.78.62-1.78.62-.62 1.78-.62-1.78-1.78-.62 1.78-.62.62-1.78Z"
          fill={color}
        />
      </g>
    </svg>
  );
}

const SUGGESTIONS = {
  concierge: ['How much is the day pass?', 'Do villas include breakfast?', 'What is the cancellation policy?', 'Can we host a wedding?'],
  itinerary: ['Plan a 2-day couples getaway', 'Family day trip with kids', 'One-day barkada pool day', 'Weekend wedding scouting visit']
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState('concierge');
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [msgs, setMsgs] = useState([
    { role: 'assistant', content: 'Magandang araw! I\'m Selene, Solmara\'s AI concierge. Ask me about suites, rates, events, or switch to Itinerary mode and I\'ll plan your stay.' }
  ]);
  const bodyRef = useRef(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, open]);

  async function send(text) {
    const q = (text ?? input).trim();
    if (!q || busy) return;
    setInput('');
    const next = [...msgs, { role: 'user', content: q }];
    setMsgs(next);
    setBusy(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode, messages: next.slice(-8) })
      });
      const data = await res.json();
      setMsgs(m => [...m, { role: 'assistant', content: data.reply ?? 'Sorry — I had trouble answering that.' }]);
    } catch {
      setMsgs(m => [...m, { role: 'assistant', content: 'I can\'t reach the concierge service right now. Please make sure the API server is running.' }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {open && (
        <div className="chat-panel">
          <div className="chat-head">
            <div className="chat-avatar"><SeleneIcon size={20} /></div>
            <div>
              <h4>Selene — AI Concierge</h4>
              <p>Answers grounded in Solmara's own guide</p>
            </div>
            <span className="chat-status" title="Online">●</span>
          </div>
          <div className="chat-modes">
            <button className={`chat-mode ${mode === 'concierge' ? 'on' : ''}`} onClick={() => setMode('concierge')}>Concierge</button>
            <button className={`chat-mode ${mode === 'itinerary' ? 'on' : ''}`} onClick={() => setMode('itinerary')}>Itinerary builder</button>
          </div>
          <div className="chat-body" ref={bodyRef}>
            {msgs.map((m, i) => (
              <div key={i} className={`msg ${m.role === 'user' ? 'user' : 'bot'}`}>{m.content}</div>
            ))}
            {busy && <div className="msg bot typing">Selene is thinking…</div>}
          </div>
          <div className="chat-suggest">
            {SUGGESTIONS[mode].map(s => (
              <button key={s} onClick={() => send(s)}>{s}</button>
            ))}
          </div>
          <div className="chat-input">
            <input
              value={input}
              placeholder={mode === 'concierge' ? 'Ask about Solmara…' : 'Describe your trip…'}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
            />
            <button onClick={() => send()} aria-label="Send">➤</button>
          </div>
        </div>
      )}
      <button className={`chat-fab ${open ? 'open' : ''}`} onClick={() => setOpen(o => !o)} aria-label="AI concierge">
        {open
          ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ display: 'block' }}><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
          : <SeleneIcon />}
      </button>
    </>
  );
}

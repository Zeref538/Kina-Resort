import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useCurrency } from '../context/Currency.jsx';

const LINKS = [
  ['/', 'Home'],
  ['/suites', 'Suites & Villas'],
  ['/gallery', 'Gallery'],
  ['/events', 'Events & Packages'],
  ['/guests', 'Guests & FAQ']
];

function SunIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ display: 'block' }}>
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ display: 'block' }}>
      <path d="M19.6 14.2A7.8 7.8 0 0 1 9.8 4.4a8.2 8.2 0 1 0 9.8 9.8Z"
        stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { currency, toggle } = useCurrency();
  const [theme, setTheme] = useState(() => localStorage.getItem('solmara-theme') || 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('solmara-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <Link to="/" className="nav-logo">SOL<span>MARA</span></Link>
        <nav className={`nav-links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
          ))}
          <button className="currency-toggle" onClick={(e) => { e.stopPropagation(); toggle(); }}>
            {currency} ⇄
          </button>
          <button
            className="currency-toggle"
            aria-label="Toggle light/dark theme"
            onClick={(e) => { e.stopPropagation(); setTheme(t => (t === 'dark' ? 'light' : 'dark')); }}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <Link to="/booking" className="nav-cta">Reserve</Link>
        </nav>
        <button className="nav-burger" onClick={() => setOpen(o => !o)} aria-label="Menu">☰</button>
      </div>
    </header>
  );
}

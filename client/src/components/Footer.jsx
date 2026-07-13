import { Link } from 'react-router-dom';
import { RESORT } from '../data.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>Solmara Resort &amp; Villas</h4>
            <p>{RESORT.tagline}. Villas, gardens, and a pool that holds the last light of the day.</p>
            <p>{RESORT.address}</p>
          </div>
          <div>
            <h4>Visit</h4>
            <Link to="/suites">Suites &amp; Villas</Link>
            <Link to="/events">Events &amp; Packages</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/booking">Reserve a stay</Link>
            <Link to="/lookup">Find my booking</Link>
          </div>
          <div>
            <h4>Contact</h4>
            <p>{RESORT.phone}</p>
            <p>{RESORT.email}</p>
            <p>Check-in {RESORT.checkIn} · Check-out {RESORT.checkOut}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Solmara Resort &amp; Villas. A concept rebrand — portfolio project.</span>
          <span>Crafted with React, GSAP &amp; an AI concierge.</span>
        </div>
      </div>
    </footer>
  );
}

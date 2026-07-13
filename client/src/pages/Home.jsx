import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Reveal from '../components/Reveal.jsx';
import ScrollVelocity from '../components/ScrollVelocity.jsx';
import WeatherWidget from '../components/WeatherWidget.jsx';
import { ROOMS, PACKAGES, RESORT } from '../data.js';
import { useCurrency } from '../context/Currency.jsx';

export default function Home() {
  const heroRef = useRef(null);
  const { format } = useCurrency();

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero-bg', { scale: 1.2, duration: 2.2, ease: 'power2.out' })
      .from('.hero h1', { y: 70, opacity: 0, duration: 1.1 }, 0.3)
      .from('.hero p', { y: 30, opacity: 0, duration: 0.9 }, 0.7)
      .from('.hero-actions', { y: 20, opacity: 0, duration: 0.8 }, 0.95);
  }, { scope: heroRef });

  return (
    <main>
      <section className="hero" ref={heroRef}>
        <div className="hero-bg" style={{ backgroundImage: "url('/images/web/hero-pool.jpg')" }} />
        <div className="container hero-content">
          <p className="eyebrow">{RESORT.location}</p>
          <h1>Where the island slows <em>to your pace</em></h1>
          <p>{RESORT.tagline}. Private villas, an unhurried pool, gardens that hum at dusk — and a concierge that never sleeps.</p>
          <div className="hero-actions">
            <Link to="/booking" className="btn gold">Reserve a stay</Link>
            <Link to="/suites" className="btn ghost">Explore villas</Link>
          </div>
        </div>
      </section>

      <ScrollVelocity
        texts={[
          <>
            <em>Villas</em> · Infinity pool &amp; slide · <em>Selene dining</em> · Tropical gardens · <em>Grand Solmara Hall</em> · Water sports · <em>Day passes</em> ·{' '}
          </>
        ]}
        velocity={40}
        numCopies={8}
        parallaxClassName="parallax solmara-marquee"
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Today at the cove</p>
            <h2 className="section-title">Plan around the sky</h2>
          </Reveal>
          <Reveal><WeatherWidget /></Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <p className="eyebrow">Stay</p>
            <h2 className="section-title">Suites &amp; villas</h2>
            <p className="section-sub">Four ways to stay, from moonlit suites to open cottages by the water.</p>
          </Reveal>
          <div style={{ height: 48 }} />
          <Reveal className="grid cols-2">
            {ROOMS.map(r => (
              <Link to="/suites" className="card" key={r.id}>
                <div className="card-media" style={{ backgroundImage: `url('${r.img}')` }} />
                <div className="card-body">
                  <h3>{r.name}</h3>
                  <p>{r.desc}</p>
                  <div className="card-meta">
                    <span className="price">{format(r.price)} <small>/ {r.unit}</small></span>
                    <span style={{ color: 'var(--ink-dim)', fontSize: 13 }}>{r.capacity}</span>
                  </div>
                </div>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-soft)' }}>
        <div className="container">
          <Reveal>
            <p className="eyebrow">Experiences</p>
            <h2 className="section-title">Days built around water &amp; light</h2>
          </Reveal>
          <div style={{ height: 60 }} />
          <div className="feature-row">
            <Reveal className="feature-media"><img src="/images/web/pool-deck.jpg" alt="The Solmara pool and slide" loading="lazy" /></Reveal>
            <Reveal className="feature-copy">
              <h3>The pool that keeps the afternoon</h3>
              <p>A spacious pool with a long slide, shallows for the little ones, and loungers that follow the shade. Pool access is included with every stay — day visitors are welcome with the {format(1200)} Solmara Day Pass.</p>
            </Reveal>
          </div>
          <div className="feature-row flip">
            <Reveal className="feature-media"><img src="/images/web/pool-aerial.jpg" alt="Tropical gardens" loading="lazy" /></Reveal>
            <Reveal className="feature-copy">
              <h3>Gardens grown, not landscaped</h3>
              <p>Native palms and tropical greens thread through every path at Solmara. We keep them thriving with eco-friendly practices and hands from the local community.</p>
            </Reveal>
          </div>
          <div className="feature-row">
            <Reveal className="feature-media"><img src="/images/web/hall-wedding.jpg" alt="Grand Solmara Hall" loading="lazy" /></Reveal>
            <Reveal className="feature-copy">
              <h3>Celebrations up to a hundred</h3>
              <p>The Grand Solmara Hall hosts weddings, corporate retreats, and reunions for up to 100 guests, with the Garden Hall for more intimate gatherings.</p>
              <div style={{ marginTop: 24 }}><Link className="btn ghost" to="/events">Events &amp; packages</Link></div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <Reveal>
            <p className="eyebrow">Ready when you are</p>
            <h2 className="section-title">The cove is quiet. For now.</h2>
            <div style={{ display: 'flex', gap: 18, justifyContent: 'center', marginTop: 34, flexWrap: 'wrap' }}>
              <Link to="/booking" className="btn gold">Reserve a stay</Link>
              <Link to="/gallery" className="btn ghost">Take the tour</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

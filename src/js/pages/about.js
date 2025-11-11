import { getAuthState } from '../utils/state.js';

export async function AboutPage() {
  const authState = getAuthState();
  
  return `
    <div class="about-page-spacer"></div>
    <section class="about-hero">
      <div class="container">
        <h1>About Kina Resort</h1>
        <p class="about-subtitle">Experience tropical paradise with modern comfort</p>
      </div>
    </section>

    <section class="about-content">
      <div class="container">
        <h2>Our Story</h2>
        <p>Nestled along the pristine shores of the Island Province, Kina Resort has been welcoming guests to experience the perfect blend of tropical serenity and modern comfort since our founding. We believe that every guest deserves an authentic island experience that rejuvenates the soul while providing all the conveniences of contemporary living.</p>
      </div>
    </section>

    <section class="about-content">
      <div class="container">
        <h2>What you can expect at Kina Resort</h2>
        
        <div class="about-features">
          <div class="feature-item">
            <h3>🏊 Pool Access</h3>
            <p>Relax and refresh in our spacious pool with long slide</p>
          </div>
          <div class="feature-item">
            <h3>🏠 Garden View Cottages</h3>
            <p>Modern accommodations surrounded by tropical greenery</p>
          </div>
          <div class="feature-item">
            <h3>🌴 Tropical Gardens</h3>
            <p>Lush native palms and tropical vegetation throughout</p>
          </div>
          <div class="feature-item">
            <h3>🎉 Function Halls</h3>
            <p>Perfect venues for events and celebrations up to 100 guests</p>
          </div>
        </div>
      </div>
    </section>

    <section class="about-content">
      <div class="container">
        <h2>Guest Experience</h2>
        <p>We believe that exceptional hospitality is about creating moments that matter. From the moment you arrive, our dedicated team is committed to ensuring your stay exceeds expectations.</p>
      </div>
    </section>

    <section class="about-content">
      <div class="container">
        <h2>Our Commitment to Sustainability</h2>
        <p>Kina Resort is committed to preserving the natural beauty of our island home. We implement eco-friendly practices throughout our operations and work closely with local communities to ensure sustainable tourism.</p>
      </div>
    </section>

    <section class="about-content">
      <div class="container">
        <h2>Plan Your Visit</h2>
        <p>Ready to experience the magic of Kina Resort? We're here to help you plan the perfect tropical getaway.</p>
        
        <div class="cta-buttons">
          ${!authState.isLoggedIn ? '<a class="btn primary" href="#/packages">Book Your Stay</a>' : '<a class="btn primary" href="#/packages">View Packages</a>'}
          <a class="btn hollow" href="#/weather">Check Weather</a>
        </div>
      </div>
    </section>

    <style>
      .about-page-spacer {
        height: 100px;
        width: 100%;
        background: transparent;
      }
      
      .about-hero {
        padding: 80px 20px 60px 20px;
        margin-top: 0;
        text-align: center;
        background: linear-gradient(to bottom, #ffffff 0%, #f8f9fa 100%);
        position: relative;
        overflow: hidden;
      }
      
      .about-hero::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: linear-gradient(90deg, 
          rgba(14, 165, 233, 0.8) 0%, 
          rgba(255, 215, 0, 0.8) 50%, 
          rgba(14, 165, 233, 0.8) 100%);
        animation: shimmer 3s ease-in-out infinite;
      }
      
      @keyframes shimmer {
        0%, 100% { opacity: 0.6; }
        50% { opacity: 1; }
      }

      .about-hero .container {
        max-width: 900px;
        margin: 0 auto;
        position: relative;
        z-index: 1;
      }

      .about-hero h1 {
        font-size: clamp(42px, 7vw, 64px);
        font-weight: 800;
        font-family: 'Outfit', sans-serif;
        letter-spacing: -0.03em;
        margin: 0 0 24px 0;
        background: linear-gradient(135deg, #1a1a1a 0%, #0ea5e9 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        position: relative;
        display: inline-block;
      }

      .about-hero h1::after {
        content: '';
        position: absolute;
        bottom: -12px;
        left: 50%;
        transform: translateX(-50%);
        width: 120px;
        height: 4px;
        background: linear-gradient(90deg, #0ea5e9 0%, rgba(14, 165, 233, 0.3) 100%);
        border-radius: 2px;
      }

      .about-subtitle {
        font-size: clamp(18px, 2.5vw, 22px);
        margin: 0;
        font-family: 'Inter', sans-serif;
        color: #64748b;
        font-weight: 400;
        line-height: 1.6;
      }

      .about-content {
        padding: 60px 20px;
        margin-bottom: 0;
        background: #ffffff;
        position: relative;
        z-index: 1;
      }
      
      .about-content:nth-child(even) {
        background: linear-gradient(to bottom, #f8f9fa 0%, #ffffff 100%);
      }

      .about-content .container {
        max-width: 900px;
        margin: 0 auto;
        padding: 0;
      }

      .about-content h2 {
        font-size: clamp(28px, 4vw, 36px);
        font-weight: 700;
        font-family: 'Outfit', sans-serif;
        letter-spacing: -0.02em;
        margin: 0 0 24px 0;
        color: #1a1a1a;
        position: relative;
        display: block;
        text-align: left;
        width: 100%;
        padding-bottom: 16px;
      }

      .about-content h2::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 80px;
        height: 4px;
        background: linear-gradient(90deg, #0ea5e9 0%, rgba(14, 165, 233, 0.3) 100%);
        border-radius: 2px;
      }

      .about-content p {
        font-size: 18px;
        line-height: 1.8;
        margin: 0 0 32px 0;
        color: #475569;
        text-align: left;
        font-family: 'Inter', sans-serif;
        font-weight: 400;
      }

      .about-features {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 24px;
        margin: 40px 0;
      }

      .feature-item {
        background: linear-gradient(to bottom, #ffffff 0%, #f8f9fa 100%);
        padding: 32px 24px;
        border-radius: 20px;
        border: 2px solid rgba(14, 165, 233, 0.1);
        text-align: left;
        box-shadow: 0 4px 16px rgba(14, 165, 233, 0.08), 
                    0 2px 8px rgba(0, 0, 0, 0.04);
        transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        position: relative;
        overflow: hidden;
      }
      
      .feature-item::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 4px;
        height: 100%;
        background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      .feature-item:hover {
        transform: translateY(-6px);
        box-shadow: 0 8px 32px rgba(14, 165, 233, 0.15), 
                    0 4px 16px rgba(0, 0, 0, 0.08);
        border-color: rgba(14, 165, 233, 0.3);
      }
      
      .feature-item:hover::before {
        opacity: 1;
      }

      .feature-item h3 {
        font-size: 20px;
        font-weight: 700;
        font-family: 'Outfit', sans-serif;
        margin: 0 0 12px 0;
        color: #1a1a1a;
        letter-spacing: -0.01em;
      }

      .feature-item p {
        margin: 0;
        color: #64748b;
        font-size: 15px;
        line-height: 1.6;
        font-family: 'Inter', sans-serif;
      }

      .cta-buttons {
        display: flex;
        gap: 16px;
        justify-content: center;
        margin: 40px 0 20px 0;
        flex-wrap: wrap;
      }

      .cta-buttons .btn {
        min-width: 180px;
        padding: 16px 32px;
        font-size: 16px;
        font-weight: 600;
        font-family: 'Inter', sans-serif;
        border-radius: 12px;
        transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      }
      
      .cta-buttons .btn.primary {
        background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
        color: #ffffff;
        box-shadow: 0 6px 20px rgba(14, 165, 233, 0.3);
      }
      
      .cta-buttons .btn.primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 28px rgba(14, 165, 233, 0.4);
      }
      
      .cta-buttons .btn.hollow {
        background: transparent;
        border: 2px solid #0ea5e9;
        color: #0ea5e9;
      }
      
      .cta-buttons .btn.hollow:hover {
        background: rgba(14, 165, 233, 0.05);
        transform: translateY(-2px);
      }

      @media (max-width: 768px) {
        .about-page-spacer {
          height: 100px;
        }
        
        .about-hero {
          padding: 60px 15px 40px 15px;
        }

        .about-content {
          padding: 40px 15px;
        }
        
        .about-content h2 {
          font-size: clamp(24px, 5vw, 32px);
        }
        
        .about-content p {
          font-size: 16px;
          line-height: 1.7;
        }

        .about-features {
          grid-template-columns: 1fr;
          gap: 20px;
          margin: 32px 0;
        }
        
        .feature-item {
          padding: 24px 20px;
        }

        .cta-buttons {
          flex-direction: column;
          align-items: stretch;
          gap: 12px;
        }

        .cta-buttons .btn {
          width: 100%;
          max-width: 100%;
        }
      }
    </style>
  `;
}

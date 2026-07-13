// Solmara Resort & Villas — content rebranded from the original Kina Resort data
export const RESORT = {
  name: 'Solmara Resort & Villas',
  short: 'Solmara',
  tagline: 'A private cove of modern luxury',
  location: 'Isla Solmara, Island Province, Philippines',
  address: 'Barangay Coastline, Island Province, Philippines',
  phone: '+63 917 555 0188',
  email: 'reservations@solmararesort.ph',
  checkIn: '2:00 PM',
  checkOut: '12:00 NN'
};

export const USD_RATE = 58; // ₱ per $1 for the currency toggle

export const ROOMS = [
  {
    id: 'moonlit-suite',
    name: 'The Moonstone Signature Suite',
    price: 6500,
    unit: 'night',
    img: '/images/web/suite.jpg',
    capacity: '2–3 guests',
    desc: 'Our signature stay — a serene suite of soft linen and stone, opening to private garden views, with a rainfall bath and champagne breakfast for two.',
    amenities: ['King bed', 'Garden view', 'Rainfall shower', 'Breakfast included', 'Air-conditioned', 'Wi-Fi']
  },
  {
    id: 'veranda-villa',
    name: 'Villa Céleste',
    price: 7500,
    unit: 'night',
    img: '/images/web/villa.jpg',
    capacity: '2 guests',
    desc: 'An intimate hideaway villa cocooned in palms, with a private veranda for unhurried mornings and turndown service under the stars.',
    amenities: ['Private veranda', 'Tropical garden setting', 'Breakfast included', 'Mini bar', 'Wi-Fi']
  },
  {
    id: 'family-pavilion',
    name: 'The Grand Family Pavilion',
    price: 9500,
    unit: 'day',
    img: '/images/web/pavilion.jpg',
    capacity: 'Up to 8 guests',
    desc: 'A generous open-air pavilion by the pool for families and barkadas, with dining space and loungers.',
    amenities: ['Poolside', 'Dining area', 'Loungers', 'Electric outlets']
  },
  {
    id: 'cove-cottage',
    name: 'The Cove Cabana',
    price: 7500,
    unit: 'day',
    img: '/images/web/cottage.jpg',
    capacity: 'Up to 6 guests',
    desc: 'Breezy open cottage steps from the water slide and pool deck — the classic day-trip base camp.',
    amenities: ['Poolside', 'Shaded seating', 'Table for six']
  }
];

export const PACKAGES = [
  { id: 'day-pass', name: 'Solmara Day Pass', price: 1200, unit: 'person', img: '/images/web/pool-day.jpg', desc: 'Full access to the pool, slide, gardens, and facilities from 8 AM to 6 PM.' },
  { id: 'water-sports', name: 'Water Sports', price: 800, unit: 'hour', img: '/images/web/kayak.jpg', desc: 'Kayaks, paddleboards, and snorkeling gear with a briefing from our cove crew.' },
  { id: 'dining', name: 'Gourmet Dining', price: null, unit: null, img: '/images/web/dining.jpg', desc: 'Seafood-forward menus and tropical cocktails at Selene, our garden restaurant.' },
  { id: 'grand-hall', name: 'The Grand Solmara Hall', price: 15000, unit: 'day', img: '/images/web/hall-wedding.jpg', desc: 'Our signature function hall for weddings and celebrations of up to 100 guests.' },
  { id: 'garden-hall', name: 'Garden Function Hall', price: 10000, unit: 'day', img: '/images/web/corporate.jpg', desc: 'An intimate hall opening to the tropical gardens — ideal for corporate offsites and reunions.' }
];

export const EVENTS = [
  { id: 'weddings', name: 'Weddings at the Cove', img: '/images/web/wedding.jpg', desc: 'Ceremony in the gardens, reception in the Grand Solmara Hall. Packages from ₱120,000 for 50 guests, with coordination, styling, and menu tasting included.' },
  { id: 'corporate', name: 'Corporate Retreats', img: '/images/web/corporate.jpg', desc: 'Full-day hall rental, team-building by the pool, and set lunch menus. From ₱2,500 per head, minimum 20 pax.' },
  { id: 'celebrations', name: 'Birthdays & Reunions', img: '/images/web/party.jpg', desc: 'Pavilion or hall setups with lechon carving station, sound system, and dedicated staff. From ₱35,000.' }
];

export const GALLERY = [
  { src: '/images/web/hero-pool.jpg', label: 'The pool above the cove' },
  { src: '/images/web/pool-aerial.jpg', label: 'Gardens around the shallows' },
  { src: '/images/web/pool-deck.jpg', label: 'Evening on the deck' },
  { src: '/images/web/suite.jpg', label: 'The Moonstone Signature Suite' },
  { src: '/images/web/villa.jpg', label: 'Villa Céleste' },
  { src: '/images/web/pavilion.jpg', label: 'Family Pavilion at dusk' },
  { src: '/images/web/cottage.jpg', label: 'The Cove Cabana' },
  { src: '/images/web/kayak.jpg', label: 'Snorkeling the house reef' },
  { src: '/images/web/pool-day.jpg', label: 'Loungers at noon' },
  { src: '/images/web/hall-wedding.jpg', label: 'Grand Solmara Hall' },
  { src: '/images/web/beach.jpg', label: 'The cove from above' },
  { src: '/images/web/garden.jpg', label: 'Arriving at Isla Solmara' }
];

export const REVIEWS = [
  { name: 'Mara S.', origin: 'Quezon City', rating: 5, text: 'The villa veranda alone is worth the trip. Staff remembered our names by day two. We booked our anniversary here again before checking out.' },
  { name: 'Daniel & Ivy', origin: 'Cebu', rating: 5, text: 'We had our wedding at the Grand Hall — the garden ceremony transition was seamless and the coordination team handled everything.' },
  { name: 'Kevin R.', origin: 'Manila', rating: 4, text: 'Day pass is great value. Pool is spotless, the slide had zero queues on a weekday. Food at Selene took a while at lunch peak, but worth it.' },
  { name: 'Alessandra T.', origin: 'Davao', rating: 5, text: 'Quietest resort we have tried in the province. The AI concierge on the site actually answered our questions about cottages before we even called.' }
];

export const FAQ = [
  { q: 'What time is check-in and check-out?', a: 'Check-in starts at 2:00 PM and check-out is at 12:00 NN. Early check-in and late check-out are subject to availability — message the concierge to request.' },
  { q: 'Do room rates include breakfast?', a: 'Yes — The Moonstone Signature Suite and Villa Céleste both include daily breakfast for two at Selene.' },
  { q: 'How much is the day pass?', a: 'The Solmara Day Pass is ₱1,200 per person and covers pool, slide, gardens, and facilities from 8 AM to 6 PM.' },
  { q: 'Can we bring our own food?', a: 'Outside food is allowed in open cottages and pavilions for a corkage-free picnic setup, except for events in the function halls where catering is arranged with us.' },
  { q: 'Is the resort pet-friendly?', a: 'Small pets on a leash are welcome in garden areas and open cottages. Pets are not allowed in the pool or suites.' },
  { q: 'How do I pay and what is the cancellation policy?', a: 'We take GCash, bank transfer, and major cards. A 50% deposit confirms the booking; free cancellation up to 7 days before arrival, 50% refund up to 48 hours before.' },
  { q: 'Do you host weddings and corporate events?', a: 'Yes — the Grand Solmara Hall seats up to 100 guests (₱15,000/day) and the Garden Hall suits smaller functions (₱10,000/day). Wedding packages start at ₱120,000.' }
];

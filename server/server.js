import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { answer, hasAzure } from './rag.js';

const app = express();
app.use(cors());

// Stripe webhook must read the raw body for signature verification,
// so it is registered before the JSON parser.
app.post('/api/stripe/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET) return res.status(400).send('webhook not configured');
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, req.headers['stripe-signature'], process.env.STRIPE_WEBHOOK_SECRET);
  } catch (e) {
    return res.status(400).send(`Webhook signature verification failed: ${e.message}`);
  }
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const all = loadBookings();
    const booking = all.find(b => b.code === session.metadata?.bookingCode);
    if (booking && booking.status !== 'confirmed') {
      booking.status = 'confirmed';
      booking.paidAt = new Date().toISOString();
      booking.paymentMethod = 'stripe';
      saveBookings(all);
      console.log(`Webhook confirmed booking ${booking.code}`);
    }
  }
  res.json({ received: true });
});

app.use(express.json());

const DATA_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings.json');

app.get('/api/health', (_req, res) => res.json({ ok: true, ai: hasAzure() ? 'azure' : 'demo' }));

// ---- AI concierge (RAG + live availability tool) ----
const ROOM_KEYWORDS = [
  ['moonlit-suite', /moonlit|suite|room\b/i],
  ['veranda-villa', /villa|veranda/i],
  ['family-pavilion', /pavilion|family cottage/i],
  ['cove-cottage', /cottage|cabana/i],
  ['grand-hall', /grand.*hall|wedding hall/i],
  ['garden-hall', /garden hall/i]
];
const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };

// Extract a room + date range from a question like
// "is the villa free aug 1 to 4?" or "moonlit suite 2026-08-01 to 2026-08-04"
function parseStayQuery(text) {
  const room = ROOM_KEYWORDS.find(([, re]) => re.test(text))?.[0];
  if (!room) return null;

  const dates = [];
  const iso = text.match(/\d{4}-\d{2}-\d{2}/g);
  if (iso) dates.push(...iso);

  if (dates.length < 2) {
    // "aug 1 to 4", "august 1 - august 4", "aug 1-4"
    const m = text.match(/([a-z]{3,9})\.?\s+(\d{1,2})\s*(?:to|until|-|–|through)\s*(?:([a-z]{3,9})\.?\s+)?(\d{1,2})/i);
    if (m) {
      const mo1 = MONTHS[m[1].slice(0, 3).toLowerCase()];
      const mo2 = m[3] ? MONTHS[m[3].slice(0, 3).toLowerCase()] : mo1;
      if (mo1 != null && mo2 != null) {
        const now = new Date();
        let year = now.getFullYear();
        if (mo1 < now.getMonth()) year += 1; // assume next occurrence
        const fmt = (mo, d) => `${year}-${String(mo + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        dates.length = 0;
        dates.push(fmt(mo1, +m[2]), fmt(mo2, +m[4]));
      }
    }
  }
  if (dates.length < 2 || !(dates[0] < dates[1])) return null;
  return { room, checkIn: dates[0], checkOut: dates[1] };
}

function liveAvailabilityContext(text) {
  const q = parseStayQuery(text);
  if (!q) return null;
  const item = PRICES[q.room];
  const conflict = findConflict(loadBookings(), q);
  const nights = Math.round((new Date(q.checkOut) - new Date(q.checkIn)) / 86400000);
  const total = item.unit === 'person' ? item.price : item.price * nights;
  const label = item.name.startsWith('The ') ? item.name : `The ${item.name}`;
  return conflict
    ? `LIVE AVAILABILITY CHECK (real-time booking system): ${label} is NOT available ${q.checkIn} to ${q.checkOut} — it is already booked ${conflict.checkIn} to ${conflict.checkOut}. Suggest picking other dates or a different stay.`
    : `LIVE AVAILABILITY CHECK (real-time booking system): ${label} IS available ${q.checkIn} to ${q.checkOut} (${nights} ${item.unit}(s), estimated total ₱${total.toLocaleString()}). The guest can reserve it on the Booking page.`;
}

app.post('/api/chat', async (req, res) => {
  try {
    const { mode, messages } = req.body ?? {};
    if (!Array.isArray(messages) || !messages.length) {
      return res.status(400).json({ error: 'messages required' });
    }
    const lastUser = [...messages].reverse().find(m => m.role === 'user')?.content ?? '';
    const extraContext = liveAvailabilityContext(lastUser);
    res.json(await answer({ mode, messages, extraContext }));
  } catch (e) {
    console.error(e);
    res.status(500).json({ reply: 'Sorry — the concierge hit a snag. Please try again.' });
  }
});

// ---- Mock weather for the cove (mirrors the original Kina weather feature) ----
const CONDITIONS = [
  { c: 'Sunny', icon: '☀️', s: 'Perfect for the pool and water sports.' },
  { c: 'Partly cloudy', icon: '⛅', s: 'Great walking weather for the gardens.' },
  { c: 'Light showers', icon: '🌦️', s: 'Selene\'s tropical cocktails await indoors.' },
  { c: 'Clear evening', icon: '🌙', s: 'Sunset viewpoint highly recommended.' }
];
app.get('/api/weather', (_req, res) => {
  const seed = new Date().getDate();
  const pick = (i) => CONDITIONS[(seed + i) % CONDITIONS.length];
  const now = pick(0);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();
  res.json({
    location: 'Isla Solmara, Island Province, Philippines',
    current: { tempC: 28 + (seed % 4), condition: now.c, icon: now.icon },
    suggestion: now.s,
    nextDays: [1, 2, 3, 4].map(i => {
      const d = new Date(today); d.setDate(d.getDate() + i);
      return { d: days[d.getDay()], t: 27 + ((seed + i) % 5), c: pick(i).c };
    })
  });
});

// ---- Bookings: pricing, conflict detection, Stripe payment ----
import Stripe from 'stripe';
const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

// Server-side price list (₱) — client totals are never trusted
const PRICES = {
  'moonlit-suite':   { name: 'The Moonstone Signature Suite',  price: 6500,  unit: 'night' },
  'veranda-villa':   { name: 'Villa Céleste',         price: 7500,  unit: 'night' },
  'family-pavilion': { name: 'The Grand Family Pavilion', price: 9500, unit: 'day' },
  'cove-cottage':    { name: 'The Cove Cabana',     price: 7500,  unit: 'day' },
  'day-pass':        { name: 'Solmara Day Pass',       price: 1200,  unit: 'person' },
  'grand-hall':      { name: 'The Grand Solmara Hall', price: 15000, unit: 'day' },
  'garden-hall':     { name: 'Garden Function Hall',  price: 10000, unit: 'day' }
};

const HOLD_MINUTES = 15; // unpaid reservations release their dates after this

const saveBookings = (all) => fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(all, null, 2));

function loadBookings() {
  const all = fs.existsSync(BOOKINGS_FILE) ? JSON.parse(fs.readFileSync(BOOKINGS_FILE, 'utf8')) : [];
  const cutoff = Date.now() - HOLD_MINUTES * 60 * 1000;
  let changed = false;
  for (const b of all) {
    if (b.status === 'pending_payment' && new Date(b.createdAt).getTime() < cutoff) {
      b.status = 'expired';
      changed = true;
    }
  }
  if (changed) saveBookings(all);
  return all;
}

// [checkIn, checkOut) ranges overlap; checkout day equals next check-in day is fine
const overlaps = (aIn, aOut, bIn, bOut) => aIn < bOut && bIn < aOut;

// Day passes are per-person with no unit inventory; everything else is one unit per type
function findConflict(all, { room, checkIn, checkOut }) {
  if (room === 'day-pass') return null;
  return all.find(b =>
    b.room === room &&
    !['cancelled', 'expired'].includes(b.status) &&
    overlaps(checkIn, checkOut, b.checkIn, b.checkOut)
  ) ?? null;
}

function validateDates(checkIn, checkOut) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(checkIn ?? '') || !/^\d{4}-\d{2}-\d{2}$/.test(checkOut ?? '')) return 'checkIn and checkOut must be YYYY-MM-DD dates';
  if (checkOut <= checkIn) return 'checkOut must be after checkIn';
  const today = new Date().toISOString().slice(0, 10);
  if (checkIn < today) return 'checkIn cannot be in the past';
  return null;
}

app.get('/api/availability', (req, res) => {
  const { room, checkIn, checkOut } = req.query;
  if (!PRICES[room]) return res.status(400).json({ error: 'unknown room' });
  const dateError = validateDates(checkIn, checkOut);
  if (dateError) return res.status(400).json({ error: dateError });
  const conflict = findConflict(loadBookings(), { room, checkIn, checkOut });
  res.json({ available: !conflict, ...(conflict && { bookedFrom: conflict.checkIn, bookedTo: conflict.checkOut }) });
});

app.post('/api/booking', (req, res) => {
  const { room, checkIn, checkOut, guests, name, email, phone, requests } = req.body ?? {};
  const item = PRICES[room];
  if (!item) return res.status(400).json({ error: 'unknown room' });
  if (!name || !/\S+@\S+\.\S+/.test(email ?? '')) return res.status(400).json({ error: 'name and valid email are required' });
  const dateError = validateDates(checkIn, checkOut);
  if (dateError) return res.status(400).json({ error: dateError });
  const pax = Math.min(Math.max(parseInt(guests, 10) || 1, 1), 100);

  const all = loadBookings();
  const conflict = findConflict(all, { room, checkIn, checkOut });
  if (conflict) {
    return res.status(409).json({
      error: `${item.name} is already booked from ${conflict.checkIn} to ${conflict.checkOut}. Please pick different dates.`,
      bookedFrom: conflict.checkIn, bookedTo: conflict.checkOut
    });
  }

  const nights = Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000);
  const total = item.unit === 'person' ? item.price * pax : item.price * nights;
  const code = 'LUN-' + Math.random().toString(36).slice(2, 7).toUpperCase();
  all.push({
    code, room, roomName: item.name, checkIn, checkOut, guests: pax,
    name, email, phone, requests, total,
    status: 'pending_payment', createdAt: new Date().toISOString()
  });
  saveBookings(all);
  res.json({ code, total, status: 'pending_payment' });
});

// Create a Stripe Checkout session for a pending booking (demo-confirms without a key)
app.post('/api/checkout', async (req, res) => {
  const { code } = req.body ?? {};
  const all = loadBookings();
  const booking = all.find(b => b.code === code);
  if (!booking) return res.status(404).json({ error: 'booking not found' });
  if (booking.status === 'confirmed') return res.json({ paid: true, status: 'confirmed' });
  if (booking.status === 'expired') {
    return res.status(410).json({ error: `This reservation hold expired (holds last ${HOLD_MINUTES} minutes). Please book again.` });
  }
  if (booking.status === 'cancelled') return res.status(410).json({ error: 'This reservation was cancelled.' });

  if (!stripe) {
    booking.status = 'confirmed';
    booking.paidAt = new Date().toISOString();
    booking.paymentMethod = 'demo';
    saveBookings(all);
    return res.json({ demo: true, paid: true, status: 'confirmed' });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{
        quantity: 1,
        price_data: {
          currency: 'php',
          unit_amount: booking.total * 100, // centavos
          product_data: {
            name: `${booking.roomName} — ${booking.checkIn} to ${booking.checkOut}`,
            description: `Solmara Resort & Villas · ${booking.guests} guest(s) · Ref ${booking.code}`
          }
        }
      }],
      customer_email: booking.email,
      metadata: { bookingCode: booking.code },
      success_url: `${CLIENT_URL}/#/booking?code=${booking.code}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${CLIENT_URL}/#/booking?code=${booking.code}&cancelled=1`
    });
    booking.stripeSessionId = session.id;
    saveBookings(all);
    res.json({ url: session.url });
  } catch (e) {
    console.error('Stripe error:', e.message);
    res.status(502).json({ error: 'Payment provider error: ' + e.message });
  }
});

// Verify a Stripe session after redirect and confirm the booking
app.post('/api/checkout/confirm', async (req, res) => {
  const { code, sessionId } = req.body ?? {};
  const all = loadBookings();
  const booking = all.find(b => b.code === code);
  if (!booking) return res.status(404).json({ error: 'booking not found' });
  if (booking.status === 'confirmed') return res.json({ paid: true, status: 'confirmed' });
  if (!stripe) return res.status(400).json({ error: 'Stripe not configured' });
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.metadata?.bookingCode !== code) return res.status(400).json({ error: 'session does not match booking' });
    if (session.payment_status === 'paid') {
      booking.status = 'confirmed';
      booking.paidAt = new Date().toISOString();
      booking.paymentMethod = 'stripe';
      saveBookings(all);
      return res.json({ paid: true, status: 'confirmed' });
    }
    res.json({ paid: false, status: booking.status });
  } catch (e) {
    res.status(502).json({ error: 'Payment provider error: ' + e.message });
  }
});

// ---- Admin (protect with ADMIN_KEY in .env; open in local demo otherwise) ----
function adminGuard(req, res, next) {
  if (process.env.ADMIN_KEY && req.headers['x-admin-key'] !== process.env.ADMIN_KEY) {
    return res.status(401).json({ error: 'unauthorized' });
  }
  next();
}

app.get('/api/admin/bookings', adminGuard, (_req, res) => {
  res.json(loadBookings().sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
});

app.post('/api/admin/bookings/:code/cancel', adminGuard, (req, res) => {
  const all = loadBookings();
  const booking = all.find(b => b.code === req.params.code);
  if (!booking) return res.status(404).json({ error: 'booking not found' });
  booking.status = 'cancelled';
  booking.cancelledAt = new Date().toISOString();
  saveBookings(all);
  res.json({ code: booking.code, status: 'cancelled' });
});

app.get('/api/booking/:code', (req, res) => {
  const booking = loadBookings().find(b => b.code === req.params.code);
  if (!booking) return res.status(404).json({ error: 'booking not found' });
  const { name, email, phone, requests, ...pub } = booking;
  res.json(pub);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Solmara API on http://localhost:${PORT} — AI engine: ${hasAzure() ? 'Azure OpenAI' : 'offline demo mode'}`);
});

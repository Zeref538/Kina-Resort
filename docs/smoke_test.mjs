// Smoke test for the booking API and the concierge. Needs the server running in demo mode:
//   cd server && PORT=3101 node server.js
//   node docs/smoke_test.mjs http://localhost:3101
// Writes docs/smoke_results.json, which make_figures.py reads.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = process.argv[2] || 'http://localhost:3101';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const BOOKINGS = path.join(HERE, '..', 'server', 'data', 'bookings.json');

const day = n => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
const post = (p, body) => fetch(BASE + p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
const get = p => fetch(BASE + p);
const guest = { name: 'Test Guest', email: 'test@example.com', guests: 2 };

const results = [];
const check = (group, name, expected, got) =>
  results.push({ group, name, expected: String(expected), got: String(got), pass: String(expected) === String(got) });

// stay A: days 30..33 (3 nights, villa). Day numbers are relative to today, so the test never expires.
const A = { room: 'veranda-villa', checkIn: day(30), checkOut: day(33) };

let r = await (await get('/api/health')).json();
check('setup', 'server runs without AI keys (demo engine)', 'demo', r.ai);

r = await (await get(`/api/availability?room=${A.room}&checkIn=${A.checkIn}&checkOut=${A.checkOut}`)).json();
check('availability', 'empty calendar reports the villa as free', true, r.available);

let res = await post('/api/booking', { ...A, ...guest, total: 1 });
const booked = await res.json();
check('booking', 'valid booking is accepted', 200, res.status);
check('booking', 'confirmation code starts with SOL-', true, /^SOL-[A-Z0-9]{5}$/.test(booked.code));
check('booking', '3 nights of the villa total 22500 (7500 x 3), priced by the server (a client total of 1 is ignored)', 22500, booked.total);

res = await post('/api/booking', { ...A, ...guest, total: 1 });
check('conflicts', 'exact same dates are refused', 409, res.status);
res = await post('/api/booking', { room: A.room, checkIn: day(32), checkOut: day(35), ...guest });
check('conflicts', 'partial overlap (last night) is refused', 409, res.status);
res = await post('/api/booking', { room: A.room, checkIn: day(27), checkOut: day(31), ...guest });
check('conflicts', 'partial overlap (first night) is refused', 409, res.status);
res = await post('/api/booking', { room: A.room, checkIn: day(33), checkOut: day(35), ...guest });
check('conflicts', 'check-in on the previous guest\'s check-out day is allowed', 200, res.status);
res = await post('/api/booking', { ...A, room: 'moonlit-suite', ...guest });
check('conflicts', 'a different room on the same dates is allowed', 200, res.status);
for (let i = 0; i < 2; i++) res = await post('/api/booking', { room: 'day-pass', checkIn: day(40), checkOut: day(41), ...guest });
check('conflicts', 'day passes have no unit limit (second one on the same day is allowed)', 200, res.status);

res = await post('/api/booking', { room: A.room, checkIn: day(-3), checkOut: day(-1), ...guest });
check('validation', 'check-in in the past is refused', 400, res.status);
res = await post('/api/booking', { room: A.room, checkIn: day(60), checkOut: day(60), ...guest });
check('validation', 'check-out not after check-in is refused', 400, res.status);
res = await post('/api/booking', { room: A.room, checkIn: day(60), checkOut: day(61), ...guest, email: 'not-an-email' });
check('validation', 'invalid email is refused', 400, res.status);
res = await post('/api/booking', { room: 'penthouse', checkIn: day(60), checkOut: day(61), ...guest });
check('validation', 'unknown room is refused', 400, res.status);

res = await post('/api/checkout', { code: booked.code });
r = await res.json();
check('payment', 'demo checkout confirms a pending booking', 'confirmed', r.status);
res = await post('/api/checkout', { code: 'SOL-NOPE1' });
check('payment', 'checkout for an unknown code returns 404', 404, res.status);

r = await (await get(`/api/booking/${booked.code}`)).json();
check('lookup', 'lookup by code returns the booking status', 'confirmed', r.status);
check('lookup', 'lookup hides guest name, email, phone and requests', 0,
  ['name', 'email', 'phone', 'requests'].filter(k => k in r).length);
res = await get('/api/booking/SOL-NOPE1');
check('lookup', 'unknown code returns 404', 404, res.status);

// concierge
const ask = async text => (await (await post('/api/chat', { mode: 'concierge', messages: [{ role: 'user', content: text }] })).json());
r = await ask(`is the villa free ${A.checkIn} to ${A.checkOut}?`);
check('concierge', 'booked dates: answer says NOT available (read from the booking system)', true, /NOT available/.test(r.reply));
check('concierge', 'booked dates: source is the booking system', 'booking-system', r.sources[0]);
r = await ask(`is the villa free ${day(80)} to ${day(83)}?`);
check('concierge', 'free dates: answer says IS available with a price estimate', true, /IS available/.test(r.reply) && /22,500/.test(r.reply));
r = await ask('how much is the day pass?');
check('concierge', 'a rates question retrieves the rates chunk', true, r.sources.includes('rooms-and-rates.md'));
check('concierge', 'the reply contains the 1,200 day pass price', true, /1,200/.test(r.reply));
r = await ask('do you have a helipad?');
check('concierge', 'an uncovered question says it is not in the guide', true, /couldn't find that in the resort guide/.test(r.reply));
res = await post('/api/chat', { messages: [] });
check('concierge', 'empty message list returns 400', 400, res.status);

// admin cancel frees the dates
const code2 = (await (await post('/api/booking', { room: 'cove-cottage', checkIn: day(50), checkOut: day(51), ...guest })).json()).code;
res = await post('/api/booking', { room: 'cove-cottage', checkIn: day(50), checkOut: day(51), ...guest });
check('admin', 'dates held by a pending booking are refused', 409, res.status);
await post(`/api/admin/bookings/${code2}/cancel`, {});
res = await post('/api/booking', { room: 'cove-cottage', checkIn: day(50), checkOut: day(51), ...guest });
check('admin', 'after an admin cancels, the same dates can be booked again', 200, res.status);

// hold expiry: backdate a pending booking by 16 minutes in the data file instead of waiting
const all = JSON.parse(fs.readFileSync(BOOKINGS, 'utf8'));
const held = all.find(b => b.room === 'cove-cottage' && b.status === 'pending_payment');
held.createdAt = new Date(Date.now() - 16 * 60 * 1000).toISOString();
fs.writeFileSync(BOOKINGS, JSON.stringify(all, null, 2));
r = await (await get(`/api/availability?room=cove-cottage&checkIn=${day(50)}&checkOut=${day(51)}`)).json();
check('holds', 'an unpaid booking older than 15 minutes releases its dates', true, r.available);
res = await post('/api/checkout', { code: held.code });
check('holds', 'paying for an expired hold is refused (410)', 410, res.status);

const out = { generated: new Date().toISOString().slice(0, 10), base: 'local server, demo mode', results };
fs.writeFileSync(path.join(HERE, 'smoke_results.json'), JSON.stringify(out, null, 2));
const bad = results.filter(x => !x.pass);
console.log(`${results.length - bad.length}/${results.length} passed`);
for (const b of bad) console.log('FAIL', b.group, b.name, 'expected', b.expected, 'got', b.got);
process.exit(bad.length ? 1 : 0);

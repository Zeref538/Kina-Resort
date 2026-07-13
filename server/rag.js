import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const KB_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'kb');
const CACHE_FILE = path.join(KB_DIR, '.embeddings.json');

const cfg = () => ({
  endpoint: process.env.AZURE_OPENAI_ENDPOINT?.replace(/\/$/, ''),
  key: process.env.AZURE_OPENAI_KEY,
  chat: process.env.AZURE_OPENAI_CHAT_DEPLOYMENT || 'gpt-4o-mini',
  embed: process.env.AZURE_OPENAI_EMBED_DEPLOYMENT || 'text-embedding-3-small',
  apiVersion: process.env.AZURE_OPENAI_API_VERSION || '2024-06-01'
});

export const hasAzure = () => Boolean(cfg().endpoint && cfg().key);

// ---- Knowledge base: split each markdown file into heading-level chunks ----
function loadChunks() {
  const chunks = [];
  for (const file of fs.readdirSync(KB_DIR).filter(f => f.endsWith('.md'))) {
    const text = fs.readFileSync(path.join(KB_DIR, file), 'utf8');
    const sections = text.split(/\n(?=#{1,2} )/);
    for (const s of sections) {
      const body = s.trim();
      if (body.length > 40) chunks.push({ source: file, text: body });
    }
  }
  return chunks;
}
const CHUNKS = loadChunks();

// ---- Azure REST helpers ----
async function azure(pathname, payload) {
  const { endpoint, key, apiVersion } = cfg();
  const res = await fetch(`${endpoint}${pathname}?api-version=${apiVersion}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'api-key': key },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(`Azure OpenAI ${res.status}: ${await res.text()}`);
  return res.json();
}

const cosine = (a, b) => {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) { dot += a[i] * b[i]; na += a[i] ** 2; nb += b[i] ** 2; }
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
};

let embedded = null; // [{ ...chunk, vector }]
async function ensureEmbeddings() {
  if (embedded) return embedded;
  if (fs.existsSync(CACHE_FILE)) {
    const cache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'));
    if (cache.length === CHUNKS.length && cache[0]?.vector) return (embedded = cache);
  }
  const { embed } = cfg();
  const data = await azure(`/openai/deployments/${embed}/embeddings`, { input: CHUNKS.map(c => c.text) });
  embedded = CHUNKS.map((c, i) => ({ ...c, vector: data.data[i].embedding }));
  fs.writeFileSync(CACHE_FILE, JSON.stringify(embedded));
  return embedded;
}

// ---- Retrieval ----
async function retrieve(query, k = 4) {
  if (hasAzure()) {
    try {
      const kb = await ensureEmbeddings();
      const { embed } = cfg();
      const q = (await azure(`/openai/deployments/${embed}/embeddings`, { input: [query] })).data[0].embedding;
      return kb.map(c => ({ ...c, score: cosine(q, c.vector) }))
        .sort((a, b) => b.score - a.score).slice(0, k);
    } catch (e) {
      console.warn('Embedding retrieval failed, falling back to keywords:', e.message);
    }
  }
  // Keyword fallback: score chunks by query-term overlap
  const STOP = new Set(['the', 'and', 'for', 'with', 'what', 'how', 'much', 'many', 'does', 'can', 'are', 'you', 'your', 'our', 'this', 'that', 'have', 'has', 'from', 'about', 'will', 'when', 'where', 'plan', 'please']);
  const terms = (query.toLowerCase().match(/[a-z₱ñ]+/g) ?? []).filter(w => w.length > 2 && !STOP.has(w));
  return CHUNKS.map(c => {
    const t = c.text.toLowerCase();
    const score = terms.reduce((s, w) => {
      const hits = Math.min(t.split(w).length - 1, 3);
      return s + hits + (hits > 0 ? 2 : 0); // capped frequency + presence bonus
    }, 0);
    return { ...c, score };
  }).sort((a, b) => b.score - a.score).slice(0, k);
}

const PERSONA = {
  concierge: `You are Selene, the warm, precise AI concierge of Solmara Resort & Villas in the Philippines. Answer ONLY from the provided resort guide context. If the guide does not cover something, say so and offer to connect the guest with reservations (+63 917 555 0188). Keep answers short (2-5 sentences), friendly, occasionally using a light Filipino touch (e.g., "Salamat!"). Quote prices in ₱.`,
  itinerary: `You are Selene, Solmara Resort & Villas' AI trip planner. Using ONLY the provided resort guide context, build a concrete itinerary (time-blocked, day by day) matched to the guest's request, with realistic prices in ₱ from the guide and a total estimate. Keep it under 180 words. End with one tip.`
};

export async function answer({ mode = 'concierge', messages = [], extraContext = null }) {
  const lastUser = [...messages].reverse().find(m => m.role === 'user')?.content ?? '';
  const context = await retrieve(lastUser);
  let contextText = context.map(c => `[${c.source}]\n${c.text}`).join('\n\n---\n\n');
  if (extraContext) contextText = `${extraContext}\n\n---\n\n${contextText}`;

  if (hasAzure()) {
    const { chat } = cfg();
    const data = await azure(`/openai/deployments/${chat}/chat/completions`, {
      messages: [
        { role: 'system', content: `${PERSONA[mode] ?? PERSONA.concierge}\n\nRESORT GUIDE CONTEXT:\n${contextText}` },
        ...messages.map(m => ({ role: m.role, content: m.content }))
      ],
      temperature: 0.6,
      max_tokens: 500
    });
    return { reply: data.choices[0].message.content, sources: context.map(c => c.source), engine: 'azure' };
  }

  // Offline demo mode: extractive answer from the top chunks
  if (extraContext) {
    return {
      reply: extraContext.replace('LIVE AVAILABILITY CHECK (real-time booking system): ', ''),
      sources: ['booking-system'],
      engine: 'demo'
    };
  }
  const top = context.filter(c => c.score > 0).slice(0, 2);
  const reply = top.length
    ? `(Demo mode — set Azure OpenAI keys in server/.env for full AI answers)\n\nHere's what our resort guide says:\n\n${top.map(c => c.text.replace(/^#+ /gm, '')).join('\n\n')}`
    : `(Demo mode) I couldn't find that in the resort guide. For anything else, reach reservations at +63 917 555 0188 or reservations@solmararesort.ph.`;
  return { reply, sources: top.map(c => c.source), engine: 'demo' };
}

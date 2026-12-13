// One explorer plays a whole shift (SWE_BACKEND.L3.m2, playthrough "lam-tot") over the real API,
// with the stream open, and times each turn: the acknowledgement of POST /turns (200 or 202),
// and for a 202 the time until the `turn.done` event arrives on /v1/stream.
// Usage: node turns.mjs [USER] [N_PLAYS]   (the API runs with AI_MODE=fake, so this measures
// the system around the model, not the model).
import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';

const B = process.env.BASE || 'http://localhost:3000/api';
const USER = process.argv[2] || 'eval000';
const PLAYS = Number(process.argv[3] || 1);
const steps = JSON.parse(
  readFileSync(
    new URL(
      '../../../../apps/api/src/scripts/ai-lab/playthroughs/lam-tot.json',
      import.meta.url,
    ),
    'utf8',
  ),
).steps;

const post = (path, token, body) =>
  fetch(B + path, {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify(body ?? {}),
  });
const get = (path, token) => fetch(B + path, { headers: { authorization: `Bearer ${token}` } });

const si = await (await fetch(B + '/v1/auth/sign-in', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ email: USER, password: 'evaluation-pass-1' }),
})).json();
const token = si.accessToken;

// Stream: resolve waiters by turnId when `turn.done` arrives.
const waiting = new Map();
const events = [];
(async () => {
  const res = await fetch(B + '/v1/stream', { headers: { authorization: `Bearer ${token}` } });
  const dec = new TextDecoder();
  let buf = '';
  for await (const chunk of res.body) {
    buf += dec.decode(chunk);
    let i;
    while ((i = buf.indexOf('\n\n')) >= 0) {
      const frame = buf.slice(0, i);
      buf = buf.slice(i + 2);
      const ev = /^event: (.+)$/m.exec(frame)?.[1];
      const data = /^data: (.+)$/m.exec(frame)?.[1];
      if (!ev || !data) continue;
      const t = performance.now();
      events.push(ev);
      const d = JSON.parse(data);
      const id = d.turnId ?? d.payload?.turnId;
      if (ev === 'turn.done' && id && waiting.has(id)) waiting.get(id)(t);
    }
  }
})().catch(() => {});

const rows = [];
for (let p = 0; p < PLAYS; p++) {
  const startRes = await post('/v1/shift-runs', token, { taskId: 'SWE_BACKEND.L3.m2' });
  const run = await startRes.json();
  for (const step of steps) {
    if (step.do === 'start') continue;
    const scene = await (await get(`/v1/shift-runs/${run.id}/scene`, token)).json();
    const kinds = step.ifAwait === undefined ? null : [].concat(step.ifAwait);
    if (kinds && !kinds.includes(scene.await?.kind)) continue;
    const { do: kind, ifAwait, ...args } = step;
    const turnId = randomUUID();
    const done = new Promise((r) => waiting.set(turnId, r));
    const t0 = performance.now();
    const res = await post(`/v1/shift-runs/${run.id}/turns`, token, { kind, turnId, ...args });
    const ack = performance.now() - t0;
    const body = await res.json().catch(() => ({}));
    let e2e = null;
    if (res.status === 202) {
      const t = await Promise.race([done, new Promise((r) => setTimeout(() => r(null), 15000))]);
      e2e = t === null ? null : t - t0;
    } else if (res.status >= 300) {
      console.error('turn failed', res.status, kind, JSON.stringify(body).slice(0, 200));
    }
    rows.push({ kind, status: res.status, ack, e2e });
  }
  const sum = await get(`/v1/shift-runs/${run.id}/summary`, token);
  rows.push({ kind: 'summary', status: sum.status, ack: 0, e2e: null });
}
const q = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
const f = (x) => (x == null ? '-' : x.toFixed(1));
for (const label of ['200', '202']) {
  const r = rows.filter((x) => String(x.status) === label && x.kind !== 'summary');
  if (!r.length) continue;
  const ack = r.map((x) => x.ack);
  console.log(`POST /turns -> ${label}: n=${r.length} ack p50=${f(q(ack, .5))} p95=${f(q(ack, .95))} max=${f(Math.max(...ack))} ms`);
  const e = r.map((x) => x.e2e).filter((x) => x != null);
  if (e.length) console.log(`  turn.done after: n=${e.length}/${r.length} p50=${f(q(e, .5))} p95=${f(q(e, .95))} max=${f(Math.max(...e))} ms`);
}
console.log('summary status', rows.at(-1).status, 'events seen', [...new Set(events)].join(','));
process.exit(0);

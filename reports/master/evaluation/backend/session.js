// Explorer session profile for Chapter 7.2 (rewritten 12 Dec 2026 for the shift flow).
// Each VU is a distinct registered explorer, signed in during setup() (Bearer token).
// 70% of iterations browse: session check, legacy account read, list of shifts of a level.
// 30% play the whole shift SWE_BACKEND.L3.m2 with the "lam-tot" playthrough (29 turns):
//   POST /shift-runs, GET scene, then POST /turns for each step; after a 202 the scene is read
//   once the turn has settled (the browser learns of it from the event stream; k6 has no SSE
//   client, so the settling is polled, the fallback of Section 5.3.7); GET summary at the end.
// Think time 5–10 s after each turn or request, the rate assumed in Section 5.3 for an active
// explorer. The API runs with AI_MODE=fake: the model is a stand-in, so the figures describe the
// system around the model (requests, queue, worker, event log), not model latency.
import http from 'k6/http';
import { check, sleep } from 'k6';
import { Trend, Counter } from 'k6/metrics';

const BASE = __ENV.BASE || 'http://localhost:3000/api';
const VUS = Number(__ENV.VUS || 50);
const HOLD = __ENV.HOLD || '5m';
const THINK_MIN = Number(__ENV.THINK_MIN || 5);
const THINK_MAX = Number(__ENV.THINK_MAX || 10);
const TASK = 'SWE_BACKEND.L3.m2';
const STEPS = JSON.parse(
  open('../../../../apps/api/src/scripts/ai-lab/playthroughs/lam-tot.json'),
).steps.filter((s) => s.do !== 'start');

const ack200 = new Trend('t_turn_ack_200', true);
const ack202 = new Trend('t_turn_ack_202', true);
const settle = new Trend('t_turn_settle', true); // POST /turns -> pendingTurnId cleared (poll granularity)
const polls = new Counter('c_settle_polls');
const stuck = new Counter('c_turn_not_settled');
const shifts = new Counter('c_shifts_finished');

export const options = {
  setupTimeout: '5m',
  scenarios: {
    explorers: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '30s', target: VUS },
        { duration: HOLD, target: VUS },
      ],
      gracefulRampDown: '20s',
      gracefulStop: '30s',
    },
  },
  summaryTrendStats: ['avg', 'med', 'p(95)', 'p(99)', 'max'],
};

const json = { 'content-type': 'application/json' };

export function setup() {
  const tokens = [];
  for (let start = 0; start < VUS; start += 20) {
    const reqs = [];
    for (let i = start; i < Math.min(start + 20, VUS); i++) {
      reqs.push([
        'POST',
        `${BASE}/v1/auth/sign-in`,
        JSON.stringify({
          email: `eval${String(i).padStart(3, '0')}`,
          password: 'evaluation-pass-1',
        }),
        { headers: json, tags: { name: 'setup' } },
      ]);
    }
    for (const r of http.batch(reqs)) {
      if (r.status !== 200)
        throw new Error(`sign-in failed with status ${r.status}: each VU needs its own account`);
      tokens.push(r.json('accessToken'));
    }
  }
  return { tokens };
}

const think = () => sleep(THINK_MIN + Math.random() * (THINK_MAX - THINK_MIN));
const uuid = () =>
  'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 3) | 8).toString(16);
  });

export default function (data) {
  const headers = {
    authorization: `Bearer ${data.tokens[(__VU - 1) % data.tokens.length]}`,
    ...json,
  };
  const get = (path, name) => {
    const r = http.get(`${BASE}${path}`, { headers, tags: { name } });
    check(r, { [`${name} 2xx`]: (x) => x.status >= 200 && x.status < 300 });
    return r;
  };

  if (Math.random() < 0.7) {
    get('/v1/me', 'GET /v1/me');
    think();
    get('/auth/me', 'GET /auth/me');
    think();
    get('/v1/shift-runs/tasks?roleCode=SWE_BACKEND&band=L3', 'GET /shift-runs/tasks');
    think();
    return;
  }

  const started = http.post(`${BASE}/v1/shift-runs`, JSON.stringify({ taskId: TASK }), {
    headers,
    tags: { name: 'POST /shift-runs' },
  });
  check(started, { 'POST /shift-runs 2xx': (x) => x.status === 200 || x.status === 201 });
  if (started.status !== 200 && started.status !== 201) {
    think();
    return;
  }
  const runId = started.json('id');
  const sceneUrl = `/v1/shift-runs/${runId}/scene`;
  let scene = get(sceneUrl, 'GET /shift-runs/:id/scene').json();
  think();

  for (const step of STEPS) {
    if (step.ifAwait !== undefined && ![].concat(step.ifAwait).includes(scene.await.kind)) continue;
    const { do: kind, ifAwait, ...args } = step;
    const res = http.post(
      `${BASE}/v1/shift-runs/${runId}/turns`,
      JSON.stringify({ kind, turnId: uuid(), ...args }),
      { headers, tags: { name: 'POST /shift-runs/:id/turns' } },
    );
    check(res, { 'POST /turns 2xx': (x) => x.status === 200 || x.status === 202 });
    if (res.status === 200) {
      ack200.add(res.timings.duration);
      scene = res.json('scene');
    } else if (res.status === 202) {
      ack202.add(res.timings.duration);
      const t0 = Date.now();
      let settled = false;
      for (let i = 0; i < 40 && !settled; i++) {
        sleep(0.1);
        polls.add(1);
        const s = get(sceneUrl, 'GET /shift-runs/:id/scene (poll)');
        scene = s.json();
        settled = !scene.pendingTurnId;
      }
      if (settled) settle.add(Date.now() - t0 + res.timings.duration);
      else stuck.add(1);
    } else {
      break; // a rejected turn ends the shift attempt; the check above has recorded it
    }
    think();
  }
  if (scene.ended) {
    const sum = get(`/v1/shift-runs/${runId}/summary`, 'GET /shift-runs/:id/summary');
    if (sum.status === 200) shifts.add(1);
    think();
  }
}

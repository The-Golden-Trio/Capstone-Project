// Light-request ceiling of one API process (Section 5.3 assumption: about 300 light requests per
// second per single-vCPU replica). Open model: requests arrive at a fixed rate whatever the
// response time, in steps of 45 s; each step is its own scenario so results can be read per
// offered rate. Rewritten 12 Dec 2026: the four authenticated reads of the explorer's present
// path (session check, legacy account read, shifts of a level, scene of the explorer's own shift).
import http from 'k6/http';
import { check } from 'k6';

const BASE = __ENV.BASE || 'http://localhost:3000/api';
const RATES = (__ENV.RATES || '100,200,300,400,600,800,1000').split(',').map(Number);
const STEP = 45;
const USERS = 200;
const TASK = 'SWE_BACKEND.L3.m2';
const json = { 'content-type': 'application/json' };

const scenarios = {};
RATES.forEach((rate, i) => {
  scenarios[`r${String(rate).padStart(4, '0')}`] = {
    executor: 'constant-arrival-rate',
    rate,
    timeUnit: '1s',
    duration: `${STEP}s`,
    startTime: `${i * (STEP + 5)}s`,
    preAllocatedVUs: 200,
    maxVUs: 2000,
  };
});

export const options = {
  setupTimeout: '5m',
  scenarios,
  summaryTrendStats: ['avg', 'med', 'p(95)', 'p(99)', 'max'],
};

export function setup() {
  const users = [];
  for (let start = 0; start < USERS; start += 20) {
    const reqs = [];
    for (let i = start; i < start + 20; i++) {
      reqs.push([
        'POST',
        `${BASE}/v1/auth/sign-in`,
        JSON.stringify({ email: `eval${String(i).padStart(3, '0')}`, password: 'evaluation-pass-1' }),
        { headers: json, tags: { name: 'setup' } },
      ]);
    }
    for (const r of http.batch(reqs)) {
      if (r.status !== 200) throw new Error(`sign-in failed with status ${r.status}`);
      users.push({ token: r.json('accessToken') });
    }
  }
  // Each explorer has one shift in progress, so the scene read has something to read.
  for (const u of users) {
    const r = http.post(`${BASE}/v1/shift-runs`, JSON.stringify({ taskId: TASK }), {
      headers: { authorization: `Bearer ${u.token}`, ...json },
      tags: { name: 'setup' },
    });
    if (r.status !== 200 && r.status !== 201) throw new Error(`start failed with status ${r.status}`);
    u.run = r.json('id');
  }
  return { users };
}

const PATHS = [
  () => ['/v1/me', 'GET /v1/me'],
  () => ['/auth/me', 'GET /auth/me'],
  () => ['/v1/shift-runs/tasks?roleCode=SWE_BACKEND&band=L3', 'GET /shift-runs/tasks'],
  (u) => [`/v1/shift-runs/${u.run}/scene`, 'GET /shift-runs/:id/scene'],
];

export default function (data) {
  const u = data.users[Math.floor(Math.random() * data.users.length)];
  const [path, name] = PATHS[Math.floor(Math.random() * PATHS.length)](u);
  const r = http.get(`${BASE}${path}`, {
    headers: { authorization: `Bearer ${u.token}` },
    tags: { name },
    timeout: '10s',
  });
  check(r, { '2xx': (x) => x.status >= 200 && x.status < 300 });
}

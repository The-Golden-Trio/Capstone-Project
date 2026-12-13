// Lighthouse audit of the production build of the explorer application (rewritten 12 Dec 2026):
// pages x {mobile, desktop} x N runs, median run per page and profile (Lighthouse's computeMedianRun).
//
// The build is the one made with VITE_API_MODE=demo, in which every service answers from the
// browser, so every screen has data behind it with the showcase account. Signed-in pages need a
// session and, for the play and summary screens, a shift in progress and a finished one; both are
// recorded once through the user interface (prepare()), and the recorded localStorage is
// written into a fresh Chrome before each run. Every run starts a new Chrome with a new profile
// and an empty HTTP cache, as a first visit does.
//
// Usage: node run.mjs <out dir> [runs=5]       (static server on :4300, see serve.mjs)
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import puppeteer from 'puppeteer-core';
import { computeMedianRun } from 'lighthouse/core/lib/median-run.js';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import { writeFileSync, mkdirSync } from 'node:fs';

const OUT = process.argv[2];
const RUNS = Number(process.argv[3] || 5);
const WEB = 'http://localhost:4300';
const EMAIL = 'demo@jobquest.local';
const PASSWORD = 'demo';
const ENROL = 'demo-enrol-swe_backend-3';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
mkdirSync(OUT, { recursive: true });

const launch = () =>
  chromeLauncher.launch({
    chromePath: CHROME,
    chromeFlags: ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-first-run'],
  });

// Sign in through the form, open the island, start a shift; return the recorded storage and the play URL.
async function prepare() {
  const chrome = await launch();
  try {
    const browser = await puppeteer.connect({ browserURL: `http://localhost:${chrome.port}` });
    const page = await browser.newPage();
    await page.goto(`${WEB}/sign-in`, { waitUntil: 'networkidle0' });
    await page.type('input[autocomplete="username"]', EMAIL);
    await page.type('input[autocomplete="current-password"]', PASSWORD);
    await Promise.all([page.waitForFunction(() => !location.pathname.startsWith('/sign-in'), { timeout: 30000 }), page.click('button[type="submit"]')]);
    await page.goto(`${WEB}/islands/${ENROL}`, { waitUntil: 'networkidle0' });
    const [start] = await page.$$('xpath/.//button[contains(., "Bắt đầu") or contains(., "Chơi lại")]');
    if (!start) throw new Error('no start or replay button on the island page');
    await Promise.all([page.waitForFunction(() => location.pathname.startsWith('/play/'), { timeout: 30000 }), start.click()]);
    const playPath = new URL(page.url()).pathname;
    const storage = await page.evaluate(() => Object.fromEntries(Object.entries(localStorage)));
    await browser.disconnect();
    return { storage, playPath };
  } finally {
    await chrome.kill();
  }
}

const seed = await prepare();
console.log('recorded', Object.keys(seed.storage), seed.playPath);

const PAGES = [
  ['Landing', '/', false],
  ['Sign-in', '/sign-in', false],
  ['Galaxy map', '/galaxy', true],
  ['Occupation', '/occupations/SWE_BACKEND', true],
  ['Occupation levels', '/occupations/SWE_BACKEND/levels', true],
  ['Island', `/islands/${ENROL}`, true],
  ['Shift in play', seed.playPath, true],
  ['Shift summary', '/play/demo-run-1/summary', true],
  ['Profile', '/profile', true],
];
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;
const summary = [];
try {
  for (const [label, path, authed] of PAGES) {
    if (ONLY && !ONLY.includes(path)) continue;
    for (const profile of ['mobile', 'desktop']) {
      const runs = [];
      for (let i = 0; i < RUNS; i++) {
        const chrome = await launch();
        try {
          if (authed) {
            const browser = await puppeteer.connect({ browserURL: `http://localhost:${chrome.port}` });
            const page = await browser.newPage();
            await page.goto(`${WEB}/favicon.svg`); // same origin, loads none of the application
            await page.evaluate((s) => { for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); }, seed.storage);
            await page.close();
            await browser.disconnect();
          }
          const flags = {
            port: chrome.port,
            output: 'json',
            logLevel: 'error',
            disableStorageReset: authed,
            onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
          };
          const res = await lighthouse(WEB + path, flags, profile === 'desktop' ? desktopConfig : undefined);
          if (new URL(res.lhr.finalDisplayedUrl).pathname !== new URL(WEB + path).pathname)
            throw new Error(`${path} ended at ${res.lhr.finalDisplayedUrl}`);
          runs.push(res.lhr);
        } finally {
          await chrome.kill();
        }
      }
      const m = computeMedianRun(runs);
      const a = m.audits;
      const failedA11y = Object.values(a)
        .filter((x) => m.categories.accessibility.auditRefs.some((r) => r.id === x.id && r.weight > 0) && x.score === 0)
        .map((x) => x.id);
      const failedBP = Object.values(a)
        .filter((x) => m.categories['best-practices'].auditRefs.some((r) => r.id === x.id && r.weight > 0) && x.score === 0)
        .map((x) => x.id);
      const failedSeo = Object.values(a)
        .filter((x) => m.categories.seo.auditRefs.some((r) => r.id === x.id && r.weight > 0) && x.score === 0)
        .map((x) => x.id);
      const row = {
        page: label,
        path,
        profile,
        finalUrl: m.finalDisplayedUrl,
        performance: Math.round(m.categories.performance.score * 100),
        accessibility: Math.round(m.categories.accessibility.score * 100),
        bestPractices: Math.round(m.categories['best-practices'].score * 100),
        seo: Math.round(m.categories.seo.score * 100),
        perfRange: [Math.min(...runs.map((r) => r.categories.performance.score * 100)), Math.max(...runs.map((r) => r.categories.performance.score * 100))].map(Math.round),
        fcp_ms: Math.round(a['first-contentful-paint'].numericValue),
        lcp_ms: Math.round(a['largest-contentful-paint'].numericValue ?? NaN),
        tbt_ms: Math.round(a['total-blocking-time'].numericValue),
        cls: Number(a['cumulative-layout-shift'].numericValue.toFixed(3)),
        si_ms: Math.round(a['speed-index'].numericValue),
        transfer_kb: Math.round(a['total-byte-weight'].numericValue / 1024),
        failedA11y,
        failedBP,
        failedSeo,
      };
      summary.push(row);
      writeFileSync(`${OUT}/${path.replace(/\W+/g, '_') || 'root'}_${profile}.json`, JSON.stringify(m));
      console.log(JSON.stringify(row));
    }
  }
} finally {
  writeFileSync(`${OUT}/summary${ONLY ? '-part' : ''}.json`, JSON.stringify(summary, null, 2));
}

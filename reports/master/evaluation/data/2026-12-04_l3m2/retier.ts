// Re-seat the Google judge: middle = gemini-4-neon, stronger = gemini-4-carbon (report §7.3.2).
// No model calls: the stored raw outputs are re-checked and re-combined by the product code.
// Run from this folder:
//   JITI_ALIAS='{"@datn/game-core":"'$PWD'/../../../../../packages/game-core/src/index.ts"}' \
//     ../../../../../node_modules/.bin/jiti retier.ts
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { shift } from '@datn/game-core';
import { combineChecklist } from '../../../../../apps/api/src/ai/judge/checklist.combine';
import { checkChecklistOutput } from '../../../../../apps/api/src/ai/judge/checklist.output';

const jsonl = (path: string): any[] =>
  readFileSync(path, 'utf8')
    .trim()
    .split('\n')
    .map((l) => JSON.parse(l));

const tiers = Object.fromEntries(
  ['small', 'mid', 'high'].map((t) => [
    t,
    {
      rows: jsonl(`runs/r2-${t}/predictions.jsonl`),
      calls: jsonl(`runs/r2-${t}/calls.jsonl`),
    },
  ]),
);
const FAMILIES = ['anthropic', 'openai', 'google'];

function grade(caseId: string, repeat: number, seatTiers: string[]) {
  const { input } = JSON.parse(
    readFileSync(`snapshots/${caseId}.snapshot.json`, 'utf8'),
  );
  const pairs = shift.expectedPairs(input.segments);
  const panel = FAMILIES.map((family, i) => {
    const call = tiers[seatTiers[i]].calls.find(
      (c) =>
        c.caseId === caseId &&
        c.repeat === repeat &&
        c.family === family &&
        c.outcome === 'accepted',
    );
    const checked = checkChecklistOutput(call.output, { pairs });
    assert(checked.ok, `${caseId} ${repeat} ${family}`);
    return shift.checkOutput(input.segments, checked.output);
  });
  const verdict = combineChecklist({
    segments: input.segments,
    observes: input.observes,
    panel,
    options: { disagreementThreshold: 1, whenOneJudgeDown: 'pending' },
  });
  assert(verdict.status === 'graded');
  return verdict;
}

function build(seatTiers: string[], like: any[]) {
  const runs = new Map(like.map((r) => [`${r.caseId}|${r.repeat}`, r]));
  return [...runs.values()].flatMap(({ caseId, seedId, repeat }) => {
    const v = grade(caseId, repeat, seatTiers);
    return v.items.map((item) => ({
      caseId,
      seedId,
      repeat,
      status: 'graded',
      sub: item.sub,
      segment: item.segment,
      level: item.level,
      fixed: item.fixed ?? null,
      highDisagreement: item.highDisagreement,
      forcedZero: item.forcedZero,
      seats: item.judgeLevels.map((level, i) => ({
        family: FAMILIES[i],
        modelKey: like.find((r) => r.seats).seats[i].modelKey,
        level,
      })),
      flags: v.flags,
      quoteChecks: v.quoteChecks,
    }));
  });
}

// Self-check: with the original seats the stored results come out unchanged.
const view = (rows: any[]) =>
  rows
    .map((r) =>
      JSON.stringify([
        r.caseId,
        r.repeat,
        r.sub,
        r.segment,
        r.level,
        r.forcedZero,
        r.highDisagreement,
        r.seats.map((s: any) => s.level),
        r.quoteChecks,
        r.flags,
      ]),
    )
    .sort();
for (const t of ['small', 'mid', 'high'])
  assert.deepEqual(
    view(build([t, t, t], tiers[t].rows)),
    view(tiers[t].rows),
    t,
  );

for (const [name, own, other] of [
  ['mid', 'mid', 'high'],
  ['high', 'high', 'mid'],
]) {
  const calls = [
    ...tiers[own].calls.filter((c) => c.family !== 'google'),
    ...tiers[other].calls.filter((c) => c.family === 'google'),
  ];
  const done = new Set(tiers[own].rows.map((r) => `${r.caseId}|${r.repeat}`));
  const rows = build([own, own, other], tiers[own].rows).map((r) => ({
    ...r,
    seats: r.seats.map((s, i) =>
      i === 2 ? { ...s, modelKey: tiers[other].rows[0].seats[2].modelKey } : s,
    ),
  }));
  const dir = `runs/r3-${name}`;
  mkdirSync(dir, { recursive: true });
  const dump = (xs: any[]) =>
    xs.map((x) => JSON.stringify(x)).join('\n') + '\n';
  writeFileSync(`${dir}/predictions.jsonl`, dump(rows));
  writeFileSync(
    `${dir}/calls.jsonl`,
    dump(calls.filter((c) => done.has(`${c.caseId}|${c.repeat}`))),
  );
}
console.log('self-check OK; wrote runs/r3-mid and runs/r3-high');

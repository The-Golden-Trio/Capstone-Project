/**
 * Chấm lại hàng loạt các snapshot đã đóng băng bằng panel AI-5, lặp N lần, ghi
 * `predictions.jsonl` (mỗi dòng một mục con × đoạn × lần lặp) và `calls.jsonl`
 * (mỗi dòng một lượt gọi model) cho `reports/master/evaluation/analyze.py`.
 *
 *     pnpm exec nx run @datn/api:ai-lab -- --play=eval-batch --cases=thư/mục --repeat=3 --out=thư/mục
 *
 * `--max-tokens`, `--timeout-ms` nới trần của `CHECKLIST_PROFILE` (4 000 token, 30 s) cho model chậm;
 * chỉ trong lần đánh giá, luồng chơi giữ nguyên.
 * `--raw=true` ghi thêm đầu ra nguyên văn và danh sách vấn đề vào `calls.jsonl`.
 * Chỉ đọc file tên `snapshot.json` hoặc `*.snapshot.json` (do `--play=ai5-eval` ghi).
 * Narrator chỉ chạy một lần lúc dựng snapshot, nên độ dao động của narrator không lẫn
 * vào phép đo judge. Không đọc nhãn: nhãn nằm ở `labels.jsonl` do `rater.ts` ghi.
 */
import { createHash } from 'node:crypto';
import {
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import type { KnownIdentity } from '@datn/game-core';
import { fakeChecklistService } from '../../ai/judge/fake-checklist';
import { JudgePanelService } from '../../ai/judge/judge-panel.service';
import { readSnapshot } from './ai5-eval';
import type { Runtime } from './ports';

function jsonFiles(dir: string): string[] {
  return readdirSync(dir)
    .sort()
    .flatMap((name) => {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) return jsonFiles(path);
      return /(^|\.)snapshot\.json$/.test(name) ? [path] : [];
    });
}

export async function runEvalBatch(
  args: ReadonlyMap<string, string>,
  runtime: Runtime,
  identity: KnownIdentity,
  budgetUsd: number,
) {
  const dir = args.get('cases');
  if (!dir)
    throw new Error('--play=eval-batch cần --cases=<thư mục snapshot>.');
  const repeat = Number(args.get('repeat') ?? 1);
  if (!Number.isInteger(repeat) || repeat < 1 || repeat > 10)
    throw new Error('--repeat phải là số nguyên từ 1 đến 10.');
  const raw = args.get('raw') === 'true'; // kèm đầu ra nguyên văn của model, để tra lý do câu trích bị loại
  const num = (name: string) => {
    const v = args.get(name);
    if (v === undefined) return undefined;
    const n = Number(v);
    if (!Number.isInteger(n) || n <= 0)
      throw new Error(`--${name} phải là số nguyên dương.`);
    return n;
  };
  const limits = {
    maxOutputTokens: num('max-tokens'),
    attemptTimeoutMs: num('timeout-ms'),
  };
  const live = runtime.mode === 'live';
  if (live && (!runtime.gateway || runtime.judgeSlots.length === 0))
    throw new Error(
      'Cần cấu hình OPENROUTER_API_KEY và panel LLM để chấm live.',
    );
  const out = args.get('out') ?? 'apps/api/dist/eval-batch';
  mkdirSync(out, { recursive: true });

  const predictions: string[] = [];
  const calls: string[] = [];
  const manifest: Array<{ caseId: string; file: string; sha256: string }> = [];
  let spent = 0;
  let failed = 0;

  for (const file of jsonFiles(dir)) {
    const { caseId, seedId, input } = readSnapshot(file);
    manifest.push({
      caseId,
      file,
      sha256: createHash('sha256').update(readFileSync(file)).digest('hex'),
    });
    for (let run = 1; run <= repeat; run++) {
      // Trần chi phí tính cho cả batch, không riêng từng ca (NFR-11).
      const left = budgetUsd - spent;
      const service =
        live && runtime.gateway
          ? new JudgePanelService(runtime.gateway, runtime.judgeSlots)
          : fakeChecklistService(input.segments, identity);
      const result = await service.gradeChecklist({
        ...input,
        identity,
        jobId: `eval-batch:${caseId}:${run}`,
        budgetUsd: left,
        limits,
      });
      spent += result.cost.usd;
      for (const r of result.records)
        calls.push(
          JSON.stringify({
            caseId,
            repeat: run,
            slot: r.slot,
            family: r.family,
            modelKey: r.modelKey,
            promptVersion: r.promptVersion,
            attempt: r.attempt,
            outcome: r.outcome,
            ...(raw ? {} : { problems: r.problems.length }),
            quotesRejected: r.quotesRejected,
            latencyMs: r.latencyMs,
            costUsd: r.cost?.usd ?? null,
            error: r.error
              ? `${r.error.kind} ${r.error.status ?? ''}`.trim()
              : null,
            ...(raw ? { problems: r.problems, output: r.output } : {}),
          }),
        );
      if (result.status !== 'graded') {
        failed++;
        predictions.push(
          JSON.stringify({ caseId, repeat: run, status: result.status }),
        );
        continue;
      }
      // judgeLevels đi theo thứ tự các ghế `ok` trong `slots`.
      const seats = result.slots.filter((s) => s.status === 'ok');
      for (const item of result.items)
        predictions.push(
          JSON.stringify({
            caseId,
            seedId: seedId ?? null,
            repeat: run,
            status: 'graded',
            sub: item.sub,
            segment: item.segment,
            level: item.level,
            fixed: item.fixed ?? null,
            highDisagreement: item.highDisagreement,
            forcedZero: item.forcedZero,
            seats: item.judgeLevels.map((level, i) => ({
              family: seats[i]?.family ?? null,
              modelKey: seats[i]?.modelKey ?? null,
              level,
            })),
            flags: result.flags,
            quoteChecks: result.quoteChecks,
          }),
        );
    }
  }
  writeFileSync(join(out, 'predictions.jsonl'), predictions.join('\n') + '\n');
  writeFileSync(join(out, 'calls.jsonl'), calls.join('\n') + '\n');
  writeFileSync(
    join(out, 'manifest.json'),
    JSON.stringify(
      { mode: runtime.mode, repeat, limits, costUsd: spent, cases: manifest },
      null,
      2,
    ) + '\n',
  );
  console.log(
    `eval-batch: ${manifest.length} ca × ${repeat} lần, ${failed} lần không chấm được, chi phí ${spent.toFixed(4)} USD → ${out}`,
  );
  return failed === 0;
}

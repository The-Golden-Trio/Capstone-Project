import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { runAi5Eval } from './ai5-eval';
import { runEvalBatch } from './eval-batch';
import { fakeRuntime } from './ports';

const identity = {
  names: ['Nam'],
  usernames: ['nam'],
  emails: ['nam@example.com'],
};

describe('eval-batch', () => {
  // `ai5-eval` đọc kịch bản theo đường dẫn từ gốc repo, như khi chạy CLI.
  const cwd = process.cwd();
  beforeAll(() => process.chdir(join(__dirname, '../../../../..')));
  afterAll(() => process.chdir(cwd));

  it('chấm lặp snapshot và ghi predictions, calls, manifest', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'eval-batch-'));
    const rt = fakeRuntime({ allowUnconfirmedProviders: false });
    jest.spyOn(console, 'log').mockImplementation(() => undefined);
    await runAi5Eval(
      new Map([
        ['fixture', 'lam-tot'],
        ['out', join(dir, 'snap')],
      ]),
      rt,
      identity,
      0.25,
    );
    const ok = await runEvalBatch(
      new Map([
        ['cases', join(dir, 'snap')],
        ['repeat', '2'],
        ['out', join(dir, 'run')],
      ]),
      rt,
      identity,
      1,
    );
    expect(ok).toBe(true);
    const rows = readFileSync(join(dir, 'run', 'predictions.jsonl'), 'utf8')
      .trim()
      .split('\n')
      .map((line) => JSON.parse(line));
    expect(new Set(rows.map((r) => r.repeat))).toEqual(new Set([1, 2]));
    expect(rows.every((r) => r.status === 'graded')).toBe(true);
    expect(rows[0].seats).toHaveLength(3);
    const manifest = JSON.parse(
      readFileSync(join(dir, 'run', 'manifest.json'), 'utf8'),
    );
    expect(manifest.cases).toHaveLength(1);
    expect(manifest.cases[0].sha256).toMatch(/^[0-9a-f]{64}$/);
  });

  it('từ chối --repeat ngoài 1..10 và thiếu --cases', async () => {
    const rt = fakeRuntime({ allowUnconfirmedProviders: false });
    await expect(runEvalBatch(new Map(), rt, identity, 1)).rejects.toThrow(
      '--cases',
    );
    await expect(
      runEvalBatch(
        new Map([
          ['cases', '.'],
          ['repeat', '0'],
        ]),
        rt,
        identity,
        1,
      ),
    ).rejects.toThrow('--repeat');
  });
});

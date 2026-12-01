import { useEffect, useState, type CSSProperties } from 'react';
import { CircleCheck, LoaderCircle, Play, RotateCw, Zap } from 'lucide-react';

export const stagingTerminal = {
  id: 'terminal:staging',
  kind: 'terminal',
  title: 'Terminal',
  type: 'terminal',
} as const;

export type StagingResult = { lines: string[]; revision: number };

export const stagingTarget = 'log_staging';
export const productionTarget = 'deploy_prod';
const stagingCommand = 'GET /orders/history?customer=MP-0042';
const productionCommand = 'deploy --env production';

const startupLines = {
  staging: ['Connecting to staging…', 'Sending request…'],
  production: ['Connecting to production…', 'Applying release…'],
};

export function TerminalLauncher({
  busy,
  reason,
  points,
  onRun,
  result,
  deployed = false,
  deployment,
}: {
  busy: boolean;
  reason?: string;
  points: number;
  onRun: () => void;
  result?: StagingResult;
  deployed?: boolean;
  deployment: { points: number; enabled: boolean; onRun: () => void };
}) {
  const [command, setCommand] = useState<{
    target: keyof typeof startupLines;
    preview: boolean;
  }>();
  useEffect(() => {
    if (!command?.preview) return;
    const timer = window.setTimeout(() => {
      setCommand({ ...command, preview: false });
    }, 700);
    return () => window.clearTimeout(timer);
  }, [command]);

  const running = busy || command?.preview;
  const executing = running ? command?.target : undefined;
  const run = (target: keyof typeof startupLines, onRun: () => void) => {
    setCommand({ target, preview: true });
    onRun();
  };

  const measurements = (result?.lines ?? []).flatMap((line) => {
    const match = line.match(
      /\((app [^)]+)\)\s+([\d.]+)s\s+db_queries=(\d+)\s+rows=(\d+)/,
    );
    if (!match) return [];
    const [, version, seconds, queries, rows] = match;
    return [{ version, seconds, queries, rows }];
  });
  const warnings = result?.lines.filter((line) => line.includes('⚠')) ?? [];

  return (
    <div className="tool-terminal">
      <div className="terminal-console @container">
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-700 pb-4">
          <CommandButton
            label={result ? 'Chạy lại staging' : 'Chạy staging'}
            icon={result ? RotateCw : Play}
            running={executing === 'staging'}
            disabled={Boolean(running || reason)}
            points={points}
            marker="terminal-run"
            onClick={() => run('staging', onRun)}
          />
          <CommandButton
            label="Triển khai production"
            icon={Play}
            running={executing === 'production'}
            disabled={Boolean(running || !deployment.enabled)}
            points={deployment.points}
            marker="terminal-deploy"
            onClick={() => run('production', deployment.onRun)}
          />
        </div>
        {(executing === 'production' || deployed) && (
          <section
            className="mt-4 border-b border-slate-700 pb-4"
            aria-label="Production"
          >
            <CommandPrompt command={productionCommand} />
            <TerminalLog
              lines={startupLines.production}
              label={
                executing === 'production'
                  ? 'Nhật ký triển khai đang chạy'
                  : 'Nhật ký triển khai'
              }
              animate={executing === 'production'}
            />
            {executing !== 'production' && (
              <p className="terminal-status mt-3" role="status">
                <CircleCheck size={16} aria-hidden /> Đã triển khai bản sửa
              </p>
            )}
          </section>
        )}
        <section className="mt-4" aria-label="Staging">
          <CommandPrompt command={stagingCommand} />
          <p role="status" className="mt-3 min-h-6 text-sm text-slate-300">
            {executing === 'staging'
              ? 'Đang gửi yêu cầu kiểm thử…'
              : (reason ?? (result ? 'Đã có kết quả' : 'Sẵn sàng chạy lệnh.'))}
          </p>
          {executing === 'staging' && (
            <TerminalLog
              lines={startupLines.staging}
              label="Nhật ký staging đang chạy"
              animate
            />
          )}
          {result && executing !== 'staging' && (
            <div key={result.revision} className="mt-4">
              {measurements.length > 0 && (
                <div className="grid gap-2 @md:grid-cols-2">
                  {measurements.map(({ version, seconds, queries, rows }) => (
                    <article
                      key={version}
                      className="rounded-lg border border-slate-700 bg-slate-800/75 p-3"
                    >
                      <h3 className="text-xs font-semibold text-slate-300">
                        {version}
                      </h3>
                      <p className="mt-1 text-lg font-bold text-emerald-200">
                        {Number(seconds).toLocaleString('vi-VN')} giây
                      </p>
                      <p className="text-xs text-slate-300">
                        {queries} lần hỏi cơ sở dữ liệu · {rows} đơn trả về
                      </p>
                    </article>
                  ))}
                </div>
              )}
              {warnings.map((line) => (
                <p
                  key={line}
                  className="mt-3 rounded-lg border border-amber-300/30 bg-amber-300/10 p-2.5 text-sm text-amber-100"
                >
                  {line}
                </p>
              ))}
              <details
                open
                className="mt-3 overflow-hidden rounded-lg border border-slate-700"
              >
                <summary className="cursor-pointer px-3 py-2 text-sm font-semibold text-slate-200 focus-visible:outline-2 focus-visible:outline-emerald-300">
                  Nhật ký kiểm thử
                </summary>
                <TerminalLog lines={result.lines} animate />
              </details>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function CommandPrompt({ command }: { command: string }) {
  return (
    <p className="terminal-prompt">
      <span aria-hidden>$</span> <code>{command}</code>
    </p>
  );
}

function CommandButton({
  label,
  icon: Icon,
  running,
  disabled,
  points,
  marker,
  onClick,
}: {
  label: string;
  icon: typeof Play;
  running: boolean;
  disabled: boolean;
  points: number;
  marker: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      data-autoplay={marker}
      onClick={onClick}
      disabled={disabled}
      aria-busy={running || undefined}
      className={
        'inline-flex min-h-11 items-center gap-2 rounded-lg border px-3 text-left text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 disabled:opacity-55 ' +
        (marker === 'terminal-run'
          ? 'border-emerald-300 bg-emerald-300 text-slate-950 hover:bg-emerald-200'
          : 'border-slate-500 bg-slate-800 text-slate-100 hover:bg-slate-700')
      }
    >
      {running ? (
        <LoaderCircle
          size={16}
          aria-hidden
          className="shrink-0 motion-safe:animate-spin"
        />
      ) : (
        <Icon size={16} aria-hidden className="shrink-0" />
      )}
      <span>{label}</span>
      {points > 0 && (
        <span className="inline-flex shrink-0 items-center gap-1 border-l border-current/30 pl-2">
          <Zap size={13} aria-hidden /> {points} lượt
        </span>
      )}
    </button>
  );
}

function TerminalLog({
  lines,
  animate,
  label = 'Kết quả lệnh',
}: {
  lines?: string[];
  animate?: boolean;
  label?: string;
}) {
  return (
    <pre tabIndex={0} aria-label={label} className="max-h-60">
      {lines?.map((line, i) => (
        <span
          key={i}
          className={animate ? 'terminal-reveal' : undefined}
          style={
            animate
              ? ({
                  '--line-delay': Math.min(i, 8) * 110 + 'ms',
                } as CSSProperties)
              : undefined
          }
          data-warning={line.includes('⚠')}
        >
          {line}
          {'\n'}
        </span>
      ))}
    </pre>
  );
}

export function TerminalOutput({
  command,
  lines,
  animate,
}: {
  command?: string;
  lines?: string[];
  animate?: boolean;
}) {
  return (
    <div className="tool-terminal">
      <div className="terminal-console">
        {command && (
          <p className="terminal-prompt">
            <span aria-hidden>$</span> <code>{command}</code>
          </p>
        )}
        <TerminalLog lines={lines} animate={animate} />
        {command && (
          <p
            className={
              animate ? 'terminal-status terminal-reveal' : 'terminal-status'
            }
            style={
              animate
                ? ({
                    '--line-delay':
                      Math.min(lines?.length ?? 0, 9) * 110 + 'ms',
                  } as CSSProperties)
                : undefined
            }
          >
            <CircleCheck size={15} aria-hidden /> Đã có kết quả
          </p>
        )}
      </div>
    </div>
  );
}

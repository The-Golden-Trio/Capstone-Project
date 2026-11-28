import { useEffect, useRef, useState } from 'react';
import { Zap } from 'lucide-react';
import { cn } from '../lib/cn';

export interface ToonTurnsBarProps {
  /** Lượt còn lại (điểm thời gian của ca). */
  remaining: number;
  budget: number;
  minutesPerPoint: number;
  className?: string;
}

/** Thanh lượt của ca làm: cạn dần khi tiêu lượt; xanh trên 50%, vàng từ 25%, đỏ dưới 25%. */
export function ToonTurnsBar({
  remaining,
  budget,
  minutesPerPoint,
  className,
}: ToonTurnsBarProps) {
  const total = Number.isFinite(budget) ? Math.max(0, Math.floor(budget)) : 0;
  const left = Number.isFinite(remaining)
    ? Math.max(0, Math.min(total, Math.floor(remaining)))
    : 0;
  const ratio = total > 0 ? left / total : 0;
  const tone =
    ratio > 0.5
      ? 'bg-toon-mint'
      : ratio >= 0.25
        ? 'bg-toon-mustard'
        : 'bg-toon-coral';

  const previous = useRef(left);
  const [spent, setSpent] = useState(0);
  useEffect(() => {
    const cost = previous.current - left;
    previous.current = left;
    setSpent(Math.max(0, cost));
    if (cost <= 0) return;
    const id = window.setTimeout(() => setSpent(0), 1600);
    return () => window.clearTimeout(id);
  }, [left]);

  return (
    <div
      className={cn('flex min-w-0 items-center gap-2 text-toon-ink', className)}
    >
      <Zap
        size={15}
        strokeWidth={2.6}
        aria-hidden
        className="shrink-0 fill-toon-mustard text-toon-ink"
      />
      <div className="relative min-w-0 flex-1 sm:min-w-28 sm:max-w-44">
        <div
          role="progressbar"
          aria-label="Lượt còn lại"
          aria-valuemin={0}
          aria-valuemax={Math.max(1, total)}
          aria-valuenow={left}
          aria-valuetext={`còn ${left}/${total} lượt · 1 lượt khoảng ${minutesPerPoint} phút trong ca`}
          data-state={ratio > 0.5 ? 'ok' : ratio >= 0.25 ? 'warn' : 'low'}
          className="h-3.5 w-full overflow-hidden rounded-full border-[2.5px] border-toon-ink bg-toon-sand"
        >
          <div
            className={cn(
              'h-full transition-[width,background-color] duration-500 ease-out motion-reduce:transition-none',
              left > 0 && 'border-r-[2.5px] border-toon-ink',
              tone,
            )}
            style={{ width: `${ratio * 100}%` }}
          />
        </div>
        {spent > 0 && (
          <span
            data-turns-spent=""
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 grid h-5 min-w-8 -translate-x-1/2 -translate-y-1/2 animate-toon-pop place-items-center rounded-md border-2 border-toon-ink bg-toon-coral px-1.5 font-toon-body text-[11px] leading-none font-extrabold tabular-nums shadow-toon-sm motion-reduce:animate-none"
          >
            −{spent}
          </span>
        )}
      </div>
      <span className="shrink-0 text-xs font-extrabold tabular-nums">
        còn {left}/{total} lượt
      </span>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Timer } from 'lucide-react';
import type { SceneView } from '../../api/types';

export const LIVE_REPLY_SECONDS = 30;

export function useLiveReplyClock({
  conversation,
  turn,
  running,
  onExpire,
}: {
  conversation: SceneView['conversation'] | undefined;
  turn: number;
  running: boolean;
  onExpire: () => void;
}) {
  const live =
    conversation?.channel === 'call' || conversation?.channel === 'meet';
  const key = live
    ? [conversation.id, conversation.channel, conversation.turns, turn].join(
        ':',
      )
    : null;
  const duration = LIVE_REPLY_SECONDS * 1000;
  const progress = useRef<{ key: string; ms: number; expired: boolean } | null>(
    null,
  );
  const expiry = useRef(onExpire);
  const [display, setDisplay] = useState<{
    key: string;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    expiry.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    if (!key) {
      progress.current = null;
      setDisplay(null);
      return;
    }
    if (progress.current?.key !== key) {
      progress.current = { key, ms: duration, expired: false };
    }
    const clock = progress.current;
    if (!running || clock.expired) return;

    const deadline = performance.now() + clock.ms;
    const tick = () => {
      const ms = Math.max(0, deadline - performance.now());
      const seconds = Math.ceil(ms / 1000);
      setDisplay((previous) =>
        previous?.key === key && previous.seconds === seconds
          ? previous
          : { key, seconds },
      );
      if (ms === 0 && !clock.expired) {
        clock.expired = true;
        window.clearInterval(interval);
        window.clearTimeout(timeout);
        expiry.current();
      }
    };
    const interval = window.setInterval(tick, 200);
    const timeout = window.setTimeout(tick, clock.ms);
    return () => {
      clock.ms = Math.max(0, deadline - performance.now());
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [key, running, duration]);

  return key
    ? display?.key === key
      ? display.seconds
      : LIVE_REPLY_SECONDS
    : null;
}

export function LiveReplyTimer({ seconds }: { seconds: number }) {
  const urgent = seconds <= 10;
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-xl border-2 border-toon-ink/20 bg-toon-paper px-2.5 py-1.5 font-toon-body text-xs font-extrabold text-toon-ink">
      <Timer size={15} strokeWidth={2.6} aria-hidden className="shrink-0" />
      <span className="flex-1">
        {seconds ? 'Thời gian trả lời' : 'Hết giờ trả lời'}
      </span>
      <div
        className="hidden h-2 w-20 overflow-hidden rounded-full bg-toon-sand sm:block"
        aria-hidden
      >
        <div
          className={
            urgent
              ? 'h-full rounded-full bg-toon-coral'
              : 'h-full rounded-full bg-toon-mustard'
          }
          style={{ width: (seconds / LIVE_REPLY_SECONDS) * 100 + '%' }}
        />
      </div>
      <span
        role="timer"
        aria-label="Thời gian còn lại để trả lời"
        className={
          urgent
            ? 'shrink-0 rounded-md bg-toon-coral/30 px-1.5 tabular-nums'
            : 'shrink-0 rounded-md bg-toon-cream px-1.5 tabular-nums'
        }
      >
        00:{String(seconds).padStart(2, '0')}
      </span>
    </div>
  );
}

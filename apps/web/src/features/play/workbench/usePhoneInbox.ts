import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { TranscriptLine } from '../../../api/types';
import { isThreadChannel } from '../stage/form';

const desktopQuery = '(min-width: 64rem)';
const isDesktop = () => window.matchMedia?.(desktopQuery).matches ?? false;
function subscribeToDesktop(change: () => void) {
  const query = window.matchMedia?.(desktopQuery);
  query?.addEventListener?.('change', change);
  return () => query?.removeEventListener?.('change', change);
}

export function useUnreadMessages(
  lines: readonly TranscriptLine[],
  selected: boolean,
  mobileScene: boolean,
  initialReadThrough = 0,
) {
  const desktop = useSyncExternalStore(
    subscribeToDesktop,
    isDesktop,
    () => false,
  );
  const open = selected && (desktop || !mobileScene);
  const [readThrough, setReadThrough] = useState(initialReadThrough);
  const latest = lines[lines.length - 1]?.seq ?? 0;
  useEffect(() => {
    if (open) setReadThrough(latest);
    else if (latest < readThrough)
      setReadThrough(Math.min(latest, initialReadThrough));
  }, [initialReadThrough, latest, open, readThrough]);

  return open
    ? 0
    : lines.filter(
        (line) =>
          line.kind === 'npc' &&
          isThreadChannel(line.channel) &&
          line.seq > readThrough,
      ).length;
}

const RING_MS = 15_000;

export function useIncomingCall(key: string | null, onMissed: () => void) {
  const [handled, setHandled] = useState<string | null>(null);
  const missed = useRef(onMissed);
  useEffect(() => {
    missed.current = onMissed;
  }, [onMissed]);
  const ringing = key !== null && key !== handled;
  useEffect(() => {
    if (!ringing || key === null) return;
    const timer = window.setTimeout(() => {
      setHandled(key);
      missed.current();
    }, RING_MS);
    return () => window.clearTimeout(timer);
  }, [key, ringing]);

  return { ringing, accept: () => setHandled(key), markHandled: setHandled };
}

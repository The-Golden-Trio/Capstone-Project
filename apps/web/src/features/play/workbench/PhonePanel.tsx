import { type ReactNode, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Bell, ChevronRight, PhoneOff, Zap } from 'lucide-react';
import { castCharacters } from '../../../lib/toon';
import type { SceneView, ShiftRun, TranscriptLine } from '../../../api/types';
import { LiveReplyTimer } from '../LiveReplyTimer';
import { CallCard, IncomingCallCard } from '../stage/CallCard';
import { WaitingNote } from '../Stage';
import { ChatThread } from '../stage/ChatThread';
import { GlossaryText } from '../stage/GlossaryText';
import {
  clockTimeOf,
  conversationBeat,
  phoneNotifications,
  partnerThreadLines,
  threadLines,
} from '../stage/form';
import { PeoplePanel } from './Panels';
import type { ShiftReminder } from './useShiftReminders';

export function PhonePanel({
  run,
  scene,
  lines,
  current,
  queued,
  waiting,
  busy,
  blocked,
  clockHeld,
  liveReplySeconds,
  footer,
  editor,
  onAdvance,
  onReadComplete,
  onEnd,
  onPick,
  onSwitchChannel,
  incomingCall,
  reminders,
}: {
  run: ShiftRun;
  scene: SceneView;
  lines: TranscriptLine[];
  current: TranscriptLine | null;
  queued: number;
  waiting: string | null;
  busy: boolean;
  blocked: string | null;
  clockHeld: boolean;
  liveReplySeconds?: number | null;
  footer: ReactNode;
  editor?: ReactNode;
  onAdvance: () => void;
  onReadComplete?: (seq: number) => void;
  onEnd: () => void;
  onPick: (action: SceneView['actions'][number]) => void;
  onSwitchChannel?: (channel: 'chat' | 'call') => void;
  incomingCall?: { onAccept: () => void; onDecline?: () => void };
  reminders?: readonly ShiftReminder[];
}) {
  const cast = useMemo(
    () => castCharacters(run.cast, run.taskId),
    [run.cast, run.taskId],
  );
  const botNames = useMemo(
    () => new Map(scene.bots.map((bot) => [bot.id, bot.name])),
    [scene.bots],
  );
  const [showNotifications, setShowNotifications] = useState(false);
  const notifications = useMemo(() => {
    const transcript = phoneNotifications(lines, botNames, run.cast)
      .reverse()
      .map((item) => ({
        key: `line-${item.seq}`,
        label: `${item.label} · ${item.name}`,
        time: clockTimeOf(scene.clock, item.at) ?? '',
        text: item.text,
      }));
    const appointments = (reminders ?? [])
      .filter((item) => item.notified)
      .map((item) => ({
        key: `reminder-${item.id}`,
        label: 'Đến giờ hẹn',
        time: item.time,
        text: item.title,
      }));
    return [...transcript, ...appointments].sort((a, b) =>
      b.time.localeCompare(a.time),
    );
  }, [lines, botNames, run.cast, scene.clock, reminders]);
  const botIds = useMemo(() => new Set(botNames.keys()), [botNames]);
  const conversation = scene.conversation;
  const channel = conversation?.channel ?? scene.node?.channel;
  const callContext = conversation
    ? conversation.id.startsWith('conv:')
      ? conversation.id
      : 'conv:' + conversation.id
    : 'node:' + scene.node?.id;
  const beat = conversationBeat(lines, current, botIds);
  const callBeat =
    channel === 'call' &&
    !waiting &&
    (beat?.context === callContext ||
      (beat?.channel === 'call' &&
        beat.speaker === conversation?.people[0]?.slot))
      ? beat
      : null;
  const [visibleChars, setVisibleChars] = useState(0);
  useEffect(() => {
    const text = callBeat?.text ?? '';
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setVisibleChars(text.length);
      return;
    }
    setVisibleChars(0);
    const timer = window.setInterval(() => {
      setVisibleChars((count) => {
        if (count + 2 >= text.length) {
          window.clearInterval(timer);
          return text.length;
        }
        return count + 2;
      });
    }, 16);
    return () => window.clearInterval(timer);
  }, [callBeat?.seq, callBeat?.text]);
  const phone = channel === 'chat' || channel === 'group' || channel === 'call';
  const nameOf = (slot: string) =>
    run.cast.find((person) => person.slot === slot)?.name ?? slot;
  const partner =
    scene.conversation?.people[0]?.slot ??
    scene.node?.speaker.slot ??
    beat?.speaker ??
    '';
  const end = scene.conversation ? onEnd : undefined;
  const notificationPageOpen = !phone && showNotifications;
  useEffect(() => {
    if (phone) setShowNotifications(false);
  }, [phone]);
  if (incomingCall) {
    return (
      <section
        aria-label="Chat"
        className="flex h-full min-h-0 flex-col bg-toon-cream"
      >
        <IncomingCallCard
          look={cast.get(partner)}
          name={nameOf(partner)}
          {...incomingCall}
        />
      </section>
    );
  }
  return (
    <section
      aria-label="Chat"
      className="flex h-full min-h-0 flex-col bg-toon-paper"
    >
      {!phone && !notificationPageOpen && !editor && (
        <button
          type="button"
          onClick={() => setShowNotifications(true)}
          className="flex min-h-11 w-full shrink-0 items-center gap-2 border-b-2 border-toon-ink/25 bg-toon-cream px-3.5 text-left font-toon text-sm font-extrabold text-toon-ink hover:bg-toon-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-toon-ink"
        >
          <Bell size={17} aria-hidden />
          <span className="flex-1">Thông báo</span>
          <ChevronRight size={17} aria-hidden />
        </button>
      )}
      {editor ? (
        editor
      ) : notificationPageOpen ? (
        <>
          <header className="flex min-h-12 shrink-0 items-center gap-2 border-b-2 border-toon-ink bg-toon-cream px-3">
            <button
              type="button"
              aria-label="Quay về Chat"
              onClick={() => setShowNotifications(false)}
              className="grid size-8 shrink-0 place-items-center rounded-lg border-2 border-toon-ink bg-toon-paper hover:bg-toon-sand"
            >
              <ArrowLeft size={17} aria-hidden />
            </button>
            <h2 className="font-toon font-extrabold text-toon-ink">
              Thông báo
            </h2>
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto p-3">
            {notifications.length ? (
              <ul aria-label="Lịch sử thông báo" className="grid gap-2">
                {notifications.map((item) => (
                  <li
                    key={item.key}
                    className="rounded-xl border-2 border-toon-ink bg-toon-cream px-3 py-2 text-sm text-toon-ink"
                  >
                    <div className="flex justify-between gap-2 font-bold">
                      <span>{item.label}</span>
                      <span className="shrink-0 tabular-nums">{item.time}</span>
                    </div>
                    <p className="mt-0.5 wrap-break-word">{item.text}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-3 text-center text-sm text-toon-ink-soft">
                Chưa có thông báo.
              </p>
            )}
          </div>
        </>
      ) : !phone ? (
        <>
          <div className="min-h-0 flex-1 overflow-y-auto bg-toon-paper">
            <PeoplePanel
              scene={scene}
              lines={lines}
              blocked={blocked}
              busy={busy}
              onPick={onPick}
            />
          </div>
          <footer className="shrink-0 border-t border-toon-ink/15 bg-toon-cream/60 px-3 py-2 text-center text-xs font-bold text-toon-ink-soft">
            <span className="inline-flex items-center justify-center gap-1">
              3 tin nhắn / 1 lượt
              <Zap
                size={12}
                strokeWidth={2.6}
                aria-hidden
                className="fill-toon-mustard text-toon-ink"
              />
            </span>
          </footer>
        </>
      ) : channel === 'call' ? (
        <div className="flex min-h-0 flex-1 flex-col bg-toon-cream/60">
          {!busy && queued === 0 && liveReplySeconds != null && (
            <div className="shrink-0 border-b border-toon-ink/15 bg-toon-paper px-2.5 py-2">
              <LiveReplyTimer seconds={liveReplySeconds} />
            </div>
          )}
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-3 py-3 sm:px-4">
            <div className="my-auto grid gap-3 pb-1">
              <CallCard
                look={cast.get(partner)}
                name={nameOf(partner)}
                callKey={scene.conversation?.id ?? beat?.context ?? partner}
                live
                held={clockHeld}
                variant="phone"
                expression={
                  callBeat?.kind === 'npc' ? callBeat.expression : undefined
                }
              />
            </div>
          </div>
          {(callBeat || waiting || queued > 0 || footer || end) && (
            <div className="flex shrink-0 flex-col gap-2 border-t-2 border-toon-ink bg-toon-paper px-2.5 py-2">
              {waiting && (
                <div className="p-2">
                  <WaitingNote label={waiting} />
                </div>
              )}
              {callBeat && (
                <p
                  aria-live="polite"
                  className="rounded-[18px] border-2 border-toon-ink bg-toon-paper px-3.5 py-2.5 text-sm font-semibold leading-relaxed text-toon-ink shadow-toon-sm max-h-[min(24dvh,11rem)] overflow-y-auto"
                >
                  <GlossaryText
                    text={callBeat.text}
                    visible={visibleChars}
                    glossary={scene.glossary}
                  />
                </p>
              )}
              {queued > 0 && (
                <button
                  id="stage-dialog"
                  type="button"
                  onClick={() => {
                    if (callBeat && visibleChars < callBeat.text.length)
                      setVisibleChars(callBeat.text.length);
                    else onAdvance();
                  }}
                  className="min-h-10 justify-self-end rounded-xl border-2 border-toon-ink bg-toon-mustard px-3 font-toon text-sm font-extrabold text-toon-ink shadow-toon-sm transition-shadow hover:shadow-toon focus-visible:outline-none focus-visible:shadow-toon-focus"
                >
                  Nghe tiếp
                </button>
              )}
              {footer}
              {end && (
                <button
                  type="button"
                  onClick={end}
                  disabled={busy || queued > 0}
                  aria-label="Kết thúc trò chuyện"
                  data-autoplay="end-conversation"
                  className="inline-flex min-h-10 items-center justify-center gap-2 self-center rounded-full border-2 border-toon-ink bg-toon-coral px-5 font-toon text-sm font-extrabold text-toon-ink shadow-toon-sm transition-shadow hover:shadow-toon focus-visible:outline-none focus-visible:shadow-toon-focus disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
                >
                  <PhoneOff size={15} strokeWidth={2.7} aria-hidden />
                  Cúp máy
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <ChatThread
          embedded
          lines={
            channel === 'group'
              ? threadLines(lines, botIds, null)
              : partnerThreadLines(
                  lines,
                  partner,
                  scene.conversation
                    ? scene.conversation.id.startsWith('conv:')
                      ? scene.conversation.id
                      : `conv:${scene.conversation.id}`
                    : null,
                )
          }
          clock={scene.clock}
          group={channel === 'group'}
          partner={partner}
          members={(scene.conversation?.people ?? []).map(
            (person) => person.name,
          )}
          memberSlots={(scene.conversation?.people ?? []).map(
            (person) => person.slot,
          )}
          nameOf={nameOf}
          cast={cast}
          botNames={botNames}
          glossary={scene.glossary}
          more={queued > 0}
          waiting={waiting}
          quiet={false}
          onTap={onAdvance}
          onEnd={end}
          endDisabled={busy || queued > 0}
          onCall={
            scene.conversation && channel === 'chat' && onSwitchChannel
              ? () => onSwitchChannel('call')
              : undefined
          }
          callDisabled={busy || queued > 0}
        />
      )}
      {!editor && phone && channel !== 'call' && footer && (
        <div className="shrink-0 border-t-2 border-toon-ink bg-toon-paper px-2.5 py-2">
          {footer}
        </div>
      )}
    </section>
  );
}

/**
 * Sân khấu ca làm theo theme "Cartoon viền đen": bối cảnh nơi làm việc phủ
 * nền, nhân vật đang nói đứng bên trái (emote theo biểu cảm của nhịp), nhật
 * ký thoại dạng bong bóng bên phải, hộp thoại có bảng tên ở dưới. Bấm hộp
 * thoại (hay Space/Enter) để qua nhịp (seed khối C3).
 */
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Bot, Moon, Sun, Sunrise, Sunset } from 'lucide-react';
import {
  CaptionStrip,
  Character,
  DialogueBox,
  EXPRESSION_MOTION,
  Emote,
  NameTag,
  SceneBackdrop,
  SpeechBubble,
  cn,
  type Expression,
} from '@datn/ui';
import type { SceneView, ShiftRun, TranscriptLine } from '../../api/types';
import {
  castCharacters,
  characterArt,
  type ToonCharacter,
} from '../../lib/toon';
import {
  botArt,
  sceneBackdrop,
  shiftDisplayDate,
} from '../../lib/presentation';
import { Avatar, BotAvatar } from './stage/Avatar';
import { BotNotice } from './stage/BotNotice';
import { conversationBeat, isBotLine, phoneNotifications } from './stage/form';
import { GlossaryText } from './stage/GlossaryText';

export { Avatar };

const PERIOD_STYLE = {
  Sáng: { icon: Sunrise, color: 'bg-toon-sky' },
  Trưa: { icon: Sun, color: 'bg-toon-mustard' },
  Chiều: { icon: Sunset, color: 'bg-toon-coral-light' },
  Tối: { icon: Moon, color: 'bg-toon-lilac' },
};
export type StagePeriod = keyof typeof PERIOD_STYLE;

/** Chữ hiện dần như đang nói; giảm chuyển động thì hiện ngay. */
function useTypewriter(text: string, key: number) {
  const [progress, setProgress] = useState({ key, text, count: text.length });
  const count =
    progress.key === key && progress.text === text ? progress.count : 0;
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setProgress({ key, text, count: text.length });
      return;
    }
    setProgress({ key, text, count: 0 });
    const id = window.setInterval(() => {
      setProgress((previous) => {
        if (previous.count >= text.length) {
          window.clearInterval(id);
          return previous;
        }
        return { key, text, count: previous.count + 2 };
      });
    }, 16);
    return () => window.clearInterval(id);
  }, [text, key]);
  return {
    visible: text.slice(0, count),
    done: count >= text.length,
    finish: () => setProgress({ key, text, count: text.length }),
  };
}

export function Stage({
  run,
  clock,
  lines,
  current,
  queued,
  waitingLabel,
  conversationChannel,
  talking,
  quiet = false,
  inactive = false,
  bots = [],
  glossary = [],
  footer,
  onAdvance,
  replyBubble = false,
  playerTurn = false,
  chatOpen = false,
  reminderOpen = false,
  ringingCaller,
  periodOverride,
  onReadComplete,
  phone = false,
}: {
  run: ShiftRun;
  clock?: SceneView['clock'];
  lines: TranscriptLine[];
  current: TranscriptLine | null;
  queued: number;
  waitingLabel: string | null;
  /** Kênh của cuộc trò chuyện đang mở (đổi bối cảnh khi gặp, họp). */
  conversationChannel?: TranscriptLine['channel'] | null;
  /** Ai đang nói với người chơi, để chọn bối cảnh riêng của seed. */
  talking?: { channel: 'chat' | 'call' | 'meet' | 'group'; slots: string[] };
  /** Đang chọn phương án có đếm giờ: cất các câu cũ để chỉ còn câu hỏi. */
  quiet?: boolean;
  inactive?: boolean;
  bots?: SceneView['bots'];
  glossary?: SceneView['glossary'];
  /** Lượt mẫu đang chờ người trình bày: đồng hồ cuộc gọi đứng yên. */
  clockHeld?: boolean;
  footer?: ReactNode;
  onAdvance: () => void;
  replyBubble?: boolean;
  playerTurn?: boolean;
  chatOpen?: boolean;
  reminderOpen?: boolean;
  ringingCaller?: string;
  periodOverride?: StagePeriod;
  onReadComplete?: (seq: number) => void;
  phone?: boolean;
}) {
  const cast = useMemo(() => castCharacters(run.cast), [run.cast]);
  const nameOf = useMemo(() => {
    const m = new Map(run.cast.map((c) => [c.slot, c.name]));
    return (slot: string) => m.get(slot) ?? slot;
  }, [run.cast]);

  // Người đứng trên sân khấu: người đang nói, hoặc người nói gần nhất.
  const botNames = useMemo(
    () => new Map(bots.map(({ id, name }) => [id, name])),
    [bots],
  );
  // Chỉ người gặp trực tiếp mới đứng trên sân khấu; chat và gọi điện có khung riêng.
  const onStage = useMemo(() => {
    for (let i = lines.length - 1; i >= 0; i--)
      if (lines[i].kind === 'npc')
        return !lines[i].channel || lines[i].channel === 'meet'
          ? lines[i]
          : null;
    return null;
  }, [lines]);
  const botIds = useMemo(() => new Set(bots.map(({ id }) => id)), [bots]);
  // Tin bot hiện thành thẻ thông báo; hộp thoại giữ nhịp trò chuyện trước nó.
  const notice = current && isBotLine(current, botIds) ? current : null;
  const latestLine = lines[lines.length - 1];
  const notifications = useMemo(
    () => phoneNotifications(lines, botNames, run.cast),
    [lines, botNames, run.cast],
  );
  const push = notifications[notifications.length - 1];
  const pushSequence = push?.seq;
  const [expiredPush, setExpiredPush] = useState<number>();
  useEffect(() => {
    if (pushSequence === undefined) return;
    const timer = window.setTimeout(() => setExpiredPush(pushSequence), 6500);
    return () => window.clearTimeout(timer);
  }, [pushSequence]);
  const showPush =
    !reminderOpen &&
    push &&
    push.channel !== 'call' &&
    push.seq === latestLine?.seq &&
    push.seq !== expiredPush;
  const notification = ringingCaller ? (
    <BotNotice
      channel="call"
      label="Cuộc gọi đến"
      name={ringingCaller}
      text="Đang đổ chuông…"
    />
  ) : (
    showPush && (
      <div className={cn(chatOpen && 'lg:hidden')}>
        <BotNotice
          key={push.seq}
          name={push.name}
          label={push.label}
          text={push.text}
          art={push.phone ? undefined : botArt(push.speaker)}
          channel={push.phone ? push.channel : undefined}
        />
      </div>
    )
  );
  const latestBeat = conversationBeat(lines, current, botIds);
  const beat =
    latestBeat?.channel === 'chat' ||
    latestBeat?.channel === 'group' ||
    latestBeat?.channel === 'call'
      ? null
      : latestBeat;
  const typing = waitingLabel && queued === 0;
  const speaking = beat?.kind === 'npc' ? beat : null;
  const narration = beat?.kind === 'scene' || beat?.kind === 'system';
  const currentName = narration ? '' : nameOf(beat?.speaker ?? '');
  const actor = onStage ? cast.get(onStage.speaker) : undefined;
  const speakerLook = beat ? cast.get(beat.speaker) : undefined;
  const expression = (speaking?.expression ?? 'binh_thuong') as Expression;

  const tw = useTypewriter(beat?.text ?? '', beat?.seq ?? -1);
  // Khung tin nhắn hiện nguyên tin, không chạy chữ.
  const done = tw.done;
  const beatSeq = beat?.seq;
  useEffect(() => {
    if (inactive || phone || !done || queued > 0 || beatSeq === undefined)
      return;
    onReadComplete?.(beatSeq);
  }, [beatSeq, done, inactive, onReadComplete, phone, queued]);
  const backdrop = sceneBackdrop({
    seedId: run.taskId,
    channel: conversationChannel,
    talking,
    lines,
  });

  // Bàn phím: Space/Enter qua nhịp, trừ khi đang gõ trong ô nhập.
  useEffect(() => {
    if (inactive) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (
        t.closest(
          'input, textarea, select, button, [contenteditable], dialog, [role="dialog"], [data-workbench]',
        )
      )
        return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (!done) tw.finish();
        else if (queued > 0) onAdvance();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tw, done, queued, onAdvance, inactive]);

  const tap = () => {
    if (!done) tw.finish();
    else if (queued > 0) onAdvance();
  };

  const dialogueFrame =
    'flex h-28 flex-col overflow-visible bg-toon-paper! pb-3! pt-6! @3xl:pt-5! [&>div:last-of-type]:flex [&>div:last-of-type]:flex-col [&>div:last-of-type]:min-h-0 [&>div:last-of-type]:flex-1 [&>div:last-of-type]:overflow-y-auto [&>span:last-child]:right-2';
  const past = lines.filter((l) => l !== beat && l !== notice);
  const phoneContexts = new Set(
    lines
      .filter((line) => ['chat', 'group', 'call'].includes(line.channel ?? ''))
      .map((line) => line.context),
  );
  const dialogueTag = narration ? (
    <NameTag name="Hệ thống" color="var(--color-toon-sand)" />
  ) : (
    <span className="flex items-end gap-2">
      {/* Điện thoại không có nhân vật đứng: mặt và emote đi cùng bảng tên. */}
      {speakerLook && (
        <span className="relative -translate-y-3 @3xl:hidden">
          <Avatar
            src={characterArt(speakerLook, speaking?.expression)}
            color={speakerLook.color}
            size={48}
            className={cn(
              speaking &&
                EXPRESSION_MOTION[expression] === 'hop' &&
                'animate-toon-hop',
              speaking &&
                EXPRESSION_MOTION[expression] === 'shake' &&
                'animate-toon-shake',
            )}
          />
          {speaking && expression !== 'binh_thuong' && (
            <span key={speaking.seq} className="absolute -left-4 -top-10">
              <Emote expression={expression} size={40} />
            </span>
          )}
        </span>
      )}
      <NameTag name={currentName} color={speakerLook?.color} />
    </span>
  );

  if (phone) {
    return (
      <section
        aria-label="Diễn biến ca làm"
        className="@container relative flex min-h-0 flex-1 flex-col"
      >
        <SceneBackdrop
          src={sceneBackdrop({ seedId: run.taskId, channel: null, lines: [] })}
          dim={0.6}
          className="flex min-h-0 flex-1 flex-col"
        >
          {clock && (
            <StageClock
              clock={clock}
              date={shiftDisplayDate(run.taskId)}
              periodOverride={periodOverride}
            />
          )}
          {notification}
        </SceneBackdrop>
      </section>
    );
  }

  return (
    <section
      aria-label="Diễn biến ca làm"
      className="@container relative flex min-h-0 flex-1 flex-col"
    >
      <SceneBackdrop
        src={backdrop}
        dim={0.6}
        className="flex min-h-0 flex-1 flex-col"
      >
        {clock && (
          <StageClock
            clock={clock}
            date={shiftDisplayDate(run.taskId)}
            periodOverride={periodOverride}
          />
        )}
        {notification}
        {/* Đọc trọn câu một lần cho trình đọc màn hình, không theo từng chữ đang gõ. */}
        <p className="sr-only" aria-live="polite">
          {beat && !typing
            ? narration
              ? beat.text
              : `${currentName}: ${beat.text}`
            : ''}
        </p>
        <>
          <div className="relative flex min-h-0 flex-1">
            {/* Nhân vật: lớn trên màn rộng, ẩn trên điện thoại để nhường chỗ chữ. */}
            {actor && onStage && speaking && (
              <div className="pointer-events-none absolute -bottom-14 left-[2%] z-10 hidden h-[min(88%,560px)] @3xl:block">
                <Character
                  src={characterArt(actor, speaking?.expression)}
                  name={nameOf(onStage.speaker)}
                  height="100%"
                  dimmed={!speaking || playerTurn}
                  flip={actor.facing === 'left'}
                  motion={speaking ? EXPRESSION_MOTION[expression] : 'none'}
                  beat={speaking?.seq}
                  emote={
                    speaking && expression !== 'binh_thuong' ? (
                      <Emote expression={expression} size={64} />
                    ) : null
                  }
                />
              </div>
            )}
            {!footer && !typing && (
              <Backlog
                past={past.filter((line) => !phoneContexts.has(line.context))}
                quiet={quiet}
                nameOf={nameOf}
                cast={cast}
                botNames={botNames}
                glossary={glossary}
              />
            )}
            {footer && <Tray bubble={replyBubble}>{footer}</Tray>}
          </div>

          <div className="relative z-20 px-3 pb-3 pt-5 @md:px-5 @md:pb-4 @3xl:pt-2 [@media(max-height:760px)]:pb-2 [@media(max-height:760px)]:pt-2 [@media(max-height:760px)]:@md:pb-2">
            <div
              className={cn(
                'relative',
                (!done || queued > 0) && 'cursor-pointer',
              )}
              onClick={(event) => {
                if (
                  event.target instanceof Element &&
                  event.target.closest('button, a')
                )
                  return;
                tap();
              }}
            >
              <button
                id="stage-dialog"
                type="button"
                onClick={tap}
                aria-label={done ? 'Nghe nhịp tiếp theo' : 'Hiện trọn câu'}
                tabIndex={done && queued === 0 ? -1 : 0}
                className="absolute bottom-1 right-1 z-[1] size-10 rounded-xl focus-visible:outline-none focus-visible:shadow-toon-focus"
              />
              {typing ? (
                <DialogueBox
                  tag={speaking ? dialogueTag : undefined}
                  className={dialogueFrame}
                >
                  <WaitingNote label={waitingLabel} />
                </DialogueBox>
              ) : beat ? (
                <DialogueBox
                  narration={narration}
                  more={done && queued > 0}
                  tag={dialogueTag}
                  className={dialogueFrame}
                >
                  <p
                    className={cn(
                      'stage-dialogue-text my-auto max-h-[2.8em] shrink-0 overflow-y-auto break-words text-left text-xl leading-[1.4] text-wrap @md:text-2xl',
                      queued > 0 && 'pr-3 sm:pr-1',
                    )}
                  >
                    {narration && <span aria-hidden>***</span>}
                    {speaking ? (
                      <GlossaryText
                        text={speaking.text}
                        visible={tw.visible.length}
                        glossary={glossary}
                      />
                    ) : (
                      tw.visible
                    )}
                    {narration && tw.done && <span aria-hidden>***</span>}
                    {!tw.done && (
                      <span
                        aria-hidden
                        className="ml-0.5 inline-block w-2 animate-pulse bg-toon-ink/70"
                      >
                        &nbsp;
                      </span>
                    )}
                  </p>
                </DialogueBox>
              ) : (
                <DialogueBox
                  narration
                  more={queued > 0}
                  className={dialogueFrame}
                >
                  {notice
                    ? 'Có thông báo mới.'
                    : footer
                      ? 'Bạn có thể tiếp tục.'
                      : 'Ca làm sắp bắt đầu.'}
                </DialogueBox>
              )}
            </div>
          </div>
        </>
      </SceneBackdrop>
    </section>
  );
}

function Tray({ children, bubble }: { children: ReactNode; bubble: boolean }) {
  return (
    <div
      className={cn(
        'absolute z-20 flex max-h-[calc(100%_-_1rem)] flex-col rounded-2xl border-[3px] border-toon-ink bg-toon-cream motion-safe:animate-toon-slide',
        bubble
          ? 'bottom-3 right-3 w-[calc(75%_-_1.125rem)] min-w-[min(15rem,calc(100%_-_1.5rem))] drop-shadow-[4px_4px_0_var(--color-toon-ink)] before:pointer-events-none before:absolute before:-bottom-3 before:right-6 before:h-3 before:w-6 before:bg-toon-ink before:[clip-path:polygon(0_0,100%_0,50%_100%)] after:pointer-events-none after:absolute after:-bottom-2 after:right-[calc(1.5rem_+_3px)] after:h-[9px] after:w-[18px] after:bg-toon-cream after:[clip-path:polygon(0_0,100%_0,50%_100%)] @md:right-5 @md:w-[calc(75%_-_1.875rem)] @3xl:w-[min(34.5%,20.25rem)]'
          : 'inset-x-3 bottom-2 shadow-toon @md:inset-x-5 @3xl:bottom-1 @3xl:left-auto @3xl:w-[min(46%,27rem)]',
      )}
    >
      <div
        className={cn(
          'min-h-0 overflow-y-auto',
          bubble
            ? 'p-2.5 [@media(max-height:760px)]:p-1.5'
            : 'px-3.5 py-2.5 [@media(max-height:760px)]:py-1.5',
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function WaitingNote({ label }: { label: string }) {
  return (
    <span role="status" className="my-auto flex items-center gap-2">
      <TypingDots />
      <span className="sr-only">{label}</span>
    </span>
  );
}

function TypingDots() {
  return (
    <span aria-hidden className="inline-flex gap-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-2 motion-safe:animate-bounce rounded-full border-2 border-toon-ink bg-toon-mustard"
          style={{ animationDelay: `${i * 0.12}s` }}
        />
      ))}
    </span>
  );
}

/** Số câu đã qua để lại trên sân khấu; phần còn lại xem trong sổ tay. */
const BACKLOG_VISIBLE = 2;
/** Lời người chơi cũ hơn số câu này thì không còn giữ trên điện thoại. */
const MOBILE_PLAYER_WINDOW = 4;

function minutesOf(time: string) {
  const match = /^(\d{1,2}):([0-5]\d)$/.exec(time);
  return match ? (Number(match[1]) % 24) * 60 + Number(match[2]) : 0;
}

const shortDate = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: '2-digit',
  timeZone: 'UTC',
});
const weekday = new Intl.DateTimeFormat('vi-VN', {
  weekday: 'long',
  timeZone: 'UTC',
});

function StageClock({
  clock,
  date,
  periodOverride,
}: {
  clock: SceneView['clock'];
  date?: string;
  periodOverride?: StagePeriod;
}) {
  const total = Number.isFinite(clock.budget)
    ? Math.max(0, Math.floor(clock.budget))
    : 0;
  const left = Number.isFinite(clock.remaining)
    ? Math.max(0, Math.min(total, Math.floor(clock.remaining)))
    : 0;
  const late = total > 0 && left / total <= 0.2;
  const current = minutesOf(clock.time);
  const hourAngle = (current % 720) / 2;
  const minuteAngle = (current % 60) * 6;
  const hour = current / 60;
  const period =
    periodOverride ??
    (hour < 5 || hour >= 18
      ? 'Tối'
      : hour < 11.5
        ? 'Sáng'
        : hour < 13
          ? 'Trưa'
          : 'Chiều');
  const { icon: PeriodIcon, color } = PERIOD_STYLE[period];
  const sceneDate = date ? new Date(date) : null;
  const [day, month] = sceneDate ? shortDate.format(sceneDate).split('/') : [];

  return (
    <div className="pointer-events-none absolute inset-x-3 top-3 z-30 flex items-start justify-between gap-2.5 @md:inset-x-5">
      <div className="flex items-stretch overflow-hidden rounded-xl border-[3px] border-toon-ink bg-toon-paper font-toon font-extrabold leading-none text-toon-ink shadow-toon-sm">
        {sceneDate && (
          <div className="inline-flex flex-col items-center justify-center gap-0.5 border-r-2 border-toon-ink px-2.5 @md:px-3">
            <time dateTime={date} className="flex items-baseline tabular-nums">
              <span className="text-[1.4rem] tracking-tight @md:text-[1.65rem]">
                {day}
              </span>
              <span className="ml-0.5 text-[11px] @md:text-xs">/{month}</span>
            </time>
            <span className="whitespace-nowrap text-xs leading-none @md:text-sm">
              {weekday.format(sceneDate)}
            </span>
          </div>
        )}
        <div
          className={cn(
            'grid size-11 shrink-0 place-items-center @md:size-12',
            color,
          )}
        >
          <PeriodIcon
            role="img"
            aria-label={period}
            strokeWidth={2.5}
            className="size-6 text-toon-ink @md:size-7"
          />
        </div>
      </div>

      <div
        role="group"
        aria-label={`Giờ trong ca ${clock.time}`}
        className="relative flex flex-col items-center"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 64 64"
          className="size-14 shrink-0 overflow-visible @md:size-[72px]"
        >
          <circle cx="34" cy="35" r="29" className="fill-toon-ink" />
          <circle
            cx="32"
            cy="32"
            r="29"
            className="fill-toon-cream stroke-toon-ink"
            strokeWidth="3"
          />
          {Array.from({ length: 12 }, (_, i) => (
            <line
              key={i}
              data-clock-tick=""
              x1="32"
              y1="9"
              x2="32"
              y2={i % 3 === 0 ? 14 : 12}
              transform={`rotate(${i * 30} 32 32)`}
              className="stroke-toon-ink"
              strokeWidth={i % 3 === 0 ? 2.5 : 1.5}
              strokeLinecap="round"
            />
          ))}
          <line
            data-clock-hand="hour"
            x1="32"
            y1="33"
            x2="32"
            y2="19"
            className="origin-center stroke-toon-ink transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ transform: `rotate(${hourAngle}deg)` }}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <line
            data-clock-hand="minute"
            x1="32"
            y1="35"
            x2="32"
            y2="13"
            className="origin-center stroke-toon-ink transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ transform: `rotate(${minuteAngle}deg)` }}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="32" cy="32" r="3.2" className="fill-toon-ink" />
        </svg>
        <span
          className={cn(
            '-mt-2.5 rounded-full border-2 border-toon-ink px-1.5 py-px font-toon text-[11px] font-extrabold leading-none tabular-nums text-toon-ink shadow-toon-sm @md:text-xs',
            late ? 'bg-toon-coral-light' : 'bg-toon-paper',
          )}
        >
          {clock.time}
        </span>
      </div>
    </div>
  );
}

/**
 * Lời thoại gần nhất trên sân khấu: chỉ hai câu cuối (mờ dần ở màn rộng) để
 * người chơi không bị một mớ chữ đập vào mắt.
 */
function Backlog({
  past,
  quiet,
  tightTop = false,
  nameOf,
  cast,
  botNames,
  glossary,
}: {
  past: TranscriptLine[];
  quiet: boolean;
  /** Phía trên đã có thẻ cuộc gọi, không cần chừa chỗ cho nút lịch sử. */
  tightTop?: boolean;
  nameOf: (slot: string) => string;
  cast: Map<string, ToonCharacter>;
  botNames: Map<string, string>;
  glossary: SceneView['glossary'];
}) {
  const latest = past.slice(-BACKLOG_VISIBLE);
  // Trên điện thoại chỉ có chỗ cho câu mới nhất, nhưng lời người chơi vừa gửi
  // phải còn đó tới lần gửi sau, nếu chưa quá xa.
  const lastPlayer = past
    .slice(-MOBILE_PLAYER_WINDOW)
    .filter((line) => line.kind === 'player')
    .pop();
  const visible =
    lastPlayer && !latest.includes(lastPlayer)
      ? [lastPlayer, ...latest]
      : latest;
  const recent = quiet
    ? visible.filter(
        (line) => line.kind === 'system' && botNames.has(line.speaker),
      )
    : visible;
  return (
    <div
      className={cn(
        'relative z-0 ml-auto flex min-h-0 w-full flex-col justify-end px-3 pb-16 @md:px-5 @3xl:w-[min(58%,600px)] @3xl:pb-8 @3xl:pr-6 @3xl:pt-14',
        // Màn gọi đã có thẻ cuộc gọi chừa chỗ cho nút lịch sử ở trên.
        tightTop ? 'pt-2 @max-3xl:pb-8' : 'pt-14',
        // Chọn phương án: câu hỏi đã ở hộp thoại, không để chữ cũ lọt phía sau.
        quiet && '@max-3xl:hidden',
      )}
      aria-label="Lời thoại gần nhất"
    >
      <ol className="flex flex-col gap-4">
        {recent.map((l, i) => (
          <li
            key={l.seq}
            className={cn(
              'animate-toon-slide transition-opacity',
              // Màn gọi hẹp chỉ đủ chỗ cho lời người chơi vừa gửi.
              tightTop &&
                lastPlayer &&
                i === recent.length - 1 &&
                l !== lastPlayer &&
                '@max-3xl:hidden',
              // Câu cũ mờ đi trên sân khấu rộng; hẹp thì chỉ giữ câu rõ nét.
              i < recent.length - 1 &&
                (l === lastPlayer
                  ? latest.includes(l)
                    ? '@3xl:opacity-60'
                    : '@3xl:hidden'
                  : '@max-3xl:hidden @3xl:opacity-60'),
            )}
          >
            <Line
              line={l}
              name={l.kind === 'npc' ? nameOf(l.speaker) : ''}
              look={l.kind === 'npc' ? cast.get(l.speaker) : undefined}
              bot={l.kind === 'system' ? botNames.get(l.speaker) : undefined}
              glossary={glossary}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}

function Line({
  line,
  name,
  look,
  bot,
  glossary,
}: {
  line: TranscriptLine;
  name: string;
  look?: ToonCharacter;
  bot?: string;
  glossary: SceneView['glossary'];
}) {
  if (line.kind === 'player') {
    return (
      <div className="ml-auto flex max-w-[85%] flex-col items-end">
        <span className="mb-1 mr-2 rounded-full border-2 border-toon-ink bg-toon-paper px-2 font-toon text-xs font-extrabold leading-5 text-toon-ink">
          Bạn
        </span>
        <SpeechBubble side="right" className="break-words">
          {line.text}
        </SpeechBubble>
      </div>
    );
  }
  if (line.kind === 'scene' || (line.kind === 'system' && !bot)) {
    return (
      <CaptionStrip className="bg-toon-paper!">
        <span className="mr-1.5 rounded-full bg-toon-sand px-1.5 py-0.5 text-xs font-bold not-italic text-toon-ink">
          Hệ thống
        </span>
        <span aria-hidden>***</span>
        {line.text}
        <span aria-hidden>***</span>
      </CaptionStrip>
    );
  }
  if (line.kind === 'system' && bot) {
    return (
      <div className="flex items-start gap-2 rounded-xl border-2 border-toon-ink bg-[#e2eeef] px-3 py-2 text-toon-ink shadow-toon-sm">
        {botArt(line.speaker) ? (
          <BotAvatar src={botArt(line.speaker) ?? ''} size={32} />
        ) : (
          <Bot
            size={20}
            className="mt-0.5 shrink-0 text-[#28596a]"
            aria-hidden
          />
        )}
        <div className="min-w-0">
          <p className="font-toon text-sm font-extrabold">{bot}</p>
          <p className="break-words text-sm font-semibold">{line.text}</p>
        </div>
      </div>
    );
  }
  return (
    <div className="flex max-w-[88%] items-end gap-2">
      {look && (
        <Avatar src={characterArt(look, line.expression)} color={look.color} />
      )}
      <div className="min-w-0">
        <span
          className="mb-1 ml-2 inline-block rounded-full border-2 border-toon-ink px-2 font-toon text-xs font-extrabold leading-5 text-toon-ink first-letter:uppercase"
          style={{ backgroundColor: look?.color ?? '#fffaf0' }}
        >
          {name}
        </span>
        <SpeechBubble className="break-words">
          <GlossaryText text={line.text} glossary={glossary} />
        </SpeechBubble>
      </div>
    </div>
  );
}

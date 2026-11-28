/**
 * Khung tin nhắn cho kênh chat và nhóm chat: bong bóng trái (người khác) và
 * phải (bạn), mặt nhỏ bên cạnh, nhóm chat có tên người gửi. Mỗi nhịp là một
 * tin hiện ra khi người chơi bấm (seed C3: "chat hiện từng bong bóng"), nên
 * không có chữ chạy dần. Chân khung là nút qua nhịp `#stage-dialog`.
 */
import { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Bot,
  ChevronsDown,
  MessageCircle,
  Phone,
  Users,
} from 'lucide-react';
import { cn } from '@datn/ui';
import type { SceneView, TranscriptLine } from '../../../api/types';
import { botArt } from '../../../lib/presentation';
import { characterArt, type ToonCharacter } from '../../../lib/toon';
import { Avatar, BotAvatar } from './Avatar';
import { GlossaryText } from './GlossaryText';
import { clockTimeOf } from './form';

const BUBBLE_TONE: Record<ToonCharacter['bubble'], string> = {
  paper: 'bg-toon-paper',
  mustard: 'bg-[#ffd977]',
  sky: 'bg-[#d6ecf7]',
  mint: 'bg-[#d4f0dd]',
  rose: 'bg-[#fbdde3]',
};

export function ChatThread({
  lines,
  clock,
  group,
  partner,
  members,
  memberSlots,
  nameOf,
  cast,
  botNames,
  glossary,
  more,
  waiting,
  quiet,
  joined = false,
  embedded = false,
  onTap,
  onEnd,
  endDisabled = false,
  onCall,
  callDisabled = false,
}: {
  lines: TranscriptLine[];
  clock?: SceneView['clock'];
  group: boolean;
  /** Người đang nhắn (chat 1-1), để làm tiêu đề khung. */
  partner: string;
  /** Tên các thành viên của nhóm chat. */
  members: string[];
  /** Slot các thành viên nhóm để ghép ảnh đại diện thu nhỏ. */
  memberSlots?: string[];
  nameOf: (slot: string) => string;
  cast: Map<string, ToonCharacter>;
  botNames: Map<string, string>;
  glossary: SceneView['glossary'];
  more: boolean;
  /** Đang chờ người kia gõ tiếp: hiện ba chấm như đang soạn tin. */
  waiting: string | null;
  quiet: boolean;
  /** Khung trả lời nằm ngay dưới: bỏ bo góc dưới để hai phần thành một khối. */
  joined?: boolean;
  /** Nằm gọn trong vỏ điện thoại: bỏ viền ngoài để tránh khung lồng khung. */
  embedded?: boolean;
  onTap: () => void;
  onEnd?: () => void;
  endDisabled?: boolean;
  onCall?: () => void;
  callDisabled?: boolean;
}) {
  const list = useRef<HTMLOListElement>(null);
  const shown = quiet ? lines.slice(-1) : lines;
  const partnerLook = cast.get(partner);
  const groupLooks = group
    ? (memberSlots && memberSlots.length > 0
        ? memberSlots
        : Array.from(
            new Set(
              lines
                .filter((line) => line.kind === 'npc')
                .map((line) => line.speaker),
            ),
          )
      )
        .map((slot) => cast.get(slot))
        .filter((look): look is ToonCharacter => Boolean(look))
        .slice(0, 3)
    : [];

  useEffect(() => {
    const el = list.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [shown.length, waiting]);

  const title = group
    ? members.length > 0
      ? `Nhóm chat · ${members.length} người`
      : 'Nhóm chat'
    : nameOf(partner);
  const subtitle = group
    ? members.length > 0
      ? members.join(', ')
      : 'Đang nhắn tin'
    : 'Đang nhắn tin';

  return (
    <div
      className={cn(
        'flex min-h-0 w-full flex-1 flex-col overflow-hidden bg-toon-paper',
        !embedded && 'rounded-[22px] border-[3px] border-toon-ink',
        !embedded && joined && 'rounded-b-none',
      )}
    >
      <header
        className="flex shrink-0 items-center gap-2 border-b-[2.5px] border-toon-ink px-3 py-2"
        style={{ backgroundColor: group ? '#d6ecf7' : partnerLook?.color }}
      >
        {onEnd && (
          <button
            type="button"
            onClick={onEnd}
            disabled={endDisabled}
            title="Quay về"
            className="grid size-9 shrink-0 place-items-center rounded-xl border-2 border-toon-ink bg-toon-paper text-toon-ink shadow-toon-sm transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-toon active:translate-y-0.5 focus-visible:outline-none focus-visible:shadow-toon-focus disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none max-lg:size-10"
          >
            <ArrowLeft size={17} strokeWidth={2.6} aria-hidden />
            <span className="sr-only">Kết thúc trò chuyện</span>
          </button>
        )}
        {group ? (
          groupLooks.length > 0 ? (
            <span aria-hidden className="flex shrink-0 items-center -space-x-2">
              {groupLooks.map((look, index) => (
                <Avatar
                  key={`${look.id}-${index}`}
                  src={characterArt(look)}
                  color={look.color}
                  size={28}
                  className="border-2 shadow-none"
                />
              ))}
            </span>
          ) : (
            <span
              aria-hidden
              className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-toon-ink bg-toon-paper shadow-toon-sm"
            >
              <Users size={16} strokeWidth={2.6} />
            </span>
          )
        ) : (
          partnerLook && (
            <span className="relative shrink-0">
              <Avatar
                src={characterArt(partnerLook)}
                color={partnerLook.color}
                size={embedded ? 34 : 36}
              />
              <span
                aria-hidden
                className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-toon-ink bg-[#55c57a]"
              />
            </span>
          )
        )}
        <div className="min-w-0 flex-1">
          <p
            className={cn(
              'truncate font-toon font-extrabold leading-tight text-toon-ink first-letter:uppercase',
              embedded ? 'text-[15px]' : 'text-base',
            )}
          >
            {title}
          </p>
          <p className="truncate text-xs font-semibold text-toon-ink/75">
            {subtitle}
          </p>
        </div>
        {!group && onCall ? (
          <button
            type="button"
            onClick={onCall}
            disabled={callDisabled}
            aria-label="Gọi điện"
            title="Gọi điện"
            className="grid size-9 shrink-0 place-items-center rounded-xl border-2 border-toon-ink bg-toon-paper text-toon-ink shadow-toon-sm transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-toon active:translate-y-0.5 focus-visible:outline-none focus-visible:shadow-toon-focus disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none max-lg:size-10"
          >
            <Phone size={16} strokeWidth={2.6} aria-hidden />
          </button>
        ) : (
          !onEnd && (
            <MessageCircle
              size={20}
              strokeWidth={2.6}
              className="shrink-0 text-toon-ink/70"
              aria-hidden
            />
          )
        )}
      </header>

      <div
        className="relative flex min-h-0 flex-1 flex-col bg-toon-cream/70"
        style={{
          backgroundImage:
            'radial-gradient(rgba(30, 26, 22, 0.08) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
        }}
      >
        <ol
          ref={list}
          aria-label={group ? 'Tin nhắn nhóm chat' : 'Tin nhắn'}
          className={cn(
            'flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-3 pt-3.5 @md:px-4',
            more ? 'pb-14' : 'pb-4',
          )}
        >
          {shown.map((line, i) => {
            const previous = shown[i - 1];
            const next = shown[i + 1];
            const time = clockTimeOf(clock, line.at);
            const prevTime = previous
              ? clockTimeOf(clock, previous.at)
              : undefined;
            const nextTime = next ? clockTimeOf(clock, next.at) : undefined;
            const showDivider = Boolean(
              time &&
              (i === 0 ||
                line.context !== previous?.context ||
                time !== prevTime),
            );
            const sameAsNext =
              Boolean(next) &&
              next.kind === line.kind &&
              next.speaker === line.speaker &&
              next.context === line.context &&
              nextTime === time;
            const showTime = Boolean(time && !sameAsNext);
            return (
              <li key={line.seq} className="animate-toon-slide">
                {showDivider && (
                  <div
                    aria-hidden="true"
                    className="mb-2 mt-1 flex items-center justify-center gap-2 text-[11px] font-bold tabular-nums text-toon-ink-soft"
                  >
                    <span className="h-px w-8 bg-toon-ink/20" />
                    <span>{time}</span>
                    <span className="h-px w-8 bg-toon-ink/20" />
                  </div>
                )}
                <Message
                  line={line}
                  previous={previous}
                  group={group}
                  showDivider={showDivider}
                  time={time}
                  showTime={showTime}
                  nameOf={nameOf}
                  cast={cast}
                  botNames={botNames}
                  glossary={glossary}
                />
              </li>
            );
          })}
          {waiting && (
            <li role="status" className="flex items-end gap-2">
              {partnerLook && !group ? (
                <Avatar
                  src={characterArt(partnerLook)}
                  color={partnerLook.color}
                  size={32}
                />
              ) : (
                <span aria-hidden className="size-8 shrink-0" />
              )}
              <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm border-2 border-toon-ink bg-toon-paper px-3.5 py-2.5 shadow-toon-sm">
                <span aria-hidden className="inline-flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="size-2 animate-bounce rounded-full border-2 border-toon-ink bg-toon-mustard"
                      style={{ animationDelay: `${i * 0.12}s` }}
                    />
                  ))}
                </span>
                <span className="sr-only">{waiting}</span>
              </div>
            </li>
          )}
        </ol>

        {more && (
          <div className="pointer-events-none absolute inset-x-0 bottom-2.5 flex justify-center px-3">
            <button
              id="stage-dialog"
              type="button"
              onClick={onTap}
              aria-label="Nghe nhịp tiếp theo"
              className="pointer-events-auto inline-flex min-h-9 items-center justify-center gap-1.5 rounded-full border-2 border-toon-ink bg-toon-mustard px-4 py-1.5 font-toon text-xs font-extrabold text-toon-ink shadow-toon-sm transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-toon active:translate-y-0.5 focus-visible:outline-none focus-visible:shadow-toon-focus"
            >
              Đọc tin tiếp
              <ChevronsDown
                size={15}
                strokeWidth={3}
                className="animate-bounce"
                aria-hidden
              />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Message({
  line,
  previous,
  group,
  showDivider = false,
  time,
  showTime = false,
  nameOf,
  cast,
  botNames,
  glossary,
}: {
  line: TranscriptLine;
  previous?: TranscriptLine;
  group: boolean;
  showDivider?: boolean;
  time?: string;
  showTime?: boolean;
  nameOf: (slot: string) => string;
  cast: Map<string, ToonCharacter>;
  botNames: Map<string, string>;
  glossary: SceneView['glossary'];
}) {
  if (line.kind === 'player') {
    return (
      <div className="ml-auto flex max-w-[85%] flex-col items-end">
        <div className="break-words rounded-2xl rounded-br-sm border-2 border-toon-ink bg-toon-mustard px-3.5 py-2 text-sm font-semibold leading-relaxed text-toon-ink shadow-toon-sm">
          {line.text}
        </div>
        <span className="mr-1 mt-1 text-[11px] font-bold text-toon-ink-soft">
          Bạn
          {showTime && time && (
            <>
              {' · '}
              <time className="tabular-nums">{time}</time>
            </>
          )}
        </span>
      </div>
    );
  }
  if (line.kind === 'system') {
    const name = botNames.get(line.speaker) ?? line.speaker;
    const art = botArt(line.speaker);
    return (
      <div className="flex items-start gap-2 rounded-xl border-2 border-toon-ink bg-[#e2eeef] px-3 py-2 text-toon-ink shadow-toon-sm">
        {art ? (
          <BotAvatar src={art} size={28} />
        ) : (
          <Bot
            size={20}
            className="mt-0.5 shrink-0 text-[#28596a]"
            aria-hidden
          />
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-toon text-sm font-extrabold">{name}</p>
            {time && (
              <time className="shrink-0 text-[11px] font-bold tabular-nums text-toon-ink-soft">
                {time}
              </time>
            )}
          </div>
          <p className="break-words text-sm font-semibold">{line.text}</p>
        </div>
      </div>
    );
  }
  const look = cast.get(line.speaker);
  const sameSender =
    !showDivider &&
    previous?.kind === 'npc' &&
    previous.speaker === line.speaker;
  return (
    <div className="flex max-w-[88%] items-end gap-2">
      {look && !sameSender ? (
        <Avatar
          src={characterArt(look, line.expression)}
          color={look.color}
          size={32}
        />
      ) : (
        <span aria-hidden className="size-8 shrink-0" />
      )}
      <div className="min-w-0">
        {group && !sameSender && (
          <span className="mb-1 ml-1 inline-flex items-center gap-1.5 font-toon text-xs font-extrabold leading-none text-toon-ink-soft first-letter:uppercase">
            <span
              aria-hidden
              className="size-2 shrink-0 rounded-full border border-toon-ink"
              style={{ backgroundColor: look?.color ?? '#fffaf0' }}
            />
            {nameOf(line.speaker)}
          </span>
        )}
        <div
          className={cn(
            'break-words rounded-2xl rounded-bl-sm border-2 border-toon-ink px-3.5 py-2 text-sm font-semibold leading-relaxed text-toon-ink shadow-toon-sm',
            BUBBLE_TONE[look?.bubble ?? 'paper'],
          )}
        >
          <GlossaryText text={line.text} glossary={glossary} />
        </div>
        {showTime && time && (
          <time className="ml-1 mt-1 block text-[11px] font-bold tabular-nums text-toon-ink-soft">
            {time}
          </time>
        )}
      </div>
    </div>
  );
}

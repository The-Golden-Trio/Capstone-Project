import type { SceneView, TranscriptLine } from '../../../api/types';

/** Số tin tối đa hiện trong khung tin nhắn; phần cũ hơn xem ở tấm "Xem lại". */
const THREAD_MAX = 8;

function minutesOf(time: string) {
  const match = /^(\d{1,2}):([0-5]\d)$/.exec(time);
  return match ? (Number(match[1]) % 24) * 60 + Number(match[2]) : 0;
}

function formatClock(totalMinutes: number) {
  const wrapped = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const hours = Math.floor(wrapped / 60);
  const mins = wrapped % 60;
  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

/** Tính mốc giờ HH:MM cho một nhịp dựa trên đồng hồ hiện tại của ca làm. */
export function clockTimeOf(
  clock: SceneView['clock'] | undefined,
  at: number,
): string | undefined {
  if (!clock) return undefined;
  const elapsed = Math.max(0, clock.budget - clock.remaining);
  const startMinutes = minutesOf(clock.time) - elapsed * clock.minutesPerPoint;
  return formatClock(startMinutes + at * clock.minutesPerPoint);
}

export function phoneNotifications(
  lines: readonly TranscriptLine[],
  bots: ReadonlyMap<string, string>,
  cast: readonly { slot: string; name: string }[],
) {
  const calls = new Set<string>();
  return lines.flatMap((line) => {
    const bot = line.kind === 'system' ? bots.get(line.speaker) : undefined;
    if (bot) return [{ ...line, name: bot, label: 'Thông báo', phone: false }];
    if (line.kind !== 'npc' || !line.channel || line.channel === 'meet')
      return [];
    if (line.channel === 'call') {
      if (calls.has(line.context)) return [];
      calls.add(line.context);
    }
    const name =
      cast.find(({ slot }) => slot === line.speaker)?.name ?? line.speaker;
    return [
      {
        ...line,
        name,
        label: line.channel === 'call' ? 'Cuộc gọi' : 'Tin nhắn',
        phone: true,
      },
    ];
  });
}

export const isThreadChannel = (channel: TranscriptLine['channel']) =>
  channel === 'chat' || channel === 'group';

export const isBotLine = (line: TranscriptLine, bots: ReadonlySet<string>) =>
  line.kind === 'system' && bots.has(line.speaker);

/** Nhịp đang đọc: tin bot không chiếm chỗ, hộp thoại giữ nhịp trò chuyện trước nó. */
export function conversationBeat(
  shown: readonly TranscriptLine[],
  current: TranscriptLine | null,
  bots: ReadonlySet<string>,
): TranscriptLine | null {
  if (!current || !isBotLine(current, bots)) return current;
  for (let i = shown.length - 1; i >= 0; i--) {
    const line = shown[i];
    if (line.kind === 'npc' || line.kind === 'scene') return line;
  }
  return null;
}

/**
 * Các tin của khung tin nhắn, cũ tới mới: đi ngược từ tin mới nhất qua lời
 * NPC, lời người chơi và tin bot, dừng ở lời dẫn cảnh, kênh khác, hoặc khi
 * `context` đổi (cuộc trò chuyện hay nút khác). Hai cuộc chat liền nhau với
 * người khác nhau không gộp một khung; nhóm chat giữ đủ thành viên vì mọi
 * lời trong nhóm chung một `context`. Tin bot không xét `context`.
 * `notice` là tin bot đang hiện thành thẻ thông báo nên không lặp ở đây.
 */
export function threadLines(
  shown: readonly TranscriptLine[],
  bots: ReadonlySet<string>,
  notice: TranscriptLine | null,
): TranscriptLine[] {
  const out: TranscriptLine[] = [];
  let context: string | null = null;
  for (let i = shown.length - 1; i >= 0 && out.length < THREAD_MAX; i--) {
    const line = shown[i];
    if (line === notice) continue;
    if (line.kind === 'scene') break;
    if (line.kind === 'system') {
      if (isBotLine(line, bots)) out.unshift(line);
      continue;
    }
    if (line.channel ? !isThreadChannel(line.channel) : line.kind !== 'player')
      break;
    if (context !== null && line.context !== context) break;
    context = line.context;
    out.unshift(line);
  }
  return out;
}

/**
 * Toàn bộ lịch sử chat 1-1 với một người trong ca, giữ nguyên theo thứ tự
 * thời gian qua nhiều lần mở lại trò chuyện (không cắt ở `THREAD_MAX`).
 */
export function partnerThreadLines(
  shown: readonly TranscriptLine[],
  partner: string,
  currentContext?: string | null,
): TranscriptLine[] {
  const partnerContexts = new Set<string>();
  if (currentContext) partnerContexts.add(currentContext);
  for (const line of shown) {
    if (
      line.kind === 'npc' &&
      line.speaker === partner &&
      (line.channel === 'chat' || line.channel === 'call')
    ) {
      partnerContexts.add(line.context);
    }
  }
  return shown.filter(
    (line) =>
      (line.kind === 'npc' &&
        line.speaker === partner &&
        (line.channel === 'chat' || line.channel === 'call')) ||
      (line.kind === 'player' &&
        line.channel !== 'group' &&
        partnerContexts.has(line.context)),
  );
}

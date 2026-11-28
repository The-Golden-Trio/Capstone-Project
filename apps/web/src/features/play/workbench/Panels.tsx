import { useMemo, type MouseEvent, type ReactNode } from 'react';
import {
  ChevronRight,
  Flag,
  Hash,
  Hourglass,
  Info,
  Lock,
  MessageCircle,
  Phone,
  Target,
  Users,
  Zap,
} from 'lucide-react';
import { cn } from '@datn/ui';
import type { SceneView, TranscriptLine } from '../../../api/types';
import { castCharacters } from '../../../lib/toon';
import { ActionButton, ActionList, useTapGuard } from '../ActionPanel';
import { iconOf } from '../desktop/Desktop';
import { Avatar } from '../stage/Avatar';
import { WORKBENCH_TABS, placeOf } from './model';
import { FinalPromiseList, PromiseList, openPromises } from './promises';

type Action = SceneView['actions'][number];

interface PanelProps {
  scene: SceneView;
  /** Lý do chưa làm việc được lúc này (đang trò chuyện, đang nghe…). */
  blocked: string | null;
  busy: boolean;
  onPick: (action: Action) => void;
}

/** Vì sao các việc đang tạm khoá; null khi đang ở pha xử lý. */
export function blockedReason(scene: SceneView, locked: boolean) {
  if (scene.ended) return 'Ca làm đã khép lại.';
  if (locked) return 'Nghe hết lời nhân vật rồi mới làm việc khác.';
  switch (scene.mode) {
    case 'phase':
      return null;
    case 'conversation':
      return 'Đang trò chuyện. Kết thúc cuộc trò chuyện để làm việc khác.';
    case 'review':
      return 'Đang nhìn lại ca với người hỏi.';
    default:
      return 'Trả lời tình huống đang mở trước đã.';
  }
}

const actionsIn = (scene: SceneView, place: ReturnType<typeof placeOf>) =>
  scene.actions.filter((a) => placeOf(a.kind) === place);

export function WorkPanel({
  scene,
  goal,
  blocked,
  busy,
  onPick,
}: PanelProps & { goal: string }) {
  const promises = openPromises(scene);
  const work = actionsIn(scene, 'work');
  const goalSection = (
    <Section title="Mục tiêu">
      <p className="flex gap-2 rounded-xl border-2 border-toon-ink bg-[#ffe4a3] px-3 py-2 text-sm font-semibold leading-relaxed text-toon-ink">
        <Target
          size={15}
          strokeWidth={2.6}
          aria-hidden
          className="mt-0.5 shrink-0"
        />
        {goal}
      </p>
    </Section>
  );
  if (scene.ended)
    return (
      <div className="flex flex-col gap-5 p-4">
        {goalSection}
        <EndedNote>
          Ca làm đã khép lại. Bước tiếp theo là kể vài cảm nhận: bấm Tiếp tục ở
          dưới màn cảnh.
        </EndedNote>
        {scene.notebook.promises.length > 0 && (
          <Section title="Lời đã hứa">
            <FinalPromiseList scene={scene} />
          </Section>
        )}
      </div>
    );
  return (
    <div className="flex flex-col gap-5 p-4">
      {goalSection}
      <Section title="Đã hẹn">
        {promises.length ? (
          <PromiseList scene={scene} />
        ) : (
          <Empty>Bạn chưa hẹn ai. Lời hứa chưa giữ sẽ hiện ở đây.</Empty>
        )}
      </Section>
      {scene.suspended && (
        <p className="flex items-center gap-2 rounded-xl border-2 border-toon-ink bg-[#ffe4a3] px-3 py-1.5 text-sm font-bold text-toon-ink">
          <Hourglass
            size={14}
            strokeWidth={2.6}
            aria-hidden
            className="shrink-0"
          />
          Đang dở: {scene.suspended.label} (còn {scene.suspended.remaining}{' '}
          lượt)
        </p>
      )}
      <Section title="Làm việc">
        <Blocked reason={blocked} />
        {work.length ? (
          <ActionList
            label="Việc làm được"
            actions={work}
            minutesPerPoint={scene.clock.minutesPerPoint}
            disabled={busy || !!blocked}
            onPick={onPick}
          />
        ) : (
          <Empty>
            Ca này chưa có việc nào ngoài trò chuyện và đọc tài liệu.
          </Empty>
        )}
      </Section>
    </div>
  );
}

function isTouchTap(event: MouseEvent) {
  const type = (event.nativeEvent as { pointerType?: string }).pointerType;
  return (
    type === 'touch' ||
    type === 'pen' ||
    (type === undefined &&
      window.matchMedia?.('(pointer: coarse)').matches === true)
  );
}

function isCallAction(label: string) {
  return /^gọi\b/i.test(label.trim());
}

function ChatSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h3 className="px-3.5 pb-1 pt-3 font-toon text-xs font-extrabold uppercase tracking-wide text-toon-ink-soft">
        {title}
      </h3>
      {children}
    </section>
  );
}

function DirectoryEntryRow({
  action: a,
  variant,
  subtitle: customSubtitle,
  lastTime,
  disabled,
  guarded,
  onPick,
}: {
  action: Action;
  variant: 'channel' | 'group';
  subtitle?: string;
  lastTime?: string | null;
  disabled: boolean;
  guarded: boolean;
  onPick: (a: Action) => void;
}) {
  const off = disabled || !a.enabled;
  const why = !a.enabled && a.reason ? `why-${a.key}` : undefined;
  const badgeBg = variant === 'channel' ? '#e3dcf8' : '#ffe4a3';
  const Icon = variant === 'channel' ? Hash : Users;
  const subtitle =
    customSubtitle ??
    (variant === 'channel' ? 'Kênh nội bộ' : 'Nhóm chat · cả nhóm');
  return (
    <button
      type="button"
      disabled={off}
      aria-label={a.label}
      onClick={(event) => {
        if (guarded && isTouchTap(event)) return;
        onPick(a);
      }}
      data-action-key={a.key}
      data-tap-guard={guarded || undefined}
      title={!a.enabled ? a.reason : undefined}
      aria-describedby={why}
      className={cn(
        'flex w-full items-center gap-3 border-b border-toon-ink/12 px-3.5 py-2.5 text-left transition-colors duration-150 last:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-toon-ink',
        off
          ? 'cursor-not-allowed bg-toon-paper/60 text-toon-ink-soft opacity-65'
          : 'bg-toon-paper text-toon-ink hover:bg-toon-cream/80 active:bg-toon-sand/70',
      )}
    >
      <span
        aria-hidden
        className={cn(
          'grid size-[42px] shrink-0 place-items-center rounded-full border-2',
          off ? 'border-toon-ink/40 opacity-70' : 'border-toon-ink',
        )}
        style={{ backgroundColor: badgeBg }}
      >
        {!a.enabled ? (
          <Lock size={16} strokeWidth={2.5} />
        ) : (
          <Icon size={18} strokeWidth={2.6} />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-toon text-[15px] font-extrabold leading-tight text-toon-ink">
          {a.label}
        </span>
        {why ? (
          <span
            id={why}
            className="mt-0.5 block truncate text-xs font-semibold text-toon-ink-soft"
          >
            {a.reason}
          </span>
        ) : (
          <span className="mt-0.5 block truncate text-xs font-semibold text-toon-ink-soft">
            {subtitle}
          </span>
        )}
      </span>
      <span className="flex shrink-0 items-center gap-1.5 text-toon-ink-soft">
        {!a.enabled ? (
          <Lock size={14} strokeWidth={2.5} aria-hidden />
        ) : lastTime ? (
          <time className="tabular text-xs font-bold text-toon-ink-soft">
            {lastTime}
          </time>
        ) : null}
      </span>
    </button>
  );
}

function ContactAvatar({
  look,
  status,
}: {
  look: ReturnType<typeof castCharacters> extends Map<string, infer V>
    ? V | undefined
    : never;
  status?: string;
}) {
  if (!look) return null;
  return (
    <span className="relative shrink-0">
      <Avatar src={look.src} color={look.color} size={42} />
      <span
        aria-hidden
        className={cn(
          'absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-toon-ink',
          status ? 'bg-toon-mustard' : 'bg-[#55c57a]',
        )}
      />
    </span>
  );
}

function InlineActionPill({
  action: a,
  minutesPerPoint,
  disabled,
  guarded,
  onPick,
}: {
  action: Action;
  minutesPerPoint: number;
  disabled: boolean;
  guarded: boolean;
  onPick: (a: Action) => void;
}) {
  const off = disabled || !a.enabled;
  const why = !a.enabled && a.reason ? `why-${a.key}` : undefined;
  const ChannelIcon = isCallAction(a.label) ? Phone : MessageCircle;
  return (
    <button
      type="button"
      disabled={off}
      aria-label={a.label}
      onClick={(event) => {
        if (guarded && isTouchTap(event)) return;
        onPick(a);
      }}
      data-action-key={a.key}
      data-tap-guard={guarded || undefined}
      title={!a.enabled ? a.reason : undefined}
      aria-describedby={why}
      className={cn(
        'inline-flex min-h-8 items-center gap-1.5 rounded-full border border-toon-ink/35 px-2.5 py-1 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-toon-ink',
        off
          ? 'cursor-not-allowed bg-toon-sand/50 text-toon-ink-soft opacity-65'
          : 'bg-toon-cream/80 text-toon-ink hover:bg-toon-mustard/60 active:bg-toon-mustard',
      )}
    >
      {!a.enabled ? (
        <Lock size={12} strokeWidth={2.5} aria-hidden />
      ) : (
        <ChannelIcon size={12} strokeWidth={2.5} aria-hidden />
      )}
      <span>{a.label}</span>
      {a.enabled && a.points > 0 && (
        <span
          className="tabular inline-flex items-center gap-0.5 text-[11px] font-extrabold text-toon-ink-soft"
          title={`Mất khoảng ${a.points * minutesPerPoint} phút trong ca`}
        >
          ·{' '}
          <Zap
            size={12}
            strokeWidth={2.6}
            aria-hidden
            className="fill-toon-mustard text-toon-ink"
          />
          {a.points} lượt
        </span>
      )}
      {why && (
        <span id={why} className="sr-only">
          {a.reason}
        </span>
      )}
    </button>
  );
}

function minutesOf(time: string) {
  const match = /^(\d{1,2}):([0-5]\d)$/.exec(time);
  return match ? (Number(match[1]) % 24) * 60 + Number(match[2]) : 0;
}

function formatClock(totalMinutes: number) {
  const normalized = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const hours = Math.floor(normalized / 60);
  const mins = normalized % 60;
  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

export function PeoplePanel({
  scene,
  lines = [],
  blocked,
  busy,
  onPick,
}: PanelProps & { lines?: TranscriptLine[] }) {
  const looks = useMemo(() => castCharacters(scene.cast), [scene.cast]);
  const { personLastTime, channelLastTime } = useMemo(() => {
    const elapsed = Math.max(0, scene.clock.budget - scene.clock.remaining);
    const startMinutes =
      minutesOf(scene.clock.time) - elapsed * scene.clock.minutesPerPoint;
    const contextSpeakers = new Map<string, Set<string>>();
    for (const line of lines) {
      if (line.kind === 'npc' && line.speaker) {
        const set = contextSpeakers.get(line.context) ?? new Set<string>();
        set.add(line.speaker);
        contextSpeakers.set(line.context, set);
      }
    }
    const personAt = new Map<string, number>();
    let channelAt: number | null = null;
    for (const line of lines) {
      if (line.kind === 'npc' && line.speaker) {
        personAt.set(line.speaker, line.at);
      } else if (line.kind === 'player') {
        if (line.channel === 'group') {
          channelAt = line.at;
        } else {
          const speakers = contextSpeakers.get(line.context);
          if (speakers && speakers.size === 1) {
            const [slot] = speakers;
            personAt.set(slot, line.at);
          }
        }
      } else if (line.kind === 'system') {
        channelAt = line.at;
      }
    }
    const toTime = (at: number) =>
      formatClock(startMinutes + at * scene.clock.minutesPerPoint);
    return {
      personLastTime: new Map(
        Array.from(personAt.entries()).map(([slot, at]) => [slot, toTime(at)]),
      ),
      channelLastTime: channelAt !== null ? toTime(channelAt) : null,
    };
  }, [lines, scene.clock]);
  const off = busy || !!blocked;
  const guarded = useTapGuard(off);
  const contacts = scene.ended ? [] : actionsIn(scene, 'people');
  const slots = new Set(scene.cast.map((c) => c.slot));
  const talk = (slot: string) =>
    contacts.filter((a) => a.kind === 'talk' && a.target === slot);
  const channels = contacts.filter((a) => a.kind === 'message');
  const groups = contacts.filter((a) => a.kind === 'meeting');
  const others = contacts.filter(
    (a) => a.kind === 'talk' && !slots.has(a.target ?? ''),
  );
  const button = (a: Action) => (
    <ActionButton
      key={a.key}
      action={a}
      compact
      showReason
      guarded={guarded}
      minutesPerPoint={scene.clock.minutesPerPoint}
      disabled={off}
      onPick={onPick}
    />
  );

  if (!scene.cast.length && !contacts.length)
    return (
      <div className="p-4">
        <Empty>
          {scene.ended
            ? 'Ca này không có ai khác ngoài bạn.'
            : 'Ca này chưa có ai để liên lạc.'}
        </Empty>
      </div>
    );

  return (
    <div className="flex flex-col pb-3">
      {!scene.ended && blocked && (
        <div className="px-3 pt-2.5">
          <Blocked reason={blocked} className="mb-0" />
        </div>
      )}
      {scene.cast.length > 0 && (
        <ChatSection title="Mọi người">
          <ul aria-label="Mọi người">
            {scene.cast.map((person) => {
              const look = looks.get(person.slot);
              const mine = talk(person.slot);

              if (mine.length === 1) {
                const a = mine[0];
                const rowOff = off || !a.enabled;
                const why = !a.enabled && a.reason ? `why-${a.key}` : undefined;
                const lastTime = personLastTime.get(person.slot) ?? null;
                return (
                  <li
                    key={person.slot}
                    data-person={person.slot}
                    className="border-b border-toon-ink/12 last:border-b-0"
                  >
                    <button
                      type="button"
                      disabled={rowOff}
                      aria-label={a.label}
                      onClick={(event) => {
                        if (guarded && isTouchTap(event)) return;
                        onPick(a);
                      }}
                      data-action-key={a.key}
                      data-tap-guard={guarded || undefined}
                      title={!a.enabled ? a.reason : undefined}
                      aria-describedby={why}
                      className={cn(
                        'flex w-full items-center gap-3 px-3.5 py-2.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-toon-ink',
                        rowOff
                          ? 'cursor-not-allowed bg-toon-paper/60 text-toon-ink-soft opacity-65'
                          : 'bg-toon-paper text-toon-ink hover:bg-toon-cream/80 active:bg-toon-sand/70',
                      )}
                    >
                      <ContactAvatar look={look} status={person.status} />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5">
                          <span className="truncate font-toon text-[15px] font-extrabold capitalize leading-tight text-toon-ink">
                            {person.name}
                          </span>
                          {person.status && (
                            <span className="shrink-0 rounded-full border border-toon-ink/40 bg-[#ffe4a3] px-1.5 py-0.5 text-[10px] font-bold leading-none text-toon-ink">
                              {person.status}
                            </span>
                          )}
                        </span>
                        {why ? (
                          <span
                            id={why}
                            className="mt-0.5 block truncate text-xs font-semibold text-toon-ink-soft"
                          >
                            {a.reason}
                          </span>
                        ) : (
                          <span className="mt-0.5 block truncate text-xs font-semibold text-toon-ink-soft">
                            {a.label} · {person.relation}
                          </span>
                        )}
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5 text-toon-ink-soft">
                        {!a.enabled ? (
                          <Lock size={14} strokeWidth={2.5} aria-hidden />
                        ) : lastTime ? (
                          <time className="tabular text-xs font-bold text-toon-ink-soft">
                            {lastTime}
                          </time>
                        ) : null}
                      </span>
                    </button>
                  </li>
                );
              }

              return (
                <li
                  key={person.slot}
                  data-person={person.slot}
                  className="border-b border-toon-ink/12 bg-toon-paper px-3.5 py-2.5 last:border-b-0"
                >
                  <div className="flex items-center gap-3">
                    <ContactAvatar look={look} status={person.status} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <p className="truncate font-toon text-[15px] font-extrabold capitalize leading-tight text-toon-ink">
                          {person.name}
                        </p>
                        {person.status && (
                          <span className="shrink-0 rounded-full border border-toon-ink/40 bg-[#ffe4a3] px-1.5 py-0.5 text-[10px] font-bold leading-none text-toon-ink">
                            {person.status}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-xs font-semibold leading-snug text-toon-ink-soft">
                        {person.relation}
                      </p>
                    </div>
                  </div>
                  {mine.length > 1 && (
                    <div className="mt-2 flex flex-wrap gap-1.5 pl-[54px]">
                      {mine.map((a) => (
                        <InlineActionPill
                          key={a.key}
                          action={a}
                          minutesPerPoint={scene.clock.minutesPerPoint}
                          disabled={off}
                          guarded={guarded}
                          onPick={onPick}
                        />
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </ChatSection>
      )}
      {channels.length > 0 && (
        <ChatSection title="Kênh">
          <div>
            {channels.map((a) => (
              <DirectoryEntryRow
                key={a.key}
                action={a}
                variant="channel"
                lastTime={channelLastTime}
                disabled={off}
                guarded={guarded}
                onPick={onPick}
              />
            ))}
          </div>
        </ChatSection>
      )}
      {groups.length > 0 && (
        <ChatSection title="Cả nhóm">
          <div>
            {groups.map((a) => (
              <DirectoryEntryRow
                key={a.key}
                action={a}
                variant="group"
                subtitle={
                  scene.cast.length > 0
                    ? `Trao đổi chung với ${scene.cast.map((p) => p.name).join(', ')}`
                    : 'Nhóm chat · cả nhóm'
                }
                disabled={off}
                guarded={guarded}
                onPick={onPick}
              />
            ))}
          </div>
        </ChatSection>
      )}
      {others.length > 0 && (
        <ChatSection title="Khác">
          <div className="grid gap-2 px-3.5 pt-1">{others.map(button)}</div>
        </ChatSection>
      )}
    </div>
  );
}

const DOC_TYPE_LABEL: Record<string, string> = {
  code: 'Code',
  wiki: 'Tài liệu',
  table: 'Bảng số liệu',
  dashboard: 'Bảng theo dõi',
  terminal: 'Terminal',
  file: 'Tệp',
  patch: 'Bản vá',
  mail: 'Thư',
  note: 'Ghi chú',
  channel: 'Kênh trao đổi',
};

const DOCS_COLOR =
  WORKBENCH_TABS.find((tab) => tab.key === 'docs')?.color ?? '#a8dbb9';

export function DocsPanel({
  scene,
  blocked,
  busy,
  onPick,
  onOpen,
}: PanelProps & { onOpen: (id: string) => void }) {
  const opened = new Set(scene.documents.map((d) => d.id));
  // Tab Tài liệu chỉ chứa tài liệu đọc thuần (kind === 'document'); biểu mẫu và kết quả tương tác nằm bên Việc / Chat.
  const docs = scene.documents.filter((d) => d.kind === 'document');
  const openActionOf = (id: string) =>
    scene.actions.find((a) => a.kind === 'open' && a.target === id);
  const unopened = scene.ended
    ? []
    : actionsIn(scene, 'docs').filter(
        (a) => !a.target || !opened.has(a.target),
      );
  if (!docs.length && !unopened.length)
    return (
      <div className="p-4">
        <Empty>
          {scene.ended
            ? 'Bạn không mở tài liệu nào trong ca này.'
            : 'Ca này chưa có tài liệu nào để mở.'}
        </Empty>
      </div>
    );
  return (
    <div className="flex flex-col gap-2 p-4">
      {!scene.ended && <Blocked reason={blocked} />}
      {docs.length > 0 && (
        <ul aria-label="Tài liệu" className="grid gap-2">
          {docs.map((doc) => {
            const Icon = iconOf(doc.view?.type);
            const type = DOC_TYPE_LABEL[doc.view?.type ?? ''];
            const typeId = `doc-type-${doc.id}`;
            const paid = scene.ended ? undefined : openActionOf(doc.id);
            const off =
              paid !== undefined && (busy || !!blocked || !paid.enabled);
            return (
              <li key={doc.id}>
                <button
                  type="button"
                  data-document-id={doc.id}
                  aria-describedby={type ? typeId : undefined}
                  disabled={off}
                  onClick={() => (paid ? onPick(paid) : onOpen(doc.id))}
                  className="flex min-h-14 w-full items-center gap-3 rounded-2xl border-[2.5px] border-toon-ink bg-toon-paper px-2.5 py-2 text-left font-toon-body text-[15px] font-bold leading-snug text-toon-ink shadow-toon-sm transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-toon focus-visible:outline-none focus-visible:shadow-toon-focus disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none disabled:hover:translate-y-0"
                >
                  <span
                    aria-hidden
                    className="grid size-9 shrink-0 place-items-center rounded-xl border-[2.5px] border-toon-ink"
                    style={{ backgroundColor: DOCS_COLOR }}
                  >
                    <Icon size={17} strokeWidth={2.6} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block">{doc.title}</span>
                    {type && (
                      <span
                        id={typeId}
                        aria-hidden
                        className="block text-xs font-semibold text-toon-ink-soft"
                      >
                        {type}
                      </span>
                    )}
                  </span>
                  {paid && paid.points > 0 && (
                    <span
                      className="tabular inline-flex shrink-0 items-center gap-1 text-xs font-extrabold text-toon-ink-soft"
                      title={`Mất khoảng ${paid.points * scene.clock.minutesPerPoint} phút trong ca`}
                    >
                      <Zap
                        size={12}
                        strokeWidth={2.6}
                        aria-hidden
                        className="fill-toon-mustard text-toon-ink"
                      />
                      {paid.points} lượt
                    </span>
                  )}
                  <ChevronRight
                    size={16}
                    strokeWidth={2.6}
                    aria-hidden
                    className="shrink-0"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {unopened.length > 0 && (
        <ActionList
          label="Mở tài liệu"
          actions={unopened}
          minutesPerPoint={scene.clock.minutesPerPoint}
          disabled={busy || !!blocked}
          onPick={onPick}
        />
      )}
    </div>
  );
}

function Section({
  title,
  hint,
  icon,
  children,
}: {
  title: string;
  hint?: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section>
      <h3 className="mb-2 flex items-baseline gap-1.5 font-toon text-sm font-extrabold text-toon-ink-soft">
        {icon && <span className="self-center">{icon}</span>}
        {title}
        {hint && (
          <span className="font-toon-body text-xs font-semibold">· {hint}</span>
        )}
      </h3>
      {children}
    </section>
  );
}

function EndedNote({ children }: { children: ReactNode }) {
  return (
    <p
      role="status"
      className="flex gap-2 rounded-xl border-2 border-toon-ink bg-toon-paper px-3 py-2 text-sm font-semibold leading-relaxed text-toon-ink"
    >
      <Flag
        size={15}
        strokeWidth={2.6}
        aria-hidden
        className="mt-0.5 shrink-0"
      />
      {children}
    </p>
  );
}

function Empty({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border-2 border-dashed border-toon-ink/40 px-3 py-3 text-center text-sm font-semibold text-toon-ink-soft">
      {children}
    </p>
  );
}

function Blocked({
  reason,
  className,
}: {
  reason: string | null;
  className?: string;
}) {
  if (!reason) return null;
  return (
    <p
      className={cn(
        'mb-2 flex gap-2 rounded-xl border-2 border-dashed border-toon-ink/50 px-3 py-1.5 text-sm font-semibold text-toon-ink-soft',
        className,
      )}
    >
      <Info
        size={15}
        strokeWidth={2.6}
        aria-hidden
        className="mt-0.5 shrink-0"
      />
      {reason}
    </p>
  );
}

/**
 * Sổ tay (seed khối M): ghi chú riêng (không gửi AI, không chấm), nhật ký dữ
 * kiện đã mở và wiki thuật ngữ, người trong ca. Chỉ ghi dữ kiện; suy luận để
 * người chơi tự ghép.
 */
import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CheckSquare, Search, Trash2 } from 'lucide-react';
import { ToonButton, ToonInput, ToonTabPanel, cn } from '@datn/ui';
import { errorText } from '../../api/hooks';
import { api } from '../../api';
import { keys } from '../../api/hooks';
import type {
  NoteColor,
  RunNote,
  SceneView,
  ShiftRun,
  TranscriptLine,
} from '../../api/types';
import { foldVi } from '../galaxy/layout';
import { castCharacters } from '../../lib/toon';
import { Avatar } from './Stage';
import { PromiseSchedule, urgentPromises } from './workbench/promises';
import type { ShiftReminders } from './workbench/useShiftReminders';

type Tab = 'facts' | 'notes' | 'more' | 'schedule';

interface ActivityEntry {
  key: string;
  time: string;
  offset: number;
  group: 0 | 1;
  order: number;
  kind: 'fact' | TranscriptLine['kind'];
  actor?: string;
  isBot?: boolean;
  text: string;
}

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

export interface NotebookNotesAdapter {
  data: RunNote[];
  isLoading?: boolean;
  isError?: boolean;
  error?: unknown;
  refetch?: () => unknown;
  add: (text: string, color: NoteColor) => Promise<void> | void;
  update: (
    id: string,
    patch: { text: string; color: NoteColor },
  ) => Promise<void> | void;
  remove: (ids: string[]) => Promise<void> | void;
}

export function Notebook({
  run,
  scene,
  lines,
  notesAdapter,
  reminders,
  className,
}: {
  run: ShiftRun;
  scene: SceneView;
  lines: TranscriptLine[];
  onOpenDocument?: (id: string) => void;
  notesAdapter?: NotebookNotesAdapter;
  reminders?: ShiftReminders;
  className?: string;
}) {
  const [tab, setTab] = useState<Tab>('notes');
  const idBase = useId();
  const queryNotes = useNotes(run.runId, !notesAdapter);
  const notesData = notesAdapter ? notesAdapter.data : queryNotes.data;
  const [factsQuery, setFactsQuery] = useState('');
  const [wikiQuery, setWikiQuery] = useState('');
  const showingResults =
    tab === 'facts' && foldVi(factsQuery.trim()).length >= 2;
  const nb = scene.notebook;
  const looks = useMemo(() => castCharacters(run.cast), [run.cast]);
  const castNames = useMemo(
    () => new Map(run.cast.map((c) => [c.slot, c.name])),
    [run.cast],
  );
  const botNames = useMemo(
    () => new Map(scene.bots.map((b) => [b.id, b.name])),
    [scene.bots],
  );

  const activityLog = useMemo<ActivityEntry[]>(() => {
    const elapsedPoints = Math.max(
      0,
      scene.clock.budget - scene.clock.remaining,
    );
    const startMinutes =
      minutesOf(scene.clock.time) - elapsedPoints * scene.clock.minutesPerPoint;

    const lineEntries: ActivityEntry[] = lines.map((l) => {
      const offset = l.at * scene.clock.minutesPerPoint;
      const actor =
        l.kind === 'player'
          ? 'Bạn'
          : l.kind === 'npc'
            ? (castNames.get(l.speaker) ?? l.speaker)
            : l.kind === 'system'
              ? botNames.get(l.speaker)
              : undefined;
      return {
        key: `line-${l.seq}`,
        time: formatClock(startMinutes + offset),
        offset,
        group: 0,
        order: l.seq,
        kind: l.kind,
        actor,
        isBot: l.kind === 'system' && botNames.has(l.speaker),
        text: l.text,
      };
    });

    const factEntries: ActivityEntry[] = nb.facts.map((f, index) => {
      const offset =
        (((minutesOf(f.time) - startMinutes) % 1440) + 1440) % 1440;
      return {
        key: `fact-${f.id}`,
        time: formatClock(minutesOf(f.time)),
        offset,
        group: 1,
        order: index,
        kind: 'fact',
        text: f.text,
      };
    });

    return [...lineEntries, ...factEntries].sort(
      (a, b) => a.offset - b.offset || a.group - b.group || a.order - b.order,
    );
  }, [
    lines,
    nb.facts,
    scene.clock.budget,
    scene.clock.remaining,
    scene.clock.time,
    scene.clock.minutesPerPoint,
    castNames,
    botNames,
  ]);

  // Tìm xuyên lời thoại (tìm kiếm kiểu Her Story, khối M).
  const hits = useMemo(() => {
    const q = foldVi(factsQuery.trim());
    if (q.length < 2) return [];
    return lines.filter((l) => foldVi(l.text).includes(q)).slice(-20);
  }, [factsQuery, lines]);

  const wikiTerms = useMemo(() => {
    const q = foldVi(wikiQuery.trim());
    return [...scene.glossary]
      .sort((a, b) => a.term.localeCompare(b.term, 'vi'))
      .filter(
        (g) => !q || foldVi(g.term).includes(q) || foldVi(g.plain).includes(q),
      );
  }, [scene.glossary, wikiQuery]);
  const wikiPeople = useMemo(() => {
    const q = foldVi(wikiQuery.trim());
    return scene.cast.filter(
      (c) =>
        !q ||
        foldVi(c.name).includes(q) ||
        foldVi(c.relation ?? '').includes(q),
    );
  }, [scene.cast, wikiQuery]);

  return (
    <div className={cn('flex min-h-0 flex-col', className)}>
      <NotebookTabs
        idBase={idBase}
        value={tab}
        onChange={setTab}
        items={[
          { key: 'notes', label: 'Ghi chú', count: notesData?.length },
          { key: 'facts', label: 'Dữ kiện', count: activityLog.length },
          {
            key: 'schedule',
            label: 'Hẹn giờ',
            count: urgentPromises(scene) + (reminders?.dueCount ?? 0),
          },
          { key: 'more', label: 'Wiki', count: scene.glossary.length },
        ]}
      />
      <ToonTabPanel
        idBase={idBase}
        tabKey={tab}
        active
        className="mt-3 flex min-h-0 flex-1 flex-col border-t-2 border-toon-ink text-sm font-semibold break-words text-toon-ink"
      >
        {tab === 'notes' && (
          <Notes runId={run.runId} notes={queryNotes} adapter={notesAdapter} />
        )}

        {tab === 'facts' && (
          <>
            <SearchRow
              value={factsQuery}
              onChange={setFactsQuery}
              placeholder="Tìm trong lời thoại…"
              label="Tìm trong lời thoại"
            />
            {factsQuery.trim() !== '' && !showingResults && (
              <p
                role="status"
                className="px-4 pt-2 text-xs font-semibold text-toon-ink-soft"
              >
                Nhập ít nhất 2 ký tự để tìm lời thoại.
              </p>
            )}
            <div className="min-h-0 flex-1 overflow-y-auto p-3">
              {showingResults ? (
                <>
                  <p
                    role="status"
                    className="mb-3 font-bold text-toon-ink-soft"
                  >
                    {hits.length
                      ? `${hits.length} lời thoại khớp${hits.length === 20 ? ' gần nhất' : ''}.`
                      : 'Không tìm thấy lời thoại. Thử từ khác hoặc bỏ dấu.'}
                  </p>
                  <ul className="space-y-2">
                    {hits.map((l) => {
                      const speaker =
                        l.kind === 'player'
                          ? 'Bạn'
                          : run.cast.find((c) => c.slot === l.speaker)?.name;
                      return (
                        <li
                          key={l.seq}
                          className="rounded-xl border-2 border-toon-ink bg-toon-paper p-2.5"
                        >
                          {speaker && (
                            <span className="font-toon text-xs font-extrabold text-toon-ink-soft">
                              {speaker}
                            </span>
                          )}
                          <p className="font-semibold text-toon-ink">
                            {l.text}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </>
              ) : activityLog.length ? (
                <ol
                  className="divide-y divide-toon-ink/10"
                  aria-label="Nhật ký hoạt động và dữ kiện trong ca"
                >
                  {activityLog.map((entry) => (
                    <li
                      key={entry.key}
                      className="grid grid-cols-[3.25rem_minmax(0,1fr)] items-start gap-x-3 py-2.5 first:pt-0"
                    >
                      <time
                        className={cn(
                          'tabular h-fit w-full rounded-md border-2 border-toon-ink px-1 py-px text-center font-toon text-xs font-extrabold',
                          entry.kind === 'fact'
                            ? 'bg-toon-sky text-toon-ink'
                            : 'bg-toon-paper text-toon-ink',
                        )}
                      >
                        {entry.time}
                      </time>
                      <span className="min-w-0 flex-1 leading-snug">
                        {entry.kind === 'fact' ? (
                          <span className="mr-1.5 inline-block rounded-md border-[1.5px] border-toon-ink bg-toon-mustard px-1.5 py-px font-toon text-[11px] font-extrabold leading-tight text-toon-ink">
                            Dữ kiện
                          </span>
                        ) : entry.kind === 'player' ? (
                          <span className="mr-1.5 font-toon text-xs font-extrabold text-toon-maroon">
                            {entry.actor}:
                          </span>
                        ) : entry.kind === 'npc' && entry.actor ? (
                          <span className="mr-1.5 inline-block font-toon text-xs font-extrabold text-toon-ink-soft first-letter:uppercase">
                            {entry.actor}:
                          </span>
                        ) : entry.isBot && entry.actor ? (
                          <span className="mr-1.5 inline-block rounded-md border border-toon-ink bg-[#e2eeef] px-1.5 py-px font-toon text-[11px] font-extrabold leading-tight text-toon-ink">
                            {entry.actor}
                          </span>
                        ) : null}
                        <span
                          className={cn(
                            entry.kind === 'scene' &&
                              'italic text-toon-ink-soft',
                            entry.kind === 'system' &&
                              !entry.isBot &&
                              'text-xs text-toon-ink-soft',
                          )}
                        >
                          {entry.text}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              ) : (
                <Empty text="Diễn biến và dữ kiện bạn tìm ra trong ca sẽ tự ghi vào đây." />
              )}
            </div>
          </>
        )}

        {tab === 'schedule' && (
          <PromiseSchedule scene={scene} reminders={reminders} />
        )}

        {tab === 'more' && (
          <>
            <SearchRow
              value={wikiQuery}
              onChange={setWikiQuery}
              placeholder="Tìm thuật ngữ, người trong ca…"
              label="Tìm trong wiki"
            />
            <div className="toon-ruled min-h-0 flex-1 overflow-y-auto p-3">
              <MoreHeading>Thuật ngữ</MoreHeading>
              {wikiTerms.length ? (
                <dl className="space-y-3">
                  {wikiTerms.map((g) => (
                    <div key={g.term}>
                      <dt className="font-toon text-base font-extrabold text-toon-maroon">
                        {g.term}
                      </dt>
                      <dd className="text-toon-ink-soft">{g.plain}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <Empty
                  text={
                    scene.glossary.length
                      ? 'Không có thuật ngữ nào khớp.'
                      : 'Ca này không có thuật ngữ cần giải thích.'
                  }
                />
              )}
              <MoreHeading>Người trong ca</MoreHeading>
              {wikiPeople.length ? (
                <ul className="space-y-2.5">
                  {wikiPeople.map((c) => (
                    <li key={c.slot} className="flex items-center gap-3">
                      {looks.get(c.slot) && (
                        <Avatar
                          src={looks.get(c.slot)?.src ?? ''}
                          color={looks.get(c.slot)?.color ?? '#fffaf0'}
                          size={48}
                        />
                      )}
                      <span>
                        <span className="block font-toon text-base font-extrabold capitalize text-toon-ink">
                          {c.name}
                          {c.status && (
                            <span className="ml-1 rounded-full bg-[#ffe4a3] px-2 py-0.5 text-xs normal-case">
                              {c.status}
                            </span>
                          )}
                        </span>
                        <span className="block text-xs text-toon-ink-soft">
                          {c.relation}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <Empty text="Không có ai khớp." />
              )}
            </div>
          </>
        )}
      </ToonTabPanel>
    </div>
  );
}

function SearchRow({
  value,
  onChange,
  placeholder,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
}) {
  return (
    <div className="shrink-0 border-b-2 border-toon-ink/15 px-3 pb-2.5 pt-3">
      <ToonInput
        leftIcon={<Search size={16} strokeWidth={2.6} />}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        compact
        aria-label={label}
      />
    </div>
  );
}

function NotebookTabs<K extends string>({
  items,
  value,
  onChange,
  idBase,
}: {
  items: Array<{ key: K; label: string; count?: number }>;
  value: K;
  onChange: (key: K) => void;
  idBase: string;
}) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  return (
    <div
      role="tablist"
      aria-label="Sổ tay"
      className="mx-3 mt-3 grid shrink-0 grid-cols-4 gap-1.5"
    >
      {items.map((item, index) => {
        const active = item.key === value;
        return (
          <button
            key={item.key}
            ref={(node) => {
              refs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`${idBase}-tab-${item.key}`}
            aria-controls={`${idBase}-panel-${item.key}`}
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(item.key)}
            onKeyDown={(event) => {
              const last = items.length - 1;
              const next =
                event.key === 'ArrowRight'
                  ? (index + 1) % items.length
                  : event.key === 'ArrowLeft'
                    ? (index + last) % items.length
                    : event.key === 'Home'
                      ? 0
                      : event.key === 'End'
                        ? last
                        : null;
              if (next === null) return;
              event.preventDefault();
              onChange(items[next].key);
              refs.current[next]?.focus();
            }}
            className={cn(
              'relative inline-flex min-h-11 min-w-0 items-center justify-center gap-1 rounded-full border-2 px-1 font-toon text-[13px] font-bold transition-[background-color,border-color,color,box-shadow] focus-visible:outline-none focus-visible:shadow-toon-focus',
              active
                ? 'border-toon-ink bg-toon-mustard text-toon-ink shadow-toon-sm'
                : 'border-toon-ink/25 bg-toon-sand/55 text-toon-ink-soft hover:border-toon-ink/50 hover:bg-toon-sand/85 hover:text-toon-ink',
            )}
          >
            <span className="truncate">{item.label}</span>
            {!!item.count && (
              <span
                className={cn(
                  'absolute -right-0.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full border-2 px-1 font-toon-body text-[11px] font-bold leading-none tabular-nums transition-[border-color,color,background-color]',
                  active
                    ? 'border-toon-ink bg-toon-paper text-toon-ink'
                    : 'border-toon-ink/45 bg-toon-paper/90 text-toon-ink-soft',
                )}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

function MoreHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-2 mt-4 font-toon text-base font-extrabold text-toon-ink first:mt-0">
      {children}
    </h3>
  );
}

function Empty({ text }: { text: string }) {
  return (
    <p className="py-6 text-center text-sm font-semibold text-toon-ink-faint">
      {text}
    </p>
  );
}

const MAX_NOTE_LENGTH = 500;

const NOTE_COLORS: ReadonlyArray<{
  key: NoteColor;
  label: string;
  hex: string;
}> = [
  { key: 'yellow', label: 'Vàng', hex: '#fff1a8' },
  { key: 'sky', label: 'Xanh dương', hex: '#bfe0f2' },
  { key: 'mint', label: 'Xanh lá', hex: '#bfe8cc' },
  { key: 'rose', label: 'Hồng', hex: '#f8c6cf' },
  { key: 'lilac', label: 'Tím', hex: '#d3cdf0' },
];

const colorHex = (key: NoteColor) =>
  NOTE_COLORS.find((c) => c.key === key)?.hex ?? NOTE_COLORS[0].hex;

function ColorDot({
  color,
  active,
  onClick,
  label,
}: {
  color: string;
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      title={label}
      className={cn(
        'size-6 shrink-0 rounded-full border-2 border-toon-ink focus-visible:outline-none focus-visible:shadow-toon-focus',
        active && 'ring-2 ring-toon-ink ring-offset-2 ring-offset-toon-cream',
      )}
      style={{ backgroundColor: color }}
    />
  );
}

function AutoNoteTextarea({
  value,
  onChange,
  color,
  placeholder,
  label,
  readOnly,
  autoFocus,
  onEscape,
}: {
  value: string;
  onChange: (next: string) => void;
  color: NoteColor;
  placeholder?: string;
  label: string;
  readOnly?: boolean;
  autoFocus?: boolean;
  onEscape?: () => void;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    const border = el.offsetHeight - el.clientHeight;
    el.style.height = `${Math.max(el.scrollHeight + border, 38)}px`;
  }, [value]);

  return (
    <textarea
      ref={ref}
      rows={1}
      readOnly={readOnly}
      autoFocus={autoFocus}
      value={value}
      maxLength={MAX_NOTE_LENGTH}
      placeholder={placeholder}
      aria-label={label}
      onChange={(e) => onChange(e.target.value.slice(0, MAX_NOTE_LENGTH))}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && onEscape) {
          e.preventDefault();
          onEscape();
        }
      }}
      style={{ backgroundColor: colorHex(color) }}
      className="block w-full resize-none overflow-hidden rounded-lg border-2 border-toon-ink px-3 py-2 text-sm font-semibold leading-snug text-toon-ink shadow-toon-sm [scrollbar-width:none] placeholder:font-medium placeholder:text-toon-ink/50 focus:outline-none focus-visible:outline-none [&::-webkit-scrollbar]:hidden"
    />
  );
}

function Notes({
  runId,
  notes,
  adapter,
}: {
  runId: string;
  notes: ReturnType<typeof useNotes>;
  adapter?: NotebookNotesAdapter;
}) {
  const qc = useQueryClient();
  const [creating, setCreating] = useState(false);
  const [text, setText] = useState('');
  const [draftColor, setDraftColor] = useState<NoteColor>('yellow');
  const [filter, setFilter] = useState<NoteColor | 'all'>('all');
  const [search, setSearch] = useState('');
  const [selecting, setSelecting] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [editColor, setEditColor] = useState<NoteColor>('yellow');

  const activeData = adapter ? adapter.data : notes.data;
  const isLoading = adapter ? Boolean(adapter.isLoading) : notes.isLoading;
  const isError = adapter ? Boolean(adapter.isError) : notes.isError;
  const listEnd = useRef<HTMLDivElement>(null);
  const prevTotal = useRef(activeData?.length ?? 0);
  const allNotes = useMemo(() => activeData ?? [], [activeData]);
  const total = allNotes.length;

  const invalidate = () => {
    if (!adapter) {
      void qc.invalidateQueries({ queryKey: keys.notes(runId) });
    }
  };

  const add = useMutation({
    mutationFn: async (payload: { text: string; color: NoteColor }) =>
      adapter
        ? adapter.add(payload.text, payload.color)
        : api.play.addNote(runId, payload.text, payload.color),
    onSuccess: () => {
      setText('');
      setCreating(false);
      invalidate();
    },
  });

  const update = useMutation({
    mutationFn: async (payload: {
      id: string;
      text: string;
      color: NoteColor;
    }) =>
      adapter
        ? adapter.update(payload.id, {
            text: payload.text,
            color: payload.color,
          })
        : api.play.updateNote(runId, payload.id, {
            text: payload.text,
            color: payload.color,
          }),
    onSuccess: () => {
      setEditingId(null);
      invalidate();
    },
  });

  const remove = useMutation({
    mutationFn: async (ids: string[]) =>
      adapter ? adapter.remove(ids) : api.play.deleteNotes(runId, ids),
    onSuccess: () => {
      setSelectedIds(new Set());
      setSelecting(false);
      invalidate();
    },
  });

  const visible = useMemo(() => {
    const q = foldVi(search.trim());
    return allNotes.filter(
      (n) =>
        (filter === 'all' || n.color === filter) &&
        (!q || foldVi(n.text).includes(q)),
    );
  }, [allNotes, filter, search]);

  const activeSelectedIds = useMemo(() => {
    const valid = new Set(allNotes.map((n) => n.id));
    const next = new Set<string>();
    for (const id of selectedIds) {
      if (valid.has(id)) next.add(id);
    }
    return next;
  }, [allNotes, selectedIds]);

  const selectedCount = activeSelectedIds.size;

  useEffect(() => {
    if (total > prevTotal.current) {
      listEnd.current?.scrollIntoView?.({ block: 'end' });
    }
    prevTotal.current = total;
  }, [total]);

  const submitCreate = (e: FormEvent) => {
    e.preventDefault();
    const value = text.trim();
    if (!value || add.isPending) return;
    add.mutate({ text: value, color: draftColor });
  };

  const cancelCreate = () => {
    add.reset();
    setText('');
    setCreating(false);
  };

  const startEdit = (note: RunNote) => {
    update.reset();
    setCreating(false);
    setEditingId(note.id);
    setEditText(note.text);
    setEditColor(note.color);
  };

  const cancelEdit = () => {
    update.reset();
    setEditingId(null);
  };

  const submitEdit = (e: FormEvent, original: RunNote) => {
    e.preventDefault();
    const value = editText.trim();
    if (!value || update.isPending) return;
    if (value === original.text && editColor === original.color) {
      setEditingId(null);
      return;
    }
    update.mutate({ id: original.id, text: value, color: editColor });
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filtering = filter !== 'all' || search.trim() !== '';

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 space-y-2 border-b-2 border-toon-ink/15 px-3 pb-2.5 pt-3">
        <ToonInput
          leftIcon={<Search size={16} strokeWidth={2.6} />}
          placeholder="Tìm trong ghi chú…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          compact
          aria-label="Tìm trong ghi chú"
        />
        <div className="flex items-center gap-2">
          <span className="font-toon text-xs font-extrabold text-toon-ink-soft">
            {filtering
              ? `${visible.length}/${total} ghi chú`
              : `${total} ghi chú`}
            {selecting && selectedCount > 0
              ? ` · ${selectedCount} đã chọn`
              : ''}
          </span>
          <div
            role="group"
            aria-label="Lọc ghi chú theo màu"
            className="ml-auto flex items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => setFilter('all')}
              aria-pressed={filter === 'all'}
              className={cn(
                'h-6 rounded-full border-2 px-2 font-toon text-[11px] font-bold focus-visible:outline-none focus-visible:shadow-toon-focus',
                filter === 'all'
                  ? 'border-toon-ink bg-toon-ink text-toon-paper'
                  : 'border-toon-ink/50 text-toon-ink-soft hover:border-toon-ink',
              )}
            >
              Tất cả
            </button>
            {NOTE_COLORS.map((c) => (
              <ColorDot
                key={c.key}
                color={c.hex}
                label={`Lọc màu ${c.label.toLowerCase()}`}
                active={filter === c.key}
                onClick={() => setFilter(filter === c.key ? 'all' : c.key)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        {isLoading && (
          <p className="text-xs text-toon-ink-faint">Đang mở ghi chú…</p>
        )}
        {isError && (
          <p className="text-xs font-bold text-toon-maroon">
            Chưa tải được ghi chú.{' '}
            <button
              type="button"
              className="underline"
              onClick={() =>
                void (adapter ? adapter.refetch?.() : notes.refetch())
              }
            >
              Thử lại
            </button>
          </p>
        )}
        {activeData && total === 0 && (
          <Empty text="Chưa có ghi chú nào. Ghi lại giả thuyết, việc cần hỏi, giờ đã hẹn…" />
        )}
        {total > 0 && visible.length === 0 && (
          <Empty text="Không có ghi chú nào khớp bộ lọc." />
        )}
        <ul className="space-y-2.5">
          {visible.map((n) => {
            const checked = activeSelectedIds.has(n.id);
            if (!selecting && editingId === n.id) {
              return (
                <li key={n.id}>
                  <form
                    onSubmit={(e) => submitEdit(e, n)}
                    className="space-y-2"
                  >
                    <AutoNoteTextarea
                      readOnly={update.isPending}
                      autoFocus
                      value={editText}
                      onChange={setEditText}
                      color={editColor}
                      label="Sửa ghi chú"
                      onEscape={cancelEdit}
                    />
                    {update.isError && (
                      <p
                        role="alert"
                        className="text-xs font-bold text-toon-maroon"
                      >
                        {errorText(update.error)}
                      </p>
                    )}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div
                          role="group"
                          aria-label="Đổi màu ghi chú"
                          className="flex items-center gap-1.5"
                        >
                          {NOTE_COLORS.map((c) => (
                            <ColorDot
                              key={c.key}
                              color={c.hex}
                              label={`Đổi sang màu ${c.label.toLowerCase()}`}
                              active={editColor === c.key}
                              onClick={() => setEditColor(c.key)}
                            />
                          ))}
                        </div>
                        <span className="font-toon-body text-xs font-bold tabular-nums text-toon-ink-soft">
                          {editText.length}/{MAX_NOTE_LENGTH}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <ToonButton
                          size="sm"
                          type="button"
                          variant="ghost"
                          disabled={update.isPending}
                          onClick={cancelEdit}
                        >
                          Huỷ
                        </ToonButton>
                        <ToonButton
                          size="sm"
                          type="submit"
                          variant="secondary"
                          loading={update.isPending}
                          disabled={!editText.trim()}
                        >
                          Lưu
                        </ToonButton>
                      </div>
                    </div>
                  </form>
                </li>
              );
            }

            if (selecting) {
              return (
                <li key={n.id}>
                  <button
                    type="button"
                    aria-pressed={checked}
                    onClick={() => toggleSelect(n.id)}
                    style={{ backgroundColor: colorHex(n.color) }}
                    className={cn(
                      'block w-full whitespace-pre-wrap break-words rounded-lg border-2 border-toon-ink px-3 py-2 text-left text-sm font-semibold leading-snug text-toon-ink shadow-toon-sm focus:outline-none focus-visible:outline-none',
                      checked &&
                        'ring-[2.5px] ring-toon-ink ring-offset-2 ring-offset-toon-cream',
                    )}
                  >
                    {n.text}
                  </button>
                </li>
              );
            }

            return (
              <li key={n.id}>
                <button
                  type="button"
                  onClick={() => startEdit(n)}
                  title="Nhấn để chỉnh sửa ghi chú"
                  style={{ backgroundColor: colorHex(n.color) }}
                  className="block w-full cursor-text whitespace-pre-wrap break-words rounded-lg border-2 border-toon-ink px-3 py-2 text-left text-sm font-semibold leading-snug text-toon-ink shadow-toon-sm transition-shadow hover:shadow-toon focus-visible:outline-none focus-visible:shadow-toon-focus"
                >
                  {n.text}
                </button>
              </li>
            );
          })}
        </ul>
        <div ref={listEnd} />
      </div>

      {creating ? (
        <form
          onSubmit={submitCreate}
          className="shrink-0 space-y-2 border-t-2 border-toon-ink bg-toon-paper px-3 py-2.5"
        >
          <AutoNoteTextarea
            readOnly={add.isPending}
            autoFocus
            value={text}
            onChange={setText}
            color={draftColor}
            placeholder="Ghi nhanh điều bạn đang nghĩ…"
            label="Ghi chú riêng"
            onEscape={cancelCreate}
          />
          {add.isError && (
            <p role="alert" className="text-xs font-bold text-toon-maroon">
              {errorText(add.error)} Ghi chú vẫn còn trong ô, bạn bấm Ghi lại
              nhé.
            </p>
          )}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div
                role="group"
                aria-label="Màu ghi chú mới"
                className="flex items-center gap-1.5"
              >
                {NOTE_COLORS.map((c) => (
                  <ColorDot
                    key={c.key}
                    color={c.hex}
                    label={`Ghi bằng màu ${c.label.toLowerCase()}`}
                    active={draftColor === c.key}
                    onClick={() => setDraftColor(c.key)}
                  />
                ))}
              </div>
              <span
                aria-label="Số ký tự đang nhập"
                className="font-toon-body text-xs font-bold tabular-nums text-toon-ink-soft"
              >
                {text.length}/{MAX_NOTE_LENGTH}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <ToonButton
                size="sm"
                type="button"
                variant="ghost"
                disabled={add.isPending}
                onClick={cancelCreate}
              >
                Huỷ
              </ToonButton>
              <ToonButton
                size="sm"
                type="submit"
                variant="secondary"
                loading={add.isPending}
                disabled={!text.trim()}
              >
                Ghi
              </ToonButton>
            </div>
          </div>
        </form>
      ) : (
        <div className="shrink-0 space-y-1.5 border-t-2 border-toon-ink bg-toon-paper px-3 py-2.5">
          {remove.isError && (
            <p role="alert" className="text-xs font-bold text-toon-maroon">
              {errorText(remove.error)}
            </p>
          )}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-pressed={selecting}
              aria-label="Bật chế độ chọn"
              title={selecting ? 'Tắt chế độ chọn' : 'Bật chế độ chọn'}
              disabled={total === 0}
              onClick={() => {
                if (selecting) {
                  setSelecting(false);
                  setSelectedIds(new Set());
                } else {
                  setEditingId(null);
                  setSelecting(true);
                }
              }}
              className={cn(
                'inline-flex h-9 items-center gap-1 rounded-xl border-2 px-2.5 font-toon text-xs font-bold transition-colors focus-visible:outline-none focus-visible:shadow-toon-focus disabled:cursor-not-allowed disabled:opacity-45',
                selecting
                  ? 'border-toon-ink bg-toon-ink text-toon-paper'
                  : 'border-toon-ink bg-toon-cream text-toon-ink hover:bg-toon-sand/70',
              )}
            >
              <CheckSquare size={14} strokeWidth={2.6} aria-hidden />
              <span>Chọn</span>
            </button>
            <button
              type="button"
              aria-label="Xoá ghi chú đã chọn"
              title={
                selectedCount > 0
                  ? `Xoá ${selectedCount} ghi chú đã chọn`
                  : 'Chọn ghi chú để xoá'
              }
              disabled={selectedCount === 0 || remove.isPending}
              onClick={() => remove.mutate([...activeSelectedIds])}
              className={cn(
                'inline-flex size-9 items-center justify-center rounded-xl border-2 transition-colors focus-visible:outline-none focus-visible:shadow-toon-focus disabled:cursor-not-allowed disabled:opacity-45',
                selectedCount > 0
                  ? 'border-toon-ink bg-[#f8c6cf] text-toon-maroon hover:bg-toon-rose'
                  : 'border-toon-ink bg-toon-cream text-toon-ink-soft',
              )}
            >
              <Trash2 size={15} strokeWidth={2.6} aria-hidden />
            </button>
            <ToonButton
              size="sm"
              type="button"
              className="ml-auto"
              onClick={() => {
                setSelecting(false);
                setSelectedIds(new Set());
                setEditingId(null);
                setCreating(true);
              }}
            >
              Tạo ghi chú
            </ToonButton>
          </div>
        </div>
      )}
    </div>
  );
}

function useNotes(runId: string, enabled = true) {
  return useQuery({
    queryKey: keys.notes(runId),
    queryFn: () => api.play.notes(runId),
    enabled,
  });
}

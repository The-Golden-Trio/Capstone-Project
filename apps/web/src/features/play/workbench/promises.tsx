import { useState, type FormEvent } from 'react';
import { shift } from '@datn/game-core';
import {
  AlarmClock,
  BellRing,
  Check,
  Clock3,
  Plus,
  Trash2,
} from 'lucide-react';
import { ToonBadge, ToonButton, ToonInput, cn } from '@datn/ui';
import type { SceneView } from '../../../api/types';
import type { ShiftReminders } from './useShiftReminders';

type PromiseState = 'open' | 'due' | 'late';

function promiseDetails(label: string) {
  const timed = label.match(/^(.*) (lúc|trước) (\d{1,2}:\d{2})$/);
  return {
    time: timed?.[3],
    title: timed?.[1] ?? label,
    deadline: timed?.[2] === 'trước',
  };
}

function promiseState(
  status: string,
  time: string | undefined,
  clock: SceneView['clock'],
): { state: PromiseState; note: string } {
  if (status === 'late') return { state: 'late', note: 'Trễ hẹn' };
  if (!time) return { state: 'open', note: 'Chờ sự kiện' };
  const now = shift.toMinutes(clock.time);
  const due = shift.toMinutes(time);
  if (now >= due) return { state: 'due', note: 'Đến giờ' };
  if (now >= due - shift.PROMISE_WINDOW.before * clock.minutesPerPoint)
    return { state: 'due', note: 'Sắp tới giờ' };
  return { state: 'open', note: 'Đang chờ' };
}

const isPending = (status: string) => status === 'open' || status === 'late';

export const urgentPromises = (scene: SceneView) =>
  scene.ended
    ? 0
    : scene.notebook.promises.filter(
        (p) =>
          isPending(p.status) &&
          promiseState(p.status, promiseDetails(p.label).time, scene.clock)
            .state !== 'open',
      ).length;

const TONE: Record<PromiseState, 'sky' | 'mustard' | 'coral'> = {
  open: 'sky',
  due: 'mustard',
  late: 'coral',
};

export function PromiseSchedule({
  scene,
  reminders,
}: {
  scene: SceneView;
  reminders?: ShiftReminders;
}) {
  const [writing, setWriting] = useState(false);
  const [time, setTime] = useState('');
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const now = shift.toMinutes(scene.clock.time);
  const deadline = shift.toMinutes(scene.clock.deadline);
  const canAdd = !!reminders && !scene.ended && now < deadline;
  const startReminder = () => {
    setTime(
      shift
        .fromMinutes(Math.min(now + scene.clock.minutesPerPoint, deadline))
        .padStart(5, '0'),
    );
    setTitle('');
    setError('');
    setWriting(true);
  };
  const saveReminder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const minutes = shift.toMinutes(time);
    if (!title.trim()) {
      setError('Nhập nội dung cần nhắc.');
      return;
    }
    if (!Number.isFinite(minutes) || minutes <= now || minutes > deadline) {
      setError('Chọn giờ sau giờ hiện tại và trước hoặc đúng lúc hết ca.');
      return;
    }
    reminders?.add(time, title.trim());
    setWriting(false);
  };
  const entries = [
    ...scene.notebook.promises.map((promise) => ({
      ...promise,
      ...promiseDetails(promise.label),
      personal: false,
    })),
    ...(reminders?.items ?? []).map((item) => ({
      ...item,
      status: item.completed ? 'kept' : 'open',
      deadline: false,
      personal: true,
    })),
  ].sort(
    (a, b) =>
      (a.time ? shift.toMinutes(a.time) : Number.MAX_SAFE_INTEGER) -
      (b.time ? shift.toMinutes(b.time) : Number.MAX_SAFE_INTEGER),
  );
  const pending = scene.ended ? [] : entries.filter((p) => isPending(p.status));
  const history = scene.ended
    ? entries
    : entries.filter((p) => !isPending(p.status));

  const schedule = (items: typeof entries, label: string, archived = false) => (
    <ul aria-label={label} className="space-y-2.5">
      {items.map((p) => {
        const { state, note } = promiseState(p.status, p.time, scene.clock);
        const badge =
          p.status === 'kept'
            ? { label: 'Đã xong', tone: 'mint' as const }
            : p.status === 'carried' || (scene.ended && p.status === 'open')
              ? { label: 'Để lại cuối ca', tone: 'paper' as const }
              : { label: note, tone: TONE[state] };
        const remaining =
          p.time && !archived && p.status === 'open'
            ? shift.toMinutes(p.time) - shift.toMinutes(scene.clock.time)
            : 0;
        const Icon =
          p.status === 'kept' ? Check : p.time ? AlarmClock : BellRing;
        return (
          <li
            key={p.id}
            data-promise-status={p.status}
            data-promise-state={state}
            className={cn(
              'min-w-0 rounded-[20px] border-2 border-toon-ink px-3.5 py-3',
              archived
                ? 'border-toon-ink/25 bg-toon-paper'
                : 'bg-toon-paper shadow-toon-sm',
              !archived && state === 'due' && 'bg-[#fff0c1]',
              !archived && state === 'late' && 'bg-[#ffe3d8]',
            )}
          >
            <div className="flex flex-wrap items-start justify-between gap-x-2 gap-y-1.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  aria-hidden
                  className={cn(
                    'grid size-9 shrink-0 place-items-center rounded-xl border-2 border-toon-ink',
                    archived ? 'bg-toon-cream' : 'bg-toon-mustard',
                    p.status === 'kept' && 'bg-toon-mint',
                  )}
                >
                  <Icon size={17} strokeWidth={2.6} />
                </span>
                {p.time ? (
                  <div className="flex min-w-0 flex-col">
                    <span className="text-[10px] leading-tight text-toon-ink-soft">
                      {p.deadline ? 'Trước' : 'Lúc'}
                    </span>
                    <time
                      className={cn(
                        'font-toon font-extrabold leading-none tabular-nums',
                        archived ? 'text-xl' : 'text-[2rem]',
                      )}
                    >
                      {p.time}
                    </time>
                  </div>
                ) : (
                  <span className="font-toon text-sm font-extrabold">
                    Theo sự kiện
                  </span>
                )}
              </div>
              <ToonBadge tone={badge.tone}>{badge.label}</ToonBadge>
            </div>
            <div className="mt-2 border-t border-toon-ink/15 pt-2">
              <p className="font-bold leading-snug">{p.title}</p>
              {remaining > 0 && (
                <p className="mt-1 text-xs font-semibold text-toon-ink-soft">
                  Còn {remaining} phút trong ca
                </p>
              )}
              {p.personal && reminders && (
                <div className="mt-2 flex items-center justify-end gap-2">
                  {!archived && (
                    <button
                      type="button"
                      onClick={() => reminders.complete(p.id)}
                      aria-label={'Đánh dấu đã xong: ' + p.title}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-toon-ink/30 bg-toon-mint px-2 text-xs font-extrabold hover:border-toon-ink focus-visible:shadow-toon-focus"
                    >
                      <Check size={14} strokeWidth={2.6} aria-hidden />
                      Đã xong
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => reminders.remove(p.id)}
                    aria-label={'Xóa hẹn giờ: ' + p.title}
                    className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-toon-ink/30 px-2 text-xs font-extrabold text-toon-ink-soft hover:border-toon-ink hover:bg-toon-coral/35 focus-visible:shadow-toon-focus"
                  >
                    <Trash2 size={14} strokeWidth={2.5} aria-hidden />
                    Xóa
                  </button>
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="min-h-0 flex-1 space-y-4 overflow-y-auto bg-toon-cream p-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-toon-ink bg-toon-sand px-3.5 py-2.5">
        <h3 className="inline-flex items-center gap-2 text-base font-extrabold">
          <AlarmClock size={18} strokeWidth={2.6} aria-hidden />
          Hẹn giờ trong ca
        </h3>
        <span
          aria-label={
            scene.ended ? undefined : 'Giờ trong ca ' + scene.clock.time
          }
          className="inline-flex items-center gap-1.5 rounded-full bg-toon-paper px-2.5 py-1 text-xs font-extrabold tabular-nums"
        >
          <Clock3 size={13} strokeWidth={2.5} aria-hidden />
          {scene.ended ? 'Hết ca' : scene.clock.time}
        </span>
      </div>
      {canAdd &&
        (writing ? (
          <form
            aria-label="Tạo hẹn giờ"
            noValidate
            onSubmit={saveReminder}
            className="space-y-3 rounded-[20px] border-2 border-toon-ink bg-toon-paper p-3 shadow-toon-sm"
          >
            <label className="block">
              <span className="mb-1 block text-xs font-extrabold">
                Giờ hẹn trong ca
              </span>
              <ToonInput
                type="time"
                value={time}
                onChange={(event) => setTime(event.target.value)}
                style={{ colorScheme: 'light' }}
                required
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-extrabold">
                Nội dung nhắc
              </span>
              <ToonInput
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Ví dụ: kiểm tra lại log"
                maxLength={160}
                required
              />
            </label>
            {error && (
              <p role="alert" className="text-xs font-bold text-toon-maroon">
                {error}
              </p>
            )}
            <div className="flex flex-wrap justify-end gap-2">
              <ToonButton
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => setWriting(false)}
              >
                Hủy
              </ToonButton>
              <ToonButton type="submit" size="sm">
                Lưu hẹn giờ
              </ToonButton>
            </div>
          </form>
        ) : (
          <ToonButton
            type="button"
            size="sm"
            block
            leftIcon={<Plus size={16} strokeWidth={2.6} />}
            onClick={startReminder}
          >
            Thêm hẹn giờ
          </ToonButton>
        ))}
      {pending.length > 0 && schedule(pending, 'Lời hẹn đang theo dõi')}
      {history.length > 0 && (
        <section className="space-y-2">
          <h4 className="font-toon text-sm font-extrabold">
            {scene.ended ? 'Kết quả lời hẹn' : 'Lịch sử'}
          </h4>
          {schedule(history, 'Lịch sử lời hẹn', true)}
        </section>
      )}
      {entries.length === 0 && (
        <p className="rounded-xl border border-dashed border-toon-ink/35 bg-toon-paper px-3 py-4 text-center text-toon-ink-soft">
          Chưa có lời hẹn nào trong ca.
        </p>
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import { shift } from '@datn/game-core';
import type { SceneView } from '../../../api/types';

export interface ShiftReminder {
  id: string;
  time: string;
  title: string;
  completed: boolean;
  notified: boolean;
}

export interface ShiftReminders {
  items: ShiftReminder[];
  dueCount: number;
  notice?: ShiftReminder;
  add: (time: string, title: string) => void;
  complete: (id: string) => void;
  remove: (id: string) => void;
}

const EMPTY_REMINDERS: ShiftReminder[] = [];
const storageKey = (runId: string) => 'jobquest:shift-reminders:' + runId;

function readReminders(runId: string): ShiftReminder[] {
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem(storageKey(runId)) ?? '[]',
    );
    if (!Array.isArray(value)) return [];
    return value.filter(
      (item): item is ShiftReminder =>
        item &&
        typeof item.id === 'string' &&
        typeof item.title === 'string' &&
        typeof item.completed === 'boolean' &&
        typeof item.notified === 'boolean' &&
        typeof item.time === 'string' &&
        /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(item.time),
    );
  } catch {
    return [];
  }
}

export function saveShiftReminders(runId: string, items: ShiftReminder[]) {
  try {
    localStorage.setItem(storageKey(runId), JSON.stringify(items));
  } catch {
    // Reminders still work during the current session when storage is unavailable.
  }
}

export function useShiftReminders(
  runId: string,
  scene: Pick<SceneView, 'clock' | 'ended'> | null | undefined,
): ShiftReminders {
  const [data, setData] = useState<{
    runId: string;
    items: ShiftReminder[];
    notices: ShiftReminder[];
  }>(() => ({
    runId,
    items: readReminders(runId),
    notices: [],
  }));
  const items = data.runId === runId ? data.items : EMPTY_REMINDERS;
  const now = scene ? shift.toMinutes(scene.clock.time) : -1;
  const ended = scene?.ended ?? false;
  const notice = !ended && data.runId === runId ? data.notices[0] : undefined;

  useEffect(() => {
    setData((current) =>
      current.runId === runId
        ? current
        : { runId, items: readReminders(runId), notices: [] },
    );
  }, [runId]);

  useEffect(() => {
    if (data.runId !== runId) return;
    saveShiftReminders(runId, items);
  }, [data.runId, items, runId]);

  useEffect(() => {
    if (ended || now < 0) return;
    setData((current) => {
      if (current.runId !== runId) return current;
      const due = current.items.filter(
        (item) =>
          !item.completed &&
          !item.notified &&
          now >= shift.toMinutes(item.time),
      );
      if (!due.length) return current;
      const ids = new Set(due.map((item) => item.id));
      return {
        ...current,
        items: current.items.map((item) =>
          ids.has(item.id) ? { ...item, notified: true } : item,
        ),
        notices: [...current.notices, ...due],
      };
    });
  }, [ended, items, now, runId]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => {
      setData((current) =>
        current.notices[0] === notice
          ? { ...current, notices: current.notices.slice(1) }
          : current,
      );
    }, 6500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const update = (change: (items: ShiftReminder[]) => ShiftReminder[]) => {
    setData((current) =>
      current.runId === runId
        ? { ...current, items: change(current.items) }
        : current,
    );
  };

  return {
    items,
    notice,
    dueCount: ended
      ? 0
      : items.filter(
          (item) => !item.completed && now >= shift.toMinutes(item.time),
        ).length,
    add: (time, title) => {
      const reminder = {
        id: crypto.randomUUID(),
        time,
        title,
        completed: false,
        notified: false,
      };
      update((current) => [...current, reminder]);
    },
    complete: (id) =>
      update((current) =>
        current.map((item) =>
          item.id === id ? { ...item, completed: true } : item,
        ),
      ),
    remove: (id) =>
      update((current) => current.filter((item) => item.id !== id)),
  };
}

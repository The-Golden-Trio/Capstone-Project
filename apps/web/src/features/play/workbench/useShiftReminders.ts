import { useEffect, useRef, useState } from 'react';
import { shift } from '@datn/game-core';
import { useToast } from '@datn/ui';
import type { SceneView } from '../../../api/types';

interface ShiftReminder {
  id: string;
  time: string;
  title: string;
  completed: boolean;
  notified: boolean;
}

export interface ShiftReminders {
  items: ShiftReminder[];
  dueCount: number;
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

export function useShiftReminders(
  runId: string,
  scene: Pick<SceneView, 'clock' | 'ended'> | null | undefined,
): ShiftReminders {
  const [data, setData] = useState(() => ({
    runId,
    items: readReminders(runId),
  }));
  const { toast } = useToast();
  const announced = useRef(new Set<string>());
  const items = data.runId === runId ? data.items : EMPTY_REMINDERS;
  const now = scene ? shift.toMinutes(scene.clock.time) : -1;
  const ended = scene?.ended ?? false;

  useEffect(() => {
    setData((current) =>
      current.runId === runId
        ? current
        : { runId, items: readReminders(runId) },
    );
  }, [runId]);

  useEffect(() => {
    if (data.runId !== runId) return;
    try {
      localStorage.setItem(storageKey(runId), JSON.stringify(data.items));
    } catch {
      // Reminders still work during the current session when storage is unavailable.
    }
  }, [data, runId]);

  useEffect(() => {
    if (ended) return;
    const due = items.filter(
      (item) =>
        !item.completed &&
        !item.notified &&
        now >= shift.toMinutes(item.time) &&
        !announced.current.has(item.id),
    );
    if (!due.length) return;
    const ids = new Set(due.map((item) => item.id));
    for (const item of due) {
      announced.current.add(item.id);
      toast({
        tone: 'gold',
        title: 'Đến giờ hẹn · ' + item.time,
        description: item.title,
      });
    }
    setData((current) =>
      current.runId === runId
        ? {
            ...current,
            items: current.items.map((item) =>
              ids.has(item.id) ? { ...item, notified: true } : item,
            ),
          }
        : current,
    );
  }, [ended, items, now, runId, toast]);

  const update = (change: (items: ShiftReminder[]) => ShiftReminder[]) => {
    setData((current) =>
      current.runId === runId
        ? { ...current, items: change(current.items) }
        : current,
    );
  };

  return {
    items,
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

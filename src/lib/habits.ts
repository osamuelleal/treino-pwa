import type { HabitSource } from './types';
import { addDays, parseISODate, startOfWeek, toISODate } from './dates';

export function computeStreak(
  marks: Record<string, HabitSource>,
  today = new Date(),
): { current: number; best: number } {
  const todayIso = toISODate(today);
  let current = 0;
  let cursor = marks[todayIso] ? new Date(today.getFullYear(), today.getMonth(), today.getDate()) : addDays(today, -1);
  while (marks[toISODate(cursor)]) {
    current += 1;
    cursor = addDays(cursor, -1);
  }

  const sorted = Object.keys(marks).sort();
  let best = 0;
  let run = 0;
  let prev: string | null = null;
  for (const iso of sorted) {
    if (prev && toISODate(addDays(parseISODate(prev), 1)) === iso) {
      run += 1;
    } else {
      run = 1;
    }
    best = Math.max(best, run);
    prev = iso;
  }

  return { current, best: Math.max(best, current) };
}

export function weekDays(today = new Date()): { iso: string; date: Date }[] {
  const start = startOfWeek(today);
  return Array.from({ length: 7 }, (_, i) => {
    const date = addDays(start, i);
    return { iso: toISODate(date), date };
  });
}

export function countWeekMarks(marks: Record<string, HabitSource>, today = new Date()): number {
  return weekDays(today).reduce((total, day) => total + (marks[day.iso] ? 1 : 0), 0);
}

export function countMonthMarks(
  marks: Record<string, HabitSource>,
  year: number,
  month: number,
): number {
  const prefix = `${year}-${String(month + 1).padStart(2, '0')}-`;
  return Object.keys(marks).filter((iso) => iso.startsWith(prefix)).length;
}

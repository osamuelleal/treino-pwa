import { Check } from 'lucide-react';
import { WEEKDAY_INITIALS, toISODate } from '@/lib/dates';
import { weekDays } from '@/lib/habits';
import type { HabitSource } from '@/lib/types';
import { cn } from '@/lib/utils';

interface WeekStripProps {
  marks: Record<string, HabitSource>;
  today?: Date;
}

export function WeekStrip({ marks, today }: WeekStripProps) {
  const now = today ?? new Date();
  const todayIso = toISODate(now);
  const days = weekDays(now);

  return (
    <div className="grid grid-cols-7 gap-1">
      {days.map((day, i) => {
        const marked = Boolean(marks[day.iso]);
        const isToday = day.iso === todayIso;
        const isFuture = day.iso > todayIso;
        return (
          <div key={day.iso} className="flex flex-col items-center gap-1.5">
            <span
              className={cn(
                'text-[10px] font-bold uppercase tracking-wider',
                isToday ? 'text-primary' : 'text-muted-foreground/70',
              )}
            >
              {WEEKDAY_INITIALS[i]}
            </span>
            <span
              aria-label={`${day.date.getDate()} — ${marked ? 'marcado' : 'não marcado'}`}
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full border text-sm font-bold transition-colors',
                marked
                  ? 'border-primary bg-primary text-primary-foreground shadow-[0_6px_16px_-6px_rgba(200,245,60,0.7)]'
                  : isToday
                    ? 'border-primary/60 bg-primary/5 text-foreground'
                    : isFuture
                      ? 'border-border/60 text-muted-foreground/40'
                      : 'border-border text-muted-foreground',
              )}
            >
              {marked ? <Check className="size-4" strokeWidth={3} /> : day.date.getDate()}
            </span>
          </div>
        );
      })}
    </div>
  );
}

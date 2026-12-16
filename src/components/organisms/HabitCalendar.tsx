import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  MONTH_NAMES,
  WEEKDAY_INITIALS,
  getMonthGrid,
  monthLabel,
  toISODate,
} from '@/lib/dates';
import type { HabitSource } from '@/lib/types';
import { cn } from '@/lib/utils';

interface HabitCalendarProps {
  marks: Record<string, HabitSource>;
  year: number;
  month: number;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onSelectDay: (iso: string, dateLabel: string) => void;
}

export function HabitCalendar({
  marks,
  year,
  month,
  onPrevMonth,
  onNextMonth,
  onSelectDay,
}: HabitCalendarProps) {
  const todayIso = toISODate(new Date());
  const cells = getMonthGrid(year, month);

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <p className="text-base font-bold tracking-tight text-foreground">{monthLabel(year, month)}</p>
        <div className="flex items-center gap-1.5">
          <Button variant="secondary" size="iconSm" aria-label="Mês anterior" onClick={onPrevMonth}>
            <ChevronLeft />
          </Button>
          <Button variant="secondary" size="iconSm" aria-label="Próximo mês" onClick={onNextMonth}>
            <ChevronRight />
          </Button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1">
        {WEEKDAY_INITIALS.map((initial, i) => (
          <span
            key={i}
            className="pb-1 text-center text-[10px] font-bold uppercase tracking-wider text-muted-foreground/70"
          >
            {initial}
          </span>
        ))}
        {cells.map((cell) => {
          const marked = Boolean(marks[cell.iso]);
          const isToday = cell.iso === todayIso;
          const isFuture = cell.iso > todayIso;
          const date = new Date(year, month, Number(cell.iso.slice(8, 10)));
          const label = `${date.getDate()} de ${MONTH_NAMES[date.getMonth()]}`;
          return (
            <div key={cell.iso} className="flex justify-center">
              <button
                type="button"
                disabled={!cell.inMonth}
                onClick={() => onSelectDay(cell.iso, label)}
                aria-label={`${label}${marked ? ', marcado' : ''}`}
                aria-pressed={marked}
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition-all active:scale-95',
                  !cell.inMonth && 'invisible',
                  marked
                    ? 'bg-primary text-primary-foreground shadow-[0_6px_16px_-6px_rgba(200,245,60,0.7)]'
                    : isToday
                      ? 'border border-primary/70 text-foreground'
                      : isFuture
                        ? 'border border-transparent text-muted-foreground/45 hover:border-border'
                        : 'text-foreground/85 hover:bg-secondary',
                )}
              >
                {marked ? <Check className="size-4" strokeWidth={3} /> : cell.day}
              </button>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

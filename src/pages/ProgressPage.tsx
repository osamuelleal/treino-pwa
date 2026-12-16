import { useState } from 'react';
import { CalendarDays, Check, Flame, Trophy } from 'lucide-react';
import { AppHeader } from '@/components/organisms/AppHeader';
import { HabitCalendar } from '@/components/organisms/HabitCalendar';
import { DayDetailSheet } from '@/components/organisms/DayDetailSheet';
import { StatCard } from '@/components/molecules/StatCard';
import { StreakBadge } from '@/components/atoms/StreakBadge';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  capitalizeFirst,
  formatDuration,
  formatShortDate,
  parseISODate,
  toISODate,
} from '@/lib/dates';
import { computeStreak, countMonthMarks, countWeekMarks } from '@/lib/habits';
import { useAppStore } from '@/store/useAppStore';

interface SelectedDay {
  iso: string;
  label: string;
}

export function ProgressPage() {
  const habitMarks = useAppStore((s) => s.habitMarks);
  const sessions = useAppStore((s) => s.sessions);
  const toggleHabitDay = useAppStore((s) => s.toggleHabitDay);
  const profile = useAppStore((s) => s.profile);

  const [cursor, setCursor] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });
  const [selectedDay, setSelectedDay] = useState<SelectedDay | null>(null);

  const now = new Date();
  const streak = computeStreak(habitMarks, now);
  const weekCount = countWeekMarks(habitMarks, now);
  const weeklyGoal = profile?.weeklyGoal ?? 3;
  const monthCount = countMonthMarks(habitMarks, cursor.year, cursor.month);

  const recentSessions = [...sessions].sort((a, b) => b.finishedAt - a.finishedAt).slice(0, 5);
  const daySessions = selectedDay
    ? sessions.filter((s) => s.date === selectedDay.iso).sort((a, b) => a.finishedAt - b.finishedAt)
    : [];
  const selectedMarked = selectedDay ? Boolean(habitMarks[selectedDay.iso]) : false;

  const moveMonth = (delta: number) => {
    setCursor((current) => {
      const date = new Date(current.year, current.month + delta, 1);
      return { year: date.getFullYear(), month: date.getMonth() };
    });
  };

  return (
    <>
      <AppHeader />
      <main className="px-5 pb-28">
        <section className="pt-4">
          <h1 className="text-[1.75rem] font-extrabold leading-tight tracking-tight text-foreground">
            Progresso
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Marque os dias que você foi e acompanhe sua constância.
          </p>
        </section>

        <section className="mt-4 grid grid-cols-3 gap-2">
          <StatCard
            icon={<Flame />}
            label="Sequência"
            accent
            value={
              <>
                {streak.current}
                <span className="ml-1 text-[11px] font-semibold text-muted-foreground">
                  {streak.current === 1 ? 'dia' : 'dias'}
                </span>
              </>
            }
          />
          <StatCard
            icon={<Trophy />}
            label="Recorde"
            value={
              <>
                {streak.best}
                <span className="ml-1 text-[11px] font-semibold text-muted-foreground">
                  {streak.best === 1 ? 'dia' : 'dias'}
                </span>
              </>
            }
          />
          <StatCard
            icon={<CalendarDays />}
            label="No mês"
            value={
              <>
                {monthCount}
                <span className="ml-1 text-[11px] font-semibold text-muted-foreground">
                  {monthCount === 1 ? 'dia' : 'dias'}
                </span>
              </>
            }
          />
        </section>

        <section className="mt-4">
          <HabitCalendar
            marks={habitMarks}
            year={cursor.year}
            month={cursor.month}
            onPrevMonth={() => moveMonth(-1)}
            onNextMonth={() => moveMonth(1)}
            onSelectDay={(iso, label) => setSelectedDay({ iso, label })}
          />
        </section>

        <section className="mt-3">
          <Card className="p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  Meta da semana
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  {weekCount} de {weeklyGoal} {weeklyGoal === 1 ? 'treino' : 'treinos'}
                </p>
              </div>
              <StreakBadge current={streak.current} />
            </div>
            <Progress
              className="mt-3"
              value={Math.min(1, weekCount / weeklyGoal) * 100}
            />
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Toque em qualquer dia do calendário pra ver os treinos ou marcar manualmente.
              Concluir um treino marca o dia sozinho.
            </p>
          </Card>
        </section>

        <section className="mt-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Últimos treinos
            </h2>
            <span className="text-xs text-muted-foreground">
              {sessions.length} {sessions.length === 1 ? 'no total' : 'no total'}
            </span>
          </div>

          {recentSessions.length === 0 ? (
            <p className="mt-3 rounded-2xl border border-dashed border-border px-4 py-6 text-center text-sm leading-relaxed text-muted-foreground">
              Nenhum treino concluído ainda. Quando você finalizar um treino, ele aparece aqui.
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {recentSessions.map((session) => (
                <Card key={session.id} className="flex items-center gap-3 p-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                    <Check className="size-5" strokeWidth={2.8} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="truncate text-sm font-bold text-foreground">
                        {session.workoutName}
                      </p>
                      <p className="shrink-0 text-[11px] font-medium text-muted-foreground">
                        {capitalizeFirst(formatShortDate(parseISODate(session.date)))}
                      </p>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {session.completedSets} de {session.totalSets} séries ·{' '}
                      {formatDuration(session.durationSec)}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>
      </main>

      <DayDetailSheet
        open={Boolean(selectedDay)}
        onOpenChange={(open) => {
          if (!open) setSelectedDay(null);
        }}
        iso={selectedDay?.iso ?? toISODate(now)}
        dateLabel={selectedDay?.label ?? ''}
        marked={selectedMarked}
        sessions={daySessions}
        onToggleMark={() => {
          if (selectedDay) toggleHabitDay(selectedDay.iso);
        }}
      />
    </>
  );
}

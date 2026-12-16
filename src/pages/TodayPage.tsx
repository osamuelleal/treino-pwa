import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, ChevronRight, Dumbbell, Play, Plus, Timer } from 'lucide-react';
import { AppHeader } from '@/components/organisms/AppHeader';
import { WeekStrip } from '@/components/organisms/WeekStrip';
import { StreakBadge } from '@/components/atoms/StreakBadge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { capitalizeFirst, formatLongDate, greeting, toISODate } from '@/lib/dates';
import { computeStreak, countWeekMarks } from '@/lib/habits';
import { estimateMinutes, getNextWorkout, totalSets } from '@/lib/workouts';
import { useAppStore } from '@/store/useAppStore';

export function TodayPage() {
  const profile = useAppStore((s) => s.profile);
  const workouts = useAppStore((s) => s.workouts);
  const sessions = useAppStore((s) => s.sessions);
  const habitMarks = useAppStore((s) => s.habitMarks);
  const active = useAppStore((s) => s.active);
  const startWorkout = useAppStore((s) => s.startWorkout);
  const toggleHabitDay = useAppStore((s) => s.toggleHabitDay);
  const navigate = useNavigate();

  const now = new Date();
  const todayIso = toISODate(now);
  const firstName = (profile?.name ?? '').trim().split(/\s+/)[0] ?? '';
  const streak = computeStreak(habitMarks, now);
  const weekCount = countWeekMarks(habitMarks, now);
  const weeklyGoal = profile?.weeklyGoal ?? 3;
  const markedToday = Boolean(habitMarks[todayIso]);

  const nextWorkout = useMemo(() => getNextWorkout(workouts, sessions), [workouts, sessions]);

  const handleStart = (workoutId: string) => {
    if (startWorkout(workoutId)) navigate('/treino-ativo');
  };

  return (
    <>
      <AppHeader />
      <main className="px-5 pb-28">
        <section className="pt-4">
          <p className="text-xs font-medium text-muted-foreground">
            {capitalizeFirst(formatLongDate(now))}
          </p>
          <h1 className="mt-1 text-[1.75rem] font-extrabold leading-tight tracking-tight text-foreground">
            {greeting(now)}
            {firstName ? `, ${firstName}` : ''}
          </h1>
        </section>

        {active ? (
          <section className="rise-in mt-5">
            <Card className="relative overflow-hidden border-primary/30 bg-gradient-to-br from-primary/[0.16] via-card to-card p-5">
              <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-primary/15 blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                  <span className="pulse-dot h-2 w-2 rounded-full bg-primary" />
                  Treino em andamento
                </div>
                <p className="mt-2 text-[2rem] font-extrabold leading-none tracking-tight text-foreground">
                  {active.workoutName}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Você parou no meio — continue de onde estava.
                </p>
                <Button size="lg" className="mt-5 w-full" asChild>
                  <Link to="/treino-ativo">
                    Continuar treino
                    <Play className="fill-current" />
                  </Link>
                </Button>
              </div>
            </Card>
          </section>
        ) : nextWorkout ? (
          <section className="rise-in mt-5">
            <Card className="relative overflow-hidden border-primary/20 p-5 shadow-[0_24px_60px_-30px_rgba(200,245,60,0.35)]">
              <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-primary/15 blur-3xl" />
              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  <Badge className="gap-1.5 px-3 py-1.5">
                    <Dumbbell className="size-3.5" /> A seguir
                  </Badge>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {nextWorkout.entries.length}{' '}
                    {nextWorkout.entries.length === 1 ? 'exercício' : 'exercícios'}
                  </span>
                </div>
                <h2 className="mt-4 text-[2.25rem] font-extrabold leading-none tracking-tight text-foreground">
                  {nextWorkout.name}
                </h2>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Timer className="size-3.5 text-primary" />~{estimateMinutes(nextWorkout)} min
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Dumbbell className="size-3.5 text-primary" />
                    {totalSets(nextWorkout.entries)} séries
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate(`/treinos/${nextWorkout.id}`)}
                    className="inline-flex items-center gap-0.5 font-semibold text-primary hover:underline"
                  >
                    Ver treino
                    <ChevronRight className="size-3.5" />
                  </button>
                </div>
                <Button
                  size="lg"
                  className="mt-5 w-full"
                  onClick={() => handleStart(nextWorkout.id)}
                  disabled={nextWorkout.entries.length === 0}
                >
                  Começar treino
                  <Play className="fill-current" />
                </Button>
                {nextWorkout.entries.length === 0 ? (
                  <p className="mt-2 text-center text-xs text-muted-foreground">
                    Adicione exercícios nesse treino pra poder começá-lo.
                  </p>
                ) : null}
              </div>
            </Card>
          </section>
        ) : (
          <section className="mt-5">
            <Card className="border-dashed p-6 text-center">
              <p className="text-sm font-semibold text-foreground">Você ainda não tem treinos</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Monte seu primeiro treino com exercícios do catálogo e escolha as opções A/B/C.
              </p>
              <Button className="mt-4" asChild>
                <Link to="/treinos">
                  <Plus />
                  Montar meu primeiro treino
                </Link>
              </Button>
            </Card>
          </section>
        )}

        <section className="mt-4">
          <Card className="p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  Sua semana
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  {weekCount} de {weeklyGoal} {weeklyGoal === 1 ? 'treino' : 'treinos'}{' '}
                  <span className="font-normal text-muted-foreground">na meta</span>
                </p>
              </div>
              <StreakBadge current={streak.current} />
            </div>

            <div className="mt-4">
              <WeekStrip marks={habitMarks} today={now} />
            </div>
            <Progress
              value={Math.min(1, weekCount / weeklyGoal) * 100}
              className="mt-4"
            />

            <div className="mt-4 flex gap-2">
              <Button
                variant={markedToday ? 'default' : 'secondary'}
                className="flex-1"
                aria-pressed={markedToday}
                onClick={() => toggleHabitDay(todayIso)}
              >
                {markedToday ? <Check strokeWidth={3} /> : <Plus />}
                Fui hoje
              </Button>
              <Button variant="ghost" className="flex-1" asChild>
                <Link to="/progresso">
                  Ver histórico
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </Card>
        </section>

        <p className="mt-4 px-2 text-center text-xs leading-relaxed text-muted-foreground">
          {markedToday
            ? 'Dia marcado. Se quiser desmarcar, toque no botão “Fui hoje” ou no calendário do Progresso.'
            : 'Marque “Fui hoje” pra manter sua sequência — ou conclua um treino que o dia marca sozinho.'}
        </p>
      </main>
    </>
  );
}

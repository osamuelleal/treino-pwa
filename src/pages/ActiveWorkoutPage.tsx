import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Check, ChevronLeft, ChevronRight, Clock, Repeat2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ActiveExerciseCard } from '@/components/organisms/ActiveExerciseCard';
import { ExerciseOptionsSheet } from '@/components/organisms/ExerciseOptionsSheet';
import { WorkoutSummaryView } from '@/components/organisms/WorkoutSummaryView';
import { RestTimerBar } from '@/components/molecules/RestTimerBar';
import { ConfirmDialog } from '@/components/molecules/ConfirmDialog';
import { getExercise } from '@/lib/catalog';
import { formatClock } from '@/lib/dates';
import { playRestDoneTone } from '@/lib/sound';
import type { Session } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/useAppStore';

function useNow(intervalMs: number): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

export function ActiveWorkoutPage() {
  const active = useAppStore((s) => s.active);
  const setActiveIndex = useAppStore((s) => s.setActiveIndex);
  const swapActiveExercise = useAppStore((s) => s.swapActiveExercise);
  const revertActiveExercise = useAppStore((s) => s.revertActiveExercise);
  const toggleActiveSet = useAppStore((s) => s.toggleActiveSet);
  const cancelWorkout = useAppStore((s) => s.cancelWorkout);
  const finishWorkout = useAppStore((s) => s.finishWorkout);
  const navigate = useNavigate();

  const [optionsOpen, setOptionsOpen] = useState(false);
  const [exitOpen, setExitOpen] = useState(false);
  const [finishOpen, setFinishOpen] = useState(false);
  const [summary, setSummary] = useState<Session | null>(null);
  const [rest, setRest] = useState<{ endsAt: number; total: number } | null>(null);
  const now = useNow(500);

  useEffect(() => {
    if (!rest) return;
    if (rest.endsAt - now <= 0) {
      playRestDoneTone();
      setRest(null);
    }
  }, [rest, now]);

  if (!active && !summary) {
    return <Navigate to="/" replace />;
  }

  if (!active && summary) {
    return <WorkoutSummaryView session={summary} />;
  }

  if (!active) return <Navigate to="/" replace />;

  const currentIndex = Math.min(active.currentIndex, active.exercises.length - 1);
  const activeExercise = active.exercises[currentIndex];
  const exercise = activeExercise ? getExercise(activeExercise.exerciseId) : undefined;

  const totalSetsCount = active.exercises.reduce((sum, ex) => sum + ex.sets, 0);
  const completedSetsCount = active.exercises.reduce(
    (sum, ex) => sum + ex.completedSets.filter(Boolean).length,
    0,
  );
  const currentCompleted = activeExercise
    ? activeExercise.completedSets.filter(Boolean).length
    : 0;
  const allCurrentDone = activeExercise ? currentCompleted >= activeExercise.sets : false;
  const isLastExercise = currentIndex >= active.exercises.length - 1;
  const elapsed = Math.max(0, Math.floor((now - active.startedAt) / 1000));
  const progressPercent = totalSetsCount > 0 ? (completedSetsCount / totalSetsCount) * 100 : 0;
  const restRemaining = rest ? Math.max(0, Math.ceil((rest.endsAt - now) / 1000)) : 0;

  const handleToggleSet = (setIndex: number) => {
    if (!activeExercise) return;
    const wasDone = activeExercise.completedSets[setIndex];
    toggleActiveSet(currentIndex, setIndex);
    if (!wasDone && activeExercise.restSec > 0) {
      const remainingAfter = totalSetsCount - (completedSetsCount + 1);
      if (remainingAfter > 0) {
        setRest({
          endsAt: Date.now() + activeExercise.restSec * 1000,
          total: activeExercise.restSec,
        });
      }
    }
  };

  const handleSwapSession = (exerciseId: string) => {
    setRest(null);
    swapActiveExercise(currentIndex, exerciseId, 'session');
  };

  const handleSwapPlan = (exerciseId: string) => {
    setRest(null);
    swapActiveExercise(currentIndex, exerciseId, 'plan');
  };

  const handleRevert = () => {
    setRest(null);
    revertActiveExercise(currentIndex);
  };

  const handleConfirmExit = () => {
    cancelWorkout();
    setRest(null);
    navigate('/', { replace: true });
  };

  const handleConfirmFinish = () => {
    const session = finishWorkout();
    if (session) {
      setRest(null);
      setSummary(session);
    }
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col sm:border-x sm:border-border/60">
      <header className="pt-safe flex items-center justify-between gap-3 px-5 pb-3">
        <Button
          variant="secondary"
          size="icon"
          aria-label="Fechar treino"
          onClick={() => setExitOpen(true)}
        >
          <X />
        </Button>
        <div className="min-w-0 text-center">
          <p className="truncate text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
            {active.workoutName}
          </p>
          <p className="numeric flex items-center justify-center gap-1.5 text-lg font-extrabold leading-tight text-foreground">
            <Clock className="size-4 text-primary" />
            {formatClock(elapsed)}
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="text-primary"
          disabled={completedSetsCount === 0}
          onClick={() => setFinishOpen(true)}
        >
          Finalizar
        </Button>
      </header>

      <main className="flex-1 px-5 pb-[calc(240px+env(safe-area-inset-bottom))]">
        <div className="flex items-center justify-between text-[11px] font-semibold text-muted-foreground">
          <span>
            <span className="numeric text-foreground">{completedSetsCount}</span> de{' '}
            <span className="numeric">{totalSetsCount}</span> séries
          </span>
          <span className="numeric">{Math.round(progressPercent)}%</span>
        </div>
        <Progress value={progressPercent} className="mt-2" />

        <div className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1">
          {active.exercises.map((ex, i) => {
            const info = getExercise(ex.exerciseId);
            const done = ex.completedSets.every(Boolean);
            const current = i === currentIndex;
            const swapped = ex.exerciseId !== ex.originalExerciseId;
            return (
              <button
                key={ex.entryId}
                type="button"
                aria-current={current ? 'step' : undefined}
                onClick={() => setActiveIndex(i)}
                className={cn(
                  'flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors',
                  current
                    ? 'border-primary bg-primary text-primary-foreground'
                    : done
                      ? 'border-primary/30 bg-primary/10 text-primary'
                      : 'border-border bg-card text-muted-foreground hover:text-foreground',
                )}
              >
                {done && !current ? (
                  <Check className="size-3.5" strokeWidth={3} />
                ) : (
                  <span className="numeric opacity-70">{i + 1}</span>
                )}
                <span className="max-w-[120px] truncate">{info?.name ?? 'Exercício'}</span>
                {swapped ? <Repeat2 className="size-3.5 shrink-0" /> : null}
              </button>
            );
          })}
        </div>

        {activeExercise && exercise ? (
          <div className="mt-3">
            <ActiveExerciseCard
              activeExercise={activeExercise}
              exercise={exercise}
              index={currentIndex}
              total={active.exercises.length}
              onToggleSet={handleToggleSet}
              onOpenOptions={() => setOptionsOpen(true)}
              onRevert={handleRevert}
            />
          </div>
        ) : (
          <p className="mt-6 rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
            Exercício não encontrado no catálogo.
          </p>
        )}

      </main>

      <div className="fixed bottom-0 left-1/2 z-40 w-full max-w-[480px] -translate-x-1/2 border-t border-border/70 bg-background/90 px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-xl sm:border-x">
        {rest ? (
          <div className="mb-3">
            <RestTimerBar
              remaining={restRemaining}
              total={rest.total}
              onSkip={() => setRest(null)}
            />
          </div>
        ) : null}
        <div className="flex gap-2">
          <Button
            variant="secondary"
            className="flex-1"
            disabled={currentIndex === 0}
            onClick={() => setActiveIndex(currentIndex - 1)}
          >
            <ChevronLeft />
            Anterior
          </Button>
          {isLastExercise ? (
            <Button
              className="flex-1"
              disabled={completedSetsCount === 0}
              onClick={() => setFinishOpen(true)}
            >
              <Check />
              Finalizar treino
            </Button>
          ) : (
            <Button
              variant={allCurrentDone ? 'default' : 'secondary'}
              className="flex-1"
              onClick={() => setActiveIndex(currentIndex + 1)}
            >
              Próximo
              <ChevronRight />
            </Button>
          )}
        </div>
      </div>

      {exercise && activeExercise ? (
        <ExerciseOptionsSheet
          open={optionsOpen}
          onOpenChange={setOptionsOpen}
          exercise={exercise}
          variant="active"
          onSwapPlan={handleSwapPlan}
          onSwapSession={handleSwapSession}
        />
      ) : null}

      <ConfirmDialog
        open={exitOpen}
        onOpenChange={setExitOpen}
        title="Sair do treino?"
        description="O progresso deste treino não será salvo e o dia não será marcado."
        confirmLabel="Sair e descartar"
        cancelLabel="Continuar treinando"
        destructive
        onConfirm={handleConfirmExit}
      />

      <ConfirmDialog
        open={finishOpen}
        onOpenChange={setFinishOpen}
        title="Finalizar treino?"
        description={
          completedSetsCount < totalSetsCount
            ? `Você concluiu ${completedSetsCount} de ${totalSetsCount} séries. O que faltou fica de fora, mas o dia será marcado.`
            : 'Todas as séries foram concluídas. Bora ver o resumo!'
        }
        confirmLabel="Finalizar"
        cancelLabel="Voltar"
        onConfirm={handleConfirmFinish}
      />
    </div>
  );
}

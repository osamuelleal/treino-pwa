import { useEffect, useState } from 'react';
import { Check, ChevronDown, Info, Repeat2, Undo2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExerciseImage } from '@/components/atoms/ExerciseImage';
import { equipmentLabel, getExercise, muscleLabel } from '@/lib/catalog';
import type { ActiveExercise, Exercise } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ActiveExerciseCardProps {
  activeExercise: ActiveExercise;
  exercise: Exercise;
  index: number;
  total: number;
  onToggleSet: (setIndex: number) => void;
  onOpenOptions: () => void;
  onRevert: () => void;
}

export function ActiveExerciseCard({
  activeExercise,
  exercise,
  index,
  total,
  onToggleSet,
  onOpenOptions,
  onRevert,
}: ActiveExerciseCardProps) {
  const [stepsOpen, setStepsOpen] = useState(false);

  useEffect(() => {
    setStepsOpen(false);
  }, [exercise.id]);

  const swapped = activeExercise.exerciseId !== activeExercise.originalExerciseId;
  const originalName = getExercise(activeExercise.originalExerciseId)?.name ?? 'Exercício original';

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between gap-2">
        <Badge variant="outline" className="px-2.5 py-1.5">
          {muscleLabel(exercise.muscle)} · {equipmentLabel(exercise.equipment)}
        </Badge>
        <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          Exercício {index + 1} de {total}
        </span>
      </div>

      <div className="mt-4 flex justify-center">
        <div className="relative">
          <div className="pointer-events-none absolute inset-0 -z-10 scale-125 rounded-full bg-primary/15 blur-3xl" />
          <div className="h-48 w-48 overflow-hidden rounded-[28px] bg-[#4b4d4c] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)] ring-1 ring-white/10">
            <ExerciseImage
              exercise={exercise}
              variant="gif"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      <h2 className="mt-4 text-center text-2xl font-extrabold leading-tight tracking-tight text-foreground">
        {exercise.name}
      </h2>

      {swapped ? (
        <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-primary/25 bg-primary/[0.06] px-3 py-2.5">
          <p className="min-w-0 text-[11px] leading-snug text-muted-foreground">
            Opção ativa neste treino.
            <span className="mt-0.5 block truncate text-foreground/80">Original: {originalName}</span>
          </p>
          <button
            type="button"
            onClick={onRevert}
            className="flex shrink-0 items-center gap-1 text-xs font-semibold text-primary transition-opacity hover:opacity-80"
          >
            <Undo2 className="size-3.5" />
            Voltar ao original
          </button>
        </div>
      ) : null}

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        <Button variant="secondary" size="sm" onClick={onOpenOptions}>
          <Repeat2 />
          Opções A/B/C
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setStepsOpen((open) => !open)}
          aria-expanded={stepsOpen}
        >
          <Info />
          Como fazer
          <ChevronDown className={cn('transition-transform duration-200', stepsOpen && 'rotate-180')} />
        </Button>
      </div>

      {stepsOpen ? (
        <ol className="mt-3 list-decimal space-y-1.5 rounded-2xl border border-border/70 bg-background/50 p-4 pl-7 text-sm leading-relaxed text-muted-foreground marker:font-bold marker:text-primary">
          {exercise.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      ) : null}

      <div className="mt-5 flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          Séries
        </span>
        <span className="text-xs font-semibold text-muted-foreground">
          <span className="numeric text-foreground">{activeExercise.sets}</span> ×{' '}
          <span className="numeric text-foreground">{activeExercise.reps}</span> repetições
        </span>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-2">
        {activeExercise.completedSets.map((done, i) => (
          <button
            key={i}
            type="button"
            aria-pressed={done}
            onClick={() => onToggleSet(i)}
            className={cn(
              'flex h-14 items-center justify-between rounded-2xl border px-4 text-sm font-semibold transition-all active:scale-[0.98]',
              done
                ? 'border-primary bg-primary text-primary-foreground shadow-[0_8px_20px_-10px_rgba(200,245,60,0.8)]'
                : 'border-border bg-background/60 text-foreground hover:border-primary/40',
            )}
          >
            <span>Série {i + 1}</span>
            <span
              className={cn(
                'flex h-6 w-6 items-center justify-center rounded-full border',
                done
                  ? 'border-primary-foreground/30 bg-primary-foreground/15'
                  : 'border-border',
              )}
            >
              {done ? (
                <Check className="size-3.5" strokeWidth={3.5} />
              ) : (
                <span className="size-1.5 rounded-full bg-muted-foreground/50" />
              )}
            </span>
          </button>
        ))}
      </div>
    </Card>
  );
}

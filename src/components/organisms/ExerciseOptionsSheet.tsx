import { useMemo } from 'react';
import { Check, Repeat2 } from 'lucide-react';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ExerciseImage } from '@/components/atoms/ExerciseImage';
import { ExerciseOptionCard } from '@/components/molecules/ExerciseOptionCard';
import { equipmentLabel, muscleLabel } from '@/lib/catalog';
import { getSimilarExercises } from '@/lib/similarity';
import type { Exercise } from '@/lib/types';

interface ExerciseOptionsSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  exercise: Exercise;
  variant: 'editor' | 'active';
  onSwapPlan: (exerciseId: string) => void;
  onSwapSession?: (exerciseId: string) => void;
}

export function ExerciseOptionsSheet({
  open,
  onOpenChange,
  exercise,
  variant,
  onSwapPlan,
  onSwapSession,
}: ExerciseOptionsSheetProps) {
  const options = useMemo(() => getSimilarExercises(exercise, 3), [exercise]);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        title="Opções A, B e C"
        description="Similares pra quando a academia estiver cheia."
      >
        <div className="flex items-center gap-3 rounded-2xl border border-border/60 bg-background/50 p-3">
          <span className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#4b4d4c]">
            <ExerciseImage exercise={exercise} className="h-full w-full object-cover" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Exercício atual
            </p>
            <p className="truncate text-sm font-semibold text-foreground">{exercise.name}</p>
            <p className="truncate text-[11px] text-muted-foreground">
              {muscleLabel(exercise.muscle)} · {equipmentLabel(exercise.equipment)}
            </p>
          </div>
        </div>

        <p className="mb-2 mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          Alternativas
        </p>
        <div className="space-y-2.5">
          {options.map((option) => (
            <ExerciseOptionCard
              key={option.exercise.id}
              label={option.label}
              exercise={option.exercise}
              actions={
                variant === 'editor' ? (
                  <Button
                    size="sm"
                    variant="secondary"
                    className="w-full border-primary/30 bg-primary/10 text-primary hover:border-primary/50 hover:bg-primary/15"
                    onClick={() => onSwapPlan(option.exercise.id)}
                  >
                    <Repeat2 />
                    Trocar por esta
                  </Button>
                ) : (
                  <>
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => {
                        onSwapSession?.(option.exercise.id);
                        onOpenChange(false);
                      }}
                    >
                      <Check />
                      Só hoje
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="flex-1"
                      onClick={() => {
                        onSwapPlan(option.exercise.id);
                        onOpenChange(false);
                      }}
                    >
                      <Repeat2 />
                      Trocar no plano
                    </Button>
                  </>
                )
              }
            />
          ))}
        </div>

        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          {variant === 'editor'
            ? 'A troca substitui o exercício neste treino. Séries e repetições são mantidas.'
            : '“Só hoje” vale só para este treino. “Trocar no plano” substitui o exercício de vez no seu treino.'}
        </p>
      </SheetContent>
    </Sheet>
  );
}

import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ChevronDown, ChevronUp, Plus, Repeat2, Trash2, X } from 'lucide-react';
import { TopBar } from '@/components/organisms/TopBar';
import { ExercisePickerSheet } from '@/components/organisms/ExercisePickerSheet';
import { ExerciseOptionsSheet } from '@/components/organisms/ExerciseOptionsSheet';
import { ConfirmDialog } from '@/components/molecules/ConfirmDialog';
import { StepperControl } from '@/components/molecules/StepperControl';
import { ExerciseImage } from '@/components/atoms/ExerciseImage';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { equipmentLabel, getExercise, muscleLabel } from '@/lib/catalog';
import { estimateMinutes, totalSets } from '@/lib/workouts';
import { useAppStore } from '@/store/useAppStore';

export function WorkoutEditorPage() {
  const { workoutId } = useParams();
  const navigate = useNavigate();

  const workout = useAppStore((s) => s.workouts.find((w) => w.id === workoutId));
  const renameWorkout = useAppStore((s) => s.renameWorkout);
  const deleteWorkout = useAppStore((s) => s.deleteWorkout);
  const addExerciseToWorkout = useAppStore((s) => s.addExerciseToWorkout);
  const removeEntry = useAppStore((s) => s.removeEntry);
  const updateEntry = useAppStore((s) => s.updateEntry);
  const moveEntry = useAppStore((s) => s.moveEntry);
  const swapEntryExercise = useAppStore((s) => s.swapEntryExercise);

  const [pickerOpen, setPickerOpen] = useState(false);
  const [optionsEntryId, setOptionsEntryId] = useState<string | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  if (!workout || !workoutId) {
    return <Navigate to="/treinos" replace />;
  }

  const entries = workout.entries;
  const optionsEntry = entries.find((entry) => entry.id === optionsEntryId) ?? null;
  const optionsExercise = optionsEntry ? getExercise(optionsEntry.exerciseId) : undefined;

  const handleDelete = () => {
    deleteWorkout(workout.id);
    navigate('/treinos', { replace: true });
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col sm:border-x sm:border-border/60">
      <TopBar
        title="Editar treino"
        backTo="/treinos"
        action={
          <Button
            variant="ghost"
            size="iconSm"
            aria-label="Apagar treino"
            className="text-destructive hover:bg-destructive/10"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 />
          </Button>
        }
      />

      <main className="flex-1 px-5 pb-28">
        <div className="rounded-3xl border border-border bg-card p-4">
          <label
            htmlFor="workout-name"
            className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground"
          >
            Nome do treino
          </label>
          <input
            id="workout-name"
            value={workout.name}
            onChange={(event) => renameWorkout(workout.id, event.target.value)}
            maxLength={36}
            placeholder="Treino A"
            className="mt-1 w-full bg-transparent text-2xl font-extrabold tracking-tight text-foreground outline-none placeholder:text-muted-foreground/40"
          />
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span>
              {entries.length} {entries.length === 1 ? 'exercício' : 'exercícios'}
            </span>
            <span className="size-1 rounded-full bg-muted-foreground/50" />
            <span>{totalSets(entries)} séries</span>
            <span className="size-1 rounded-full bg-muted-foreground/50" />
            <span>~{estimateMinutes(workout)} min</span>
          </div>
        </div>

        {entries.length === 0 ? (
          <div className="mt-4 rounded-3xl border border-dashed border-border px-5 py-8 text-center">
            <p className="text-sm font-semibold text-foreground">Esse treino ainda está vazio</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Adicione exercícios do catálogo pra montar o treino.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {entries.map((entry, index) => {
              const exercise = getExercise(entry.exerciseId);
              if (!exercise) return null;
              return (
                <Card key={entry.id} className="p-3.5">
                  <div className="flex items-start gap-3">
                    <Link
                      to={`/exercicios/${exercise.id}`}
                      aria-label={`Ver detalhes de ${exercise.name}`}
                      className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-[#4b4d4c]"
                    >
                      <ExerciseImage exercise={exercise} className="h-full w-full object-cover" />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-1">
                        <Link to={`/exercicios/${exercise.id}`} className="min-w-0">
                          <p className="text-[15px] font-bold leading-tight text-foreground">
                            {exercise.name}
                          </p>
                          <p className="mt-1 text-[11px] text-muted-foreground">
                            {muscleLabel(exercise.muscle)} · {equipmentLabel(exercise.equipment)}
                          </p>
                        </Link>
                        <div className="-mr-1 -mt-1 flex shrink-0 items-center">
                          <Button
                            variant="ghost"
                            size="iconSm"
                            aria-label="Mover para cima"
                            disabled={index === 0}
                            onClick={() => moveEntry(workout.id, entry.id, -1)}
                            className="h-8 w-8 text-muted-foreground"
                          >
                            <ChevronUp />
                          </Button>
                          <Button
                            variant="ghost"
                            size="iconSm"
                            aria-label="Mover para baixo"
                            disabled={index === entries.length - 1}
                            onClick={() => moveEntry(workout.id, entry.id, 1)}
                            className="h-8 w-8 text-muted-foreground"
                          >
                            <ChevronDown />
                          </Button>
                          <Button
                            variant="ghost"
                            size="iconSm"
                            aria-label={`Remover ${exercise.name}`}
                            onClick={() => removeEntry(workout.id, entry.id)}
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          >
                            <X />
                          </Button>
                        </div>
                      </div>

                      <div className="mt-2">
                        <Button
                          variant="secondary"
                          size="sm"
                          className="border-primary/25 bg-primary/10 text-primary hover:border-primary/40 hover:bg-primary/15"
                          onClick={() => setOptionsEntryId(entry.id)}
                        >
                          <Repeat2 />
                          Opções A/B/C
                        </Button>
                      </div>

                      <div className="mt-3 grid grid-cols-3 gap-2">
                        <StepperControl
                          label="Séries"
                          value={String(entry.sets)}
                          decrementLabel={`Diminuir séries de ${exercise.name}`}
                          incrementLabel={`Aumentar séries de ${exercise.name}`}
                          onDecrement={() =>
                            updateEntry(workout.id, entry.id, { sets: entry.sets - 1 })
                          }
                          onIncrement={() =>
                            updateEntry(workout.id, entry.id, { sets: entry.sets + 1 })
                          }
                        />
                        <StepperControl
                          label="Reps"
                          value={String(entry.reps)}
                          decrementLabel={`Diminuir repetições de ${exercise.name}`}
                          incrementLabel={`Aumentar repetições de ${exercise.name}`}
                          onDecrement={() =>
                            updateEntry(workout.id, entry.id, { reps: entry.reps - 1 })
                          }
                          onIncrement={() =>
                            updateEntry(workout.id, entry.id, { reps: entry.reps + 1 })
                          }
                        />
                        <StepperControl
                          label="Descanso"
                          value={`${entry.restSec}s`}
                          decrementLabel={`Diminuir descanso de ${exercise.name}`}
                          incrementLabel={`Aumentar descanso de ${exercise.name}`}
                          onDecrement={() =>
                            updateEntry(workout.id, entry.id, { restSec: entry.restSec - 15 })
                          }
                          onIncrement={() =>
                            updateEntry(workout.id, entry.id, { restSec: entry.restSec + 15 })
                          }
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        <Button
          variant="secondary"
          className="mt-4 w-full border-dashed border-primary/30 bg-primary/[0.05] text-primary hover:border-primary/50 hover:bg-primary/10"
          onClick={() => setPickerOpen(true)}
        >
          <Plus />
          Adicionar exercício
        </Button>
      </main>

      <ExercisePickerSheet
        open={pickerOpen}
        onOpenChange={setPickerOpen}
        addedIds={entries.map((entry) => entry.exerciseId)}
        onAdd={(exerciseId) => addExerciseToWorkout(workout.id, exerciseId)}
      />

      {optionsEntry && optionsExercise ? (
        <ExerciseOptionsSheet
          open={Boolean(optionsEntryId)}
          onOpenChange={(open) => {
            if (!open) setOptionsEntryId(null);
          }}
          exercise={optionsExercise}
          variant="editor"
          onSwapPlan={(exerciseId) => {
            swapEntryExercise(workout.id, optionsEntry.id, exerciseId);
            setOptionsEntryId(null);
          }}
        />
      ) : null}

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Apagar treino?"
        description={`“${workout.name}” será removido junto com a configuração dos exercícios. O histórico de treinos feitos continua salvo.`}
        confirmLabel="Apagar"
        destructive
        onConfirm={handleDelete}
      />
    </div>
  );
}

import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { TopBar } from '@/components/organisms/TopBar';
import { ExerciseOptionCard } from '@/components/molecules/ExerciseOptionCard';
import { ExerciseImage } from '@/components/atoms/ExerciseImage';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { equipmentLabel, getExercise, muscleLabel } from '@/lib/catalog';
import { getSimilarExercises } from '@/lib/similarity';

export function ExerciseDetailPage() {
  const { exerciseId } = useParams();
  const exercise = exerciseId ? getExercise(exerciseId) : undefined;
  const options = useMemo(
    () => (exercise ? getSimilarExercises(exercise, 3) : []),
    [exercise],
  );

  if (!exercise) {
    return (
      <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col sm:border-x sm:border-border/60">
        <TopBar title="Exercício" backTo="/treinos" />
        <main className="px-5">
          <Card className="border-dashed p-6 text-center">
            <p className="text-sm font-semibold text-foreground">Exercício não encontrado</p>
            <Button className="mt-4" asChild>
              <Link to="/treinos">Voltar aos treinos</Link>
            </Button>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col sm:border-x sm:border-border/60">
      <TopBar title="Exercício" backTo="/treinos" />

      <main className="flex-1 px-5 pb-safe">
        <Card className="p-5">
          <div className="flex flex-col items-center">
            <div className="relative">
              <div className="pointer-events-none absolute inset-0 -z-10 scale-125 rounded-full bg-primary/15 blur-3xl" />
              <div className="h-52 w-52 overflow-hidden rounded-[28px] bg-[#4b4d4c] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)] ring-1 ring-white/10">
                <ExerciseImage
                  exercise={exercise}
                  variant="gif"
                  eager
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <h1 className="mt-5 text-center text-2xl font-extrabold leading-tight tracking-tight text-foreground">
              {exercise.name}
            </h1>
            <div className="mt-3 flex flex-wrap justify-center gap-1.5">
              <Badge>{muscleLabel(exercise.muscle)}</Badge>
              <Badge variant="outline">{equipmentLabel(exercise.equipment)}</Badge>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-border/70 bg-background/50 p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Como fazer
            </p>
            <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-sm leading-relaxed text-muted-foreground marker:font-bold marker:text-primary">
              {exercise.steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>
        </Card>

        <section className="mt-5">
          <h2 className="text-base font-bold tracking-tight text-foreground">
            Opções se a academia estiver cheia
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Mesmo músculo, equipamento diferente. Toque numa opção pra ver a execução — na hora do
            treino você escolhe entre “só hoje” ou “trocar no plano”.
          </p>
          <div className="mt-3 space-y-2.5">
            {options.map((option) => (
              <Link
                key={option.exercise.id}
                to={`/exercicios/${option.exercise.id}`}
                className="block rounded-3xl transition-transform active:scale-[0.99]"
              >
                <ExerciseOptionCard label={option.label} exercise={option.exercise} />
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

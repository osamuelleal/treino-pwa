import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getExercise, muscleLabel } from '@/lib/catalog';
import { formatRelativeDay } from '@/lib/dates';
import type { Session, Workout } from '@/lib/types';
import { totalSets, workoutLetter, workoutMuscles } from '@/lib/workouts';

interface WorkoutCardProps {
  workout: Workout;
  lastSession?: Session;
  todayIso: string;
}

export function WorkoutCard({ workout, lastSession, todayIso }: WorkoutCardProps) {
  const letter = workoutLetter(workout.name);
  const muscles = workoutMuscles(workout, (id) => getExercise(id)?.muscle);
  const visible = muscles.slice(0, 3);
  const hiddenCount = muscles.length - visible.length;

  return (
    <Link to={`/treinos/${workout.id}`} className="group block">
      <Card className="flex items-center gap-4 p-4 transition-colors group-active:bg-secondary">
        <span className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl bg-primary/15 text-primary">
          <span className="text-[8px] font-bold uppercase tracking-[0.16em]">Treino</span>
          <span className="text-xl font-extrabold leading-none">{letter}</span>
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-bold leading-tight text-foreground">
            {workout.name}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {workout.entries.length} {workout.entries.length === 1 ? 'exercício' : 'exercícios'} ·{' '}
            {totalSets(workout.entries)} séries
          </p>
          {visible.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {visible.map((muscle) => (
                <Badge key={muscle} variant="outline" className="px-2 py-0.5 text-[10px]">
                  {muscleLabel(muscle)}
                </Badge>
              ))}
              {hiddenCount > 0 ? (
                <Badge variant="outline" className="px-2 py-0.5 text-[10px]">
                  +{hiddenCount}
                </Badge>
              ) : null}
            </div>
          ) : null}
          <p className="mt-2 text-[11px] text-muted-foreground">
            {lastSession
              ? `Último treino: ${formatRelativeDay(lastSession.date, todayIso)}`
              : 'Ainda não feito'}
          </p>
        </div>
        <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
      </Card>
    </Link>
  );
}

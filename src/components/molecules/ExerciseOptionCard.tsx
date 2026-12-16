import type { ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { OptionBadge } from '@/components/atoms/OptionBadge';
import { ExerciseImage } from '@/components/atoms/ExerciseImage';
import { equipmentLabel, muscleLabel } from '@/lib/catalog';
import type { Exercise } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ExerciseOptionCardProps {
  label: string;
  exercise: Exercise;
  actions?: ReactNode;
  className?: string;
}

export function ExerciseOptionCard({ label, exercise, actions, className }: ExerciseOptionCardProps) {
  return (
    <Card className={cn('p-3', className)}>
      <div className="flex items-center gap-3">
        <OptionBadge label={label} />
        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#4b4d4c]">
          <ExerciseImage exercise={exercise} className="h-full w-full object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-semibold leading-tight text-foreground">{exercise.name}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {muscleLabel(exercise.muscle)} · {equipmentLabel(exercise.equipment)}
          </p>
        </div>
      </div>
      {actions ? <div className="mt-3 flex gap-2">{actions}</div> : null}
    </Card>
  );
}

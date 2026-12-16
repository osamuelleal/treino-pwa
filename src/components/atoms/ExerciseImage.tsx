import type { Exercise } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ExerciseImageProps {
  exercise: Exercise;
  variant?: 'thumb' | 'gif';
  className?: string;
  eager?: boolean;
}

export function ExerciseImage({
  exercise,
  variant = 'thumb',
  className,
  eager = false,
}: ExerciseImageProps) {
  return (
    <img
      src={variant === 'gif' ? exercise.gif : exercise.thumb}
      alt={variant === 'gif' ? `Execução: ${exercise.name}` : exercise.name}
      loading={eager || variant === 'gif' ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      className={cn('select-none', className)}
    />
  );
}

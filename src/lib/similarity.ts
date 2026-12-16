import { exercises } from './catalog';
import type { Exercise } from './types';

export const OPTION_LABELS = ['A', 'B', 'C'] as const;

export interface ExerciseOption {
  label: string;
  exercise: Exercise;
}

/**
 * Ranks alternatives for a "crowded gym" scenario: same primary muscle first,
 * then prefers a different equipment from the base exercise (so the user can
 * work the same muscle without waiting for that machine/bench).
 */
export function getSimilarExercises(base: Exercise, count = 3): ExerciseOption[] {
  const sameMuscle = exercises.filter((ex) => ex.id !== base.id && ex.muscle === base.muscle);
  const pool =
    sameMuscle.length >= count ? sameMuscle : exercises.filter((ex) => ex.id !== base.id);

  const scored = pool.map((ex, index) => {
    let score = 0;
    if (ex.muscle === base.muscle) score += 100;
    score += ex.equipment !== base.equipment ? 40 : 10;
    return { ex, score, index };
  });

  scored.sort((a, b) => b.score - a.score || a.index - b.index);

  return scored.slice(0, count).map((item, i) => ({
    label: OPTION_LABELS[i] ?? String(i + 1),
    exercise: item.ex,
  }));
}

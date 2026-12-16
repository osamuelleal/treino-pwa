import type { MuscleId, Session, Workout, WorkoutEntry } from './types';

export function totalSets(entries: Pick<WorkoutEntry, 'sets'>[]): number {
  return entries.reduce((sum, entry) => sum + entry.sets, 0);
}

export function estimateMinutes(workout: Workout): number {
  return Math.max(10, Math.round(totalSets(workout.entries) * 1.6 + workout.entries.length * 2));
}

export function workoutLetter(name: string): string {
  const tokens = name.trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return '?';
  const last = tokens[tokens.length - 1];
  if (last.length === 1) return last.toUpperCase();
  const first = tokens[0];
  if (first.length <= 2) return first.toUpperCase();
  return first.charAt(0).toUpperCase();
}

export function nextWorkoutLetter(workouts: Workout[]): string {
  const used = new Set(workouts.map((w) => workoutLetter(w.name)));
  for (let i = 0; i < 26; i += 1) {
    const letter = String.fromCharCode(65 + i);
    if (!used.has(letter)) return letter;
  }
  return String(workouts.length + 1);
}

export function workoutMuscles(workout: Workout, muscleOf: (exerciseId: string) => MuscleId | undefined): MuscleId[] {
  const seen = new Set<MuscleId>();
  const result: MuscleId[] = [];
  for (const entry of workout.entries) {
    const muscle = muscleOf(entry.exerciseId);
    if (muscle && !seen.has(muscle)) {
      seen.add(muscle);
      result.push(muscle);
    }
  }
  return result;
}

export function getNextWorkout(workouts: Workout[], sessions: Session[]): Workout | null {
  if (workouts.length === 0) return null;
  const ids = new Set(workouts.map((w) => w.id));
  const completed = sessions
    .filter((s) => s.workoutId && ids.has(s.workoutId))
    .sort((a, b) => b.finishedAt - a.finishedAt);
  if (completed.length === 0) return workouts[0];
  const index = workouts.findIndex((w) => w.id === completed[0].workoutId);
  return workouts[(index + 1) % workouts.length];
}

export function getLastSessionForWorkout(sessions: Session[], workoutId: string): Session | undefined {
  return sessions
    .filter((s) => s.workoutId === workoutId)
    .sort((a, b) => b.finishedAt - a.finishedAt)[0];
}

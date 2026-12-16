export type MuscleId =
  | 'chest'
  | 'triceps'
  | 'shoulders'
  | 'lats'
  | 'upperBack'
  | 'traps'
  | 'biceps'
  | 'quads'
  | 'hamstrings'
  | 'glutes'
  | 'calves'
  | 'abs';

export type EquipmentId =
  | 'barbell'
  | 'dumbbell'
  | 'cable'
  | 'machine'
  | 'smith'
  | 'bodyweight'
  | 'kettlebell'
  | 'abWheel';

export interface Exercise {
  id: string;
  name: string;
  muscle: MuscleId;
  equipment: EquipmentId;
  gif: string;
  thumb: string;
  steps: string[];
}

export interface WorkoutEntry {
  id: string;
  exerciseId: string;
  sets: number;
  reps: number;
  restSec: number;
}

export interface Workout {
  id: string;
  name: string;
  entries: WorkoutEntry[];
  createdAt: number;
}

export interface SessionExercise {
  exerciseId: string;
  originalExerciseId: string;
  name: string;
  completedSets: number;
  totalSets: number;
  swapped: boolean;
}

export interface Session {
  id: string;
  workoutId: string | null;
  workoutName: string;
  date: string;
  startedAt: number;
  finishedAt: number;
  durationSec: number;
  totalSets: number;
  completedSets: number;
  exercises: SessionExercise[];
}

export type HabitSource = 'manual' | 'workout';

export interface ActiveExercise {
  entryId: string;
  exerciseId: string;
  originalExerciseId: string;
  sets: number;
  reps: number;
  restSec: number;
  completedSets: boolean[];
}

export interface ActiveSession {
  workoutId: string;
  workoutName: string;
  startedAt: number;
  currentIndex: number;
  exercises: ActiveExercise[];
}

export interface Profile {
  name: string;
  weeklyGoal: number;
}

export type SwapMode = 'session' | 'plan';

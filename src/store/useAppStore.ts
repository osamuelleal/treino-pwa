import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  ActiveSession,
  HabitSource,
  Profile,
  Session,
  SwapMode,
  Workout,
  WorkoutEntry,
} from '@/lib/types';
import { getExercise } from '@/lib/catalog';
import { toISODate } from '@/lib/dates';
import { clamp } from '@/lib/utils';
import { nextWorkoutLetter } from '@/lib/workouts';

function uid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function makeEntry(exerciseId: string, sets = 3, reps = 12, restSec = 60): WorkoutEntry {
  return { id: uid(), exerciseId, sets, reps, restSec };
}

type SeedTuple = [exerciseId: string, sets: number, reps: number, restSec: number];

const SEED_WORKOUTS: { name: string; entries: SeedTuple[] }[] = [
  {
    name: 'Treino A',
    entries: [
      ['0025', 4, 10, 90],
      ['0314', 3, 12, 60],
      ['0308', 3, 12, 60],
      ['0405', 3, 10, 60],
      ['0334', 3, 15, 45],
      ['0200', 3, 12, 45],
      ['0060', 3, 12, 45],
    ],
  },
  {
    name: 'Treino B',
    entries: [
      ['0197', 4, 10, 90],
      ['0027', 3, 10, 75],
      ['0292', 3, 12, 60],
      ['0861', 3, 12, 60],
      ['0031', 3, 12, 60],
      ['0313', 3, 12, 60],
      ['0868', 3, 15, 45],
    ],
  },
  {
    name: 'Treino C',
    entries: [
      ['0043', 4, 10, 90],
      ['1463', 4, 12, 75],
      ['0585', 3, 15, 45],
      ['0085', 3, 12, 75],
      ['0586', 3, 12, 45],
      ['0605', 4, 15, 45],
      ['3562', 3, 12, 60],
      ['0274', 3, 20, 45],
    ],
  },
];

export function buildSeedWorkouts(): Workout[] {
  const now = Date.now();
  return SEED_WORKOUTS.map((seed, i) => ({
    id: uid(),
    name: seed.name,
    createdAt: now + i,
    entries: seed.entries.map(([exerciseId, sets, reps, restSec]) =>
      makeEntry(exerciseId, sets, reps, restSec),
    ),
  }));
}

interface AppState {
  profile: Profile | null;
  workouts: Workout[];
  habitMarks: Record<string, HabitSource>;
  sessions: Session[];
  active: ActiveSession | null;

  completeOnboarding: (name: string, weeklyGoal: number) => void;
  updateProfile: (patch: Partial<Profile>) => void;

  addWorkout: () => string;
  renameWorkout: (workoutId: string, name: string) => void;
  deleteWorkout: (workoutId: string) => void;
  addExerciseToWorkout: (workoutId: string, exerciseId: string) => void;
  removeEntry: (workoutId: string, entryId: string) => void;
  updateEntry: (
    workoutId: string,
    entryId: string,
    patch: Partial<Pick<WorkoutEntry, 'sets' | 'reps' | 'restSec'>>,
  ) => void;
  moveEntry: (workoutId: string, entryId: string, direction: -1 | 1) => void;
  swapEntryExercise: (workoutId: string, entryId: string, exerciseId: string) => void;

  startWorkout: (workoutId: string) => boolean;
  setActiveIndex: (index: number) => void;
  swapActiveExercise: (index: number, exerciseId: string, mode: SwapMode) => void;
  revertActiveExercise: (index: number) => void;
  toggleActiveSet: (index: number, setIndex: number) => void;
  cancelWorkout: () => void;
  finishWorkout: () => Session | null;

  toggleHabitDay: (iso: string) => void;
  resetAll: () => void;
}

function updateWorkout(
  workouts: Workout[],
  workoutId: string,
  updater: (workout: Workout) => Workout,
): Workout[] {
  return workouts.map((w) => (w.id === workoutId ? updater(w) : w));
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      profile: null,
      workouts: [],
      habitMarks: {},
      sessions: [],
      active: null,

      completeOnboarding: (name, weeklyGoal) => {
        set({
          profile: { name: name.trim(), weeklyGoal: clamp(Math.round(weeklyGoal), 1, 7) },
          workouts: get().workouts.length > 0 ? get().workouts : buildSeedWorkouts(),
        });
      },

      updateProfile: (patch) => {
        const profile = get().profile;
        if (!profile) return;
        const next = { ...profile, ...patch };
        if (typeof next.name === 'string') next.name = next.name.trim() || profile.name;
        if (typeof next.weeklyGoal === 'number') next.weeklyGoal = clamp(Math.round(next.weeklyGoal), 1, 7);
        set({ profile: next });
      },

      addWorkout: () => {
        const workouts = get().workouts;
        const id = uid();
        const workout: Workout = {
          id,
          name: `Treino ${nextWorkoutLetter(workouts)}`,
          entries: [],
          createdAt: Date.now(),
        };
        set({ workouts: [...workouts, workout] });
        return id;
      },

      renameWorkout: (workoutId, name) => {
        set({ workouts: updateWorkout(get().workouts, workoutId, (w) => ({ ...w, name })) });
      },

      deleteWorkout: (workoutId) => {
        set({ workouts: get().workouts.filter((w) => w.id !== workoutId) });
      },

      addExerciseToWorkout: (workoutId, exerciseId) => {
        set({
          workouts: updateWorkout(get().workouts, workoutId, (w) => ({
            ...w,
            entries: [...w.entries, makeEntry(exerciseId)],
          })),
        });
      },

      removeEntry: (workoutId, entryId) => {
        set({
          workouts: updateWorkout(get().workouts, workoutId, (w) => ({
            ...w,
            entries: w.entries.filter((e) => e.id !== entryId),
          })),
        });
      },

      updateEntry: (workoutId, entryId, patch) => {
        set({
          workouts: updateWorkout(get().workouts, workoutId, (w) => ({
            ...w,
            entries: w.entries.map((entry) => {
              if (entry.id !== entryId) return entry;
              const next = { ...entry, ...patch };
              next.sets = clamp(Math.round(next.sets), 1, 10);
              next.reps = clamp(Math.round(next.reps), 1, 100);
              next.restSec = clamp(Math.round(next.restSec / 5) * 5, 0, 600);
              return next;
            }),
          })),
        });
      },

      moveEntry: (workoutId, entryId, direction) => {
        set({
          workouts: updateWorkout(get().workouts, workoutId, (w) => {
            const index = w.entries.findIndex((e) => e.id === entryId);
            const target = index + direction;
            if (index < 0 || target < 0 || target >= w.entries.length) return w;
            const entries = [...w.entries];
            const [item] = entries.splice(index, 1);
            entries.splice(target, 0, item);
            return { ...w, entries };
          }),
        });
      },

      swapEntryExercise: (workoutId, entryId, exerciseId) => {
        set({
          workouts: updateWorkout(get().workouts, workoutId, (w) => ({
            ...w,
            entries: w.entries.map((entry) =>
              entry.id === entryId ? { ...entry, exerciseId } : entry,
            ),
          })),
        });
      },

      startWorkout: (workoutId) => {
        const workout = get().workouts.find((w) => w.id === workoutId);
        if (!workout || workout.entries.length === 0) return false;
        const active: ActiveSession = {
          workoutId: workout.id,
          workoutName: workout.name,
          startedAt: Date.now(),
          currentIndex: 0,
          exercises: workout.entries.map((entry) => ({
            entryId: entry.id,
            exerciseId: entry.exerciseId,
            originalExerciseId: entry.exerciseId,
            sets: entry.sets,
            reps: entry.reps,
            restSec: entry.restSec,
            completedSets: Array.from({ length: entry.sets }, () => false),
          })),
        };
        set({ active });
        return true;
      },

      setActiveIndex: (index) => {
        const active = get().active;
        if (!active) return;
        set({
          active: { ...active, currentIndex: clamp(index, 0, active.exercises.length - 1) },
        });
      },

      swapActiveExercise: (index, exerciseId, mode) => {
        const active = get().active;
        if (!active) return;
        const target = active.exercises[index];
        if (!target || target.exerciseId === exerciseId) return;
        const exercises = active.exercises.map((exercise, i) =>
          i === index
            ? {
                ...exercise,
                exerciseId,
                completedSets: exercise.completedSets.map(() => false),
              }
            : exercise,
        );
        const nextActive = { ...active, exercises };

        if (mode === 'plan') {
          const workouts = updateWorkout(get().workouts, active.workoutId, (w) => ({
            ...w,
            entries: w.entries.map((entry) =>
              entry.id === target.entryId ? { ...entry, exerciseId } : entry,
            ),
          }));
          set({ active: nextActive, workouts });
        } else {
          set({ active: nextActive });
        }
      },

      revertActiveExercise: (index) => {
        const active = get().active;
        if (!active) return;
        const target = active.exercises[index];
        if (!target || target.exerciseId === target.originalExerciseId) return;
        set({
          active: {
            ...active,
            exercises: active.exercises.map((exercise, i) =>
              i === index
                ? {
                    ...exercise,
                    exerciseId: exercise.originalExerciseId,
                    completedSets: exercise.completedSets.map(() => false),
                  }
                : exercise,
            ),
          },
        });
      },

      toggleActiveSet: (index, setIndex) => {
        const active = get().active;
        if (!active) return;
        const target = active.exercises[index];
        if (!target || setIndex < 0 || setIndex >= target.completedSets.length) return;
        set({
          active: {
            ...active,
            exercises: active.exercises.map((exercise, i) =>
              i === index
                ? {
                    ...exercise,
                    completedSets: exercise.completedSets.map((done, j) =>
                      j === setIndex ? !done : done,
                    ),
                  }
                : exercise,
            ),
          },
        });
      },

      cancelWorkout: () => set({ active: null }),

      finishWorkout: () => {
        const active = get().active;
        if (!active) return null;
        const now = Date.now();
        const date = toISODate(new Date(now));
        const totalSetsCount = active.exercises.reduce((sum, ex) => sum + ex.sets, 0);
        const completedCount = active.exercises.reduce(
          (sum, ex) => sum + ex.completedSets.filter(Boolean).length,
          0,
        );
        const session: Session = {
          id: uid(),
          workoutId: active.workoutId,
          workoutName: active.workoutName,
          date,
          startedAt: active.startedAt,
          finishedAt: now,
          durationSec: Math.max(1, Math.round((now - active.startedAt) / 1000)),
          totalSets: totalSetsCount,
          completedSets: completedCount,
          exercises: active.exercises.map((ex) => ({
            exerciseId: ex.exerciseId,
            originalExerciseId: ex.originalExerciseId,
            name: getExercise(ex.exerciseId)?.name ?? 'Exercício',
            completedSets: ex.completedSets.filter(Boolean).length,
            totalSets: ex.sets,
            swapped: ex.exerciseId !== ex.originalExerciseId,
          })),
        };
        const habitMarks = { ...get().habitMarks };
        // A workout day always counts as a gym day; manual marks stay as they are.
        habitMarks[date] = 'workout';
        set({
          active: null,
          sessions: [...get().sessions, session],
          habitMarks,
        });
        return session;
      },

      toggleHabitDay: (iso) => {
        const habitMarks = { ...get().habitMarks };
        if (habitMarks[iso]) {
          delete habitMarks[iso];
        } else {
          habitMarks[iso] = 'manual';
        }
        set({ habitMarks });
      },

      resetAll: () => {
        set({ profile: null, workouts: [], habitMarks: {}, sessions: [], active: null });
      },
    }),
    { name: 'treino-store-v1', version: 1 },
  ),
);

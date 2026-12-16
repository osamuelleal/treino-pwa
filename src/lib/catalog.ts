import raw from '@/data/catalog.json';
import type { EquipmentId, Exercise, MuscleId } from './types';

interface CatalogFile {
  meta: { source: string; mediaAttribution: string; note: string };
  exercises: Exercise[];
}

const catalog = raw as CatalogFile;

export const CATALOG_META = catalog.meta;
export const exercises: Exercise[] = catalog.exercises;

const byId = new Map(exercises.map((ex) => [ex.id, ex]));

export function getExercise(id: string): Exercise | undefined {
  return byId.get(id);
}

export const MUSCLE_LABEL: Record<MuscleId, string> = {
  chest: 'Peito',
  triceps: 'Tríceps',
  shoulders: 'Ombros',
  lats: 'Dorsais',
  upperBack: 'Costas',
  traps: 'Trapézio',
  biceps: 'Bíceps',
  quads: 'Quadríceps',
  hamstrings: 'Posterior de coxa',
  glutes: 'Glúteos',
  calves: 'Panturrilha',
  abs: 'Abdômen',
};

export const EQUIPMENT_LABEL: Record<EquipmentId, string> = {
  barbell: 'Barra',
  dumbbell: 'Halteres',
  cable: 'Polia',
  machine: 'Máquina',
  smith: 'Smith',
  bodyweight: 'Peso do corpo',
  kettlebell: 'Kettlebell',
  abWheel: 'Roda abdominal',
};

export const MUSCLE_FILTERS: { id: MuscleId; label: string }[] = (
  Object.keys(MUSCLE_LABEL) as MuscleId[]
).map((id) => ({ id, label: MUSCLE_LABEL[id] }));

export function muscleLabel(id: MuscleId): string {
  return MUSCLE_LABEL[id] ?? id;
}

export function equipmentLabel(id: EquipmentId): string {
  return EQUIPMENT_LABEL[id] ?? id;
}

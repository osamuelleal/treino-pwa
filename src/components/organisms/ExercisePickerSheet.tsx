import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Info, Plus, Search } from 'lucide-react';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { ExerciseImage } from '@/components/atoms/ExerciseImage';
import {
  MUSCLE_FILTERS,
  equipmentLabel,
  exercises,
  muscleLabel,
} from '@/lib/catalog';
import type { MuscleId } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ExercisePickerSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  addedIds: string[];
  onAdd: (exerciseId: string) => void;
}

function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function ExercisePickerSheet({ open, onOpenChange, addedIds, onAdd }: ExercisePickerSheetProps) {
  const [query, setQuery] = useState('');
  const [muscle, setMuscle] = useState<MuscleId | 'all'>('all');

  useEffect(() => {
    if (!open) {
      setQuery('');
      setMuscle('all');
    }
  }, [open]);

  const added = useMemo(() => new Set(addedIds), [addedIds]);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return exercises.filter((ex) => {
      if (muscle !== 'all' && ex.muscle !== muscle) return false;
      if (!q) return true;
      const haystack = normalize(
        `${ex.name} ${muscleLabel(ex.muscle)} ${equipmentLabel(ex.equipment)}`,
      );
      return haystack.includes(q);
    });
  }, [query, muscle]);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        title="Adicionar exercício"
        description="Busque pelo nome ou filtre pelo grupo muscular."
      >
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar exercício..."
            className="pl-11"
            aria-label="Buscar exercício"
          />
        </div>

        <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1">
          <button
            type="button"
            onClick={() => setMuscle('all')}
            className={cn(
              'h-8 shrink-0 rounded-full border px-3.5 text-xs font-semibold transition-colors',
              muscle === 'all'
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-transparent text-muted-foreground hover:text-foreground',
            )}
          >
            Todos
          </button>
          {MUSCLE_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMuscle(item.id)}
              className={cn(
                'h-8 shrink-0 rounded-full border px-3.5 text-xs font-semibold transition-colors',
                muscle === item.id
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-transparent text-muted-foreground hover:text-foreground',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <p className="mb-2 mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? 'exercício' : 'exercícios'}
        </p>

        <div className="space-y-2">
          {filtered.map((ex) => {
            const isAdded = added.has(ex.id);
            return (
              <div key={ex.id} className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={isAdded}
                  onClick={() => onAdd(ex.id)}
                  className={cn(
                    'flex min-w-0 flex-1 items-center gap-3 rounded-2xl border p-2 text-left transition-colors active:bg-secondary',
                    isAdded
                      ? 'border-primary/25 bg-primary/[0.06]'
                      : 'border-border/70 bg-background/50 hover:border-primary/30',
                  )}
                >
                  <span className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#4b4d4c]">
                    <ExerciseImage exercise={ex} className="h-full w-full object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-foreground">
                      {ex.name}
                    </span>
                    <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">
                      {muscleLabel(ex.muscle)} · {equipmentLabel(ex.equipment)}
                    </span>
                    {isAdded ? (
                      <span className="mt-0.5 block text-[11px] font-semibold text-primary">
                        Já está no treino
                      </span>
                    ) : null}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-full',
                      isAdded
                        ? 'bg-primary/15 text-primary'
                        : 'bg-primary text-primary-foreground',
                    )}
                  >
                    {isAdded ? (
                      <Check className="size-4" strokeWidth={3} />
                    ) : (
                      <Plus className="size-4" strokeWidth={3} />
                    )}
                  </span>
                </button>
                <Link
                  to={`/exercicios/${ex.id}`}
                  aria-label={`Ver detalhes de ${ex.name}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Info className="size-4" />
                </Link>
              </div>
            );
          })}
          {filtered.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
              Nenhum exercício encontrado. Tente outro nome ou grupo muscular.
            </p>
          ) : null}
        </div>
      </SheetContent>
    </Sheet>
  );
}

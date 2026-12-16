import { Link } from 'react-router-dom';
import { Check, Clock, Dumbbell, Flame, Layers } from 'lucide-react';
import { StatCard } from '@/components/molecules/StatCard';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatDuration } from '@/lib/dates';
import type { Session } from '@/lib/types';
import { useAppStore } from '@/store/useAppStore';

export function WorkoutSummaryView({ session }: { session: Session }) {
  const name = useAppStore((s) => s.profile?.name ?? '');
  const firstName = name.trim().split(/\s+/)[0] ?? '';
  const completedExercises = session.exercises.filter((ex) => ex.completedSets > 0).length;

  return (
    <div className="pt-safe pb-safe mx-auto flex min-h-dvh w-full max-w-[480px] flex-col px-5 sm:border-x sm:border-border/60">
      <div className="rise-in flex flex-1 flex-col items-center justify-center py-6 text-center">
        <span className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_20px_60px_-15px_rgba(200,245,60,0.7)]">
          <Check className="size-12" strokeWidth={3} />
        </span>
        <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
          Treino concluído
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground">
          {session.workoutName}
        </h1>
        <p className="mt-2 max-w-[30ch] text-sm leading-relaxed text-muted-foreground">
          {firstName ? `Mandou bem, ${firstName}. ` : 'Mandou bem. '}
          Seu dia já está marcado na sequência.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <StatCard icon={<Clock />} label="Tempo" value={formatDuration(session.durationSec)} accent />
        <StatCard
          icon={<Layers />}
          label="Séries"
          value={`${session.completedSets}/${session.totalSets}`}
        />
        <StatCard icon={<Dumbbell />} label="Exercícios" value={completedExercises} />
      </div>

      <Card className="mt-3 p-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          Resumo do treino
        </p>
        <ul className="mt-2 divide-y divide-border/60">
          {session.exercises.map((ex, i) => (
            <li
              key={`${ex.exerciseId}-${i}`}
              className="flex items-start justify-between gap-3 py-2.5 first:pt-1 last:pb-0"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium leading-snug text-foreground">{ex.name}</p>
                {ex.swapped ? (
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-primary">
                    Opção usada hoje
                  </p>
                ) : null}
              </div>
              <span className="numeric shrink-0 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-bold text-muted-foreground">
                {ex.completedSets}/{ex.totalSets}
              </span>
            </li>
          ))}
        </ul>
      </Card>

      <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <Flame className="size-3.5 text-flame" />
        Dia marcado na sua sequência
      </div>

      <div className="mt-5 flex gap-2">
        <Button variant="secondary" className="flex-1" asChild>
          <Link to="/">Voltar ao início</Link>
        </Button>
        <Button className="flex-1" asChild>
          <Link to="/progresso">Ver progresso</Link>
        </Button>
      </div>
    </div>
  );
}

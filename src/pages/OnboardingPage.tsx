import { useState, type FormEvent } from 'react';
import { ArrowRight, Dumbbell, Flame, Repeat2 } from 'lucide-react';
import { BrandMark } from '@/components/atoms/BrandMark';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/useAppStore';

const GOAL_OPTIONS = [2, 3, 4, 5, 6];

export function OnboardingPage() {
  const completeOnboarding = useAppStore((s) => s.completeOnboarding);
  const [name, setName] = useState('');
  const [goal, setGoal] = useState(4);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;
    completeOnboarding(name, goal);
  };

  return (
    <div className="pt-safe pb-safe mx-auto flex min-h-dvh w-full max-w-[480px] flex-col px-6 sm:border-x sm:border-border/60">
      <div className="flex flex-1 flex-col justify-center py-8">
        <div className="flex items-center gap-3">
          <BrandMark className="h-11 w-11" />
          <span className="text-sm font-extrabold uppercase tracking-[0.26em] text-foreground">
            Treino
          </span>
        </div>

        <h1 className="mt-8 text-[2.5rem] font-extrabold leading-[1.05] tracking-tight text-foreground">
          Seu treino,
          <br />
          <span className="text-primary">sua sequência.</span>
        </h1>
        <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-muted-foreground">
          Monte os treinos A, B e C, marque os dias na academia e troque o exercício na hora se a
          academia estiver cheia.
        </p>

        <div className="mt-7 flex flex-wrap gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5">
            <Dumbbell className="size-3.5 text-primary" /> Treinos A, B e C
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5">
            <Flame className="size-3.5 text-flame" /> Sequência de dias
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5">
            <Repeat2 className="size-3.5 text-primary" /> Opções A/B/C
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-4">
        <Card className="p-5">
          <label
            htmlFor="onboarding-name"
            className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground"
          >
            Como podemos te chamar?
          </label>
          <Input
            id="onboarding-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Seu nome"
            autoComplete="given-name"
            className="mt-2"
            autoFocus
          />

          <div className="mt-5 flex items-center justify-between">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Meta de treinos por semana
            </p>
            <span className="text-xs font-semibold text-primary">
              {goal} {goal === 1 ? 'dia' : 'dias'}
            </span>
          </div>
          <div className="mt-2 grid grid-cols-5 gap-2">
            {GOAL_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setGoal(option)}
                aria-pressed={goal === option}
                aria-label={`${option} dias por semana`}
                className={cn(
                  'flex h-12 items-center justify-center rounded-2xl border text-base font-extrabold transition-all active:scale-95',
                  goal === option
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background/40 text-foreground hover:border-primary/40',
                )}
              >
                {option}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Já deixamos os treinos A, B e C de exemplo prontos pra você editar — e tudo fica salvo
            só neste aparelho.
          </p>
        </Card>

        <Button type="submit" size="lg" className="mt-4 w-full" disabled={!name.trim()}>
          Começar agora
          <ArrowRight />
        </Button>
      </form>
    </div>
  );
}

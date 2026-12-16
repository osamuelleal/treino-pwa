import { SkipForward, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { formatClock } from '@/lib/dates';

interface RestTimerBarProps {
  remaining: number;
  total: number;
  onSkip: () => void;
}

export function RestTimerBar({ remaining, total, onSkip }: RestTimerBarProps) {
  const percent = total > 0 ? ((total - remaining) / total) * 100 : 0;
  return (
    <div className="rounded-3xl border border-primary/25 bg-primary/[0.07] p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-primary">
            <Timer className="size-[18px]" />
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Descanso
            </p>
            <p className="numeric text-xl font-extrabold leading-tight text-primary">
              {formatClock(remaining)}
            </p>
          </div>
        </div>
        <Button variant="secondary" size="sm" onClick={onSkip}>
          <SkipForward />
          Pular
        </Button>
      </div>
      <Progress value={percent} className="mt-3 h-1.5" />
    </div>
  );
}

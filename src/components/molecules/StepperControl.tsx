import { Minus, Plus } from 'lucide-react';

interface StepperControlProps {
  label: string;
  value: string;
  onDecrement: () => void;
  onIncrement: () => void;
  decrementLabel: string;
  incrementLabel: string;
}

export function StepperControl({
  label,
  value,
  onDecrement,
  onIncrement,
  decrementLabel,
  incrementLabel,
}: StepperControlProps) {
  return (
    <div className="rounded-2xl border border-border/80 bg-background/50 px-1.5 py-1.5">
      <p className="text-center text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </p>
      <div className="mt-1 flex items-center justify-between gap-0.5">
        <button
          type="button"
          onClick={onDecrement}
          aria-label={decrementLabel}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-secondary text-foreground transition-colors active:bg-elevated"
        >
          <Minus className="size-3.5" />
        </button>
        <span className="numeric text-sm font-bold text-foreground">{value}</span>
        <button
          type="button"
          onClick={onIncrement}
          aria-label={incrementLabel}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-secondary text-foreground transition-colors active:bg-elevated"
        >
          <Plus className="size-3.5" />
        </button>
      </div>
    </div>
  );
}

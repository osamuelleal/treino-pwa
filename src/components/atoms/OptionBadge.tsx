import { cn } from '@/lib/utils';

export function OptionBadge({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cn(
        'flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-[13px] font-extrabold leading-none text-primary-foreground',
        className,
      )}
      aria-label={`Opção ${label}`}
    >
      {label}
    </span>
  );
}

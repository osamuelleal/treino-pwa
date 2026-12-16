import { Dumbbell } from 'lucide-react';
import { cn } from '@/lib/utils';

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex aspect-square items-center justify-center rounded-[28%] bg-primary text-primary-foreground shadow-[0_8px_24px_-10px_rgba(200,245,60,0.8)]',
        className,
      )}
    >
      <Dumbbell className="h-[58%] w-[58%]" strokeWidth={2.6} />
    </span>
  );
}

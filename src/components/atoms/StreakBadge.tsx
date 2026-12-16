import { Flame } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function StreakBadge({ current, className }: { current: number; className?: string }) {
  return (
    <Badge variant="flame" className={cn('gap-1.5 px-3 py-1.5 text-xs', className)}>
      <Flame className="size-3.5" strokeWidth={2.4} />
      <span className="numeric font-bold">{current}</span>
      <span className="font-medium">{current === 1 ? 'dia' : 'dias'}</span>
    </Badge>
  );
}

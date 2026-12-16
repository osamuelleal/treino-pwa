import type { ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: ReactNode;
  accent?: boolean;
}

export function StatCard({ icon, label, value, accent = false }: StatCardProps) {
  return (
    <Card className="p-3">
      <div className="flex items-center gap-1 text-muted-foreground [&_svg]:size-3.5">
        {icon}
        <span className="whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.08em]">
          {label}
        </span>
      </div>
      <p
        className={cn(
          'numeric mt-2 text-2xl font-extrabold leading-none',
          accent ? 'text-primary' : 'text-foreground',
        )}
      >
        {value}
      </p>
    </Card>
  );
}

import { NavLink } from 'react-router-dom';
import { Dumbbell, Home, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

const items = [
  { to: '/', label: 'Hoje', icon: Home, end: true },
  { to: '/treinos', label: 'Treinos', icon: Dumbbell, end: false },
  { to: '/progresso', label: 'Progresso', icon: TrendingUp, end: false },
];

export function BottomNav() {
  return (
    <nav
      aria-label="Navegação principal"
      className="fixed bottom-0 left-1/2 z-40 w-full max-w-[480px] -translate-x-1/2 border-t border-border/70 bg-background/85 backdrop-blur-xl sm:border-x"
    >
      <div className="grid grid-cols-3 px-4 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-1 rounded-xl py-1 text-[11px] font-semibold transition-colors',
                isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
              )
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={cn(
                    'flex h-8 w-14 items-center justify-center rounded-full transition-colors',
                    isActive && 'bg-primary/15',
                  )}
                >
                  <Icon className="size-[21px]" strokeWidth={isActive ? 2.5 : 2} />
                </span>
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

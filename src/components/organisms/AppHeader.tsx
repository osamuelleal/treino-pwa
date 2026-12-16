import { Link } from 'react-router-dom';
import { BrandMark } from '@/components/atoms/BrandMark';
import { initialsOf } from '@/lib/utils';
import { useAppStore } from '@/store/useAppStore';

export function AppHeader() {
  const name = useAppStore((s) => s.profile?.name ?? '');

  return (
    <header className="pt-safe flex items-center justify-between px-5 pb-2">
      <Link to="/" className="flex items-center gap-2.5">
        <BrandMark className="h-8 w-8" />
        <span className="text-[13px] font-extrabold uppercase tracking-[0.24em] text-foreground">
          Treino
        </span>
      </Link>
      <Link
        to="/perfil"
        aria-label="Abrir perfil"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-xs font-bold uppercase tracking-wide text-primary transition-colors active:bg-secondary"
      >
        {initialsOf(name)}
      </Link>
    </header>
  );
}

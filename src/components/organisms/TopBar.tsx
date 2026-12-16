import type { ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TopBarProps {
  title?: string;
  backTo?: string;
  onBack?: () => void;
  action?: ReactNode;
}

export function TopBar({ title, backTo = '/', onBack, action }: TopBarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    if (location.key !== 'default' && window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(backTo);
    }
  };

  return (
    <header className="pt-safe flex items-center justify-between gap-3 px-5 pb-4">
      <Button variant="secondary" size="icon" aria-label="Voltar" onClick={handleBack}>
        <ArrowLeft />
      </Button>
      <h1 className="truncate text-base font-bold tracking-tight text-foreground">{title}</h1>
      <div className="flex min-w-11 items-center justify-end">{action}</div>
    </header>
  );
}

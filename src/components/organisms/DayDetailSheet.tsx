import { CalendarCheck, Check, Clock, X } from 'lucide-react';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatDuration, toISODate } from '@/lib/dates';
import type { Session } from '@/lib/types';

interface DayDetailSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  iso: string;
  dateLabel: string;
  marked: boolean;
  sessions: Session[];
  onToggleMark: () => void;
}

export function DayDetailSheet({
  open,
  onOpenChange,
  iso,
  dateLabel,
  marked,
  sessions,
  onToggleMark,
}: DayDetailSheetProps) {
  const isToday = iso === toISODate(new Date());

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent title={dateLabel} description="Detalhes do dia na sua rotina de treinos.">
        <div
          className={
            marked
              ? 'flex items-center gap-3 rounded-2xl border border-primary/25 bg-primary/[0.07] p-3.5'
              : 'flex items-center gap-3 rounded-2xl border border-border/70 bg-background/50 p-3.5'
          }
        >
          <span
            className={
              marked
                ? 'flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground'
                : 'flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground'
            }
          >
            <CalendarCheck className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground">
              {marked ? 'Dia marcado na sequência' : 'Sem marcação nesse dia'}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {marked
                ? 'Conta como um dia de academia.'
                : 'Você pode marcar manualmente se foi treinar.'}
            </p>
          </div>
          {marked ? <Badge>Conta</Badge> : null}
        </div>

        {sessions.length > 0 ? (
          <>
            <p className="mb-2 mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              {sessions.length === 1 ? 'Treino registrado' : 'Treinos registrados'}
            </p>
            <div className="space-y-2">
              {sessions.map((session) => (
                <div
                  key={session.id}
                  className="flex items-center gap-3 rounded-2xl border border-border/70 bg-background/50 p-3"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Check className="size-5" strokeWidth={2.8} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {session.workoutName}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Clock className="size-3" />
                      {formatDuration(session.durationSec)} · {session.completedSets} de{' '}
                      {session.totalSets} séries
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="mt-4 rounded-2xl border border-dashed border-border px-4 py-5 text-center text-sm text-muted-foreground">
            Nenhum treino registrado nesse dia.
          </p>
        )}

        <Button
          className="mt-5 w-full"
          variant={marked ? 'secondary' : 'default'}
          onClick={() => {
            onToggleMark();
            onOpenChange(false);
          }}
        >
          {marked ? (
            <>
              <X />
              Desmarcar dia
            </>
          ) : (
            <>
              <Check />
              {isToday ? 'Fui à academia hoje' : 'Marcar como dia de treino'}
            </>
          )}
        </Button>
      </SheetContent>
    </Sheet>
  );
}

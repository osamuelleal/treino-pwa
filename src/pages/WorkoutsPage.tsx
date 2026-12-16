import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { AppHeader } from '@/components/organisms/AppHeader';
import { WorkoutCard } from '@/components/molecules/WorkoutCard';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { toISODate } from '@/lib/dates';
import { getLastSessionForWorkout } from '@/lib/workouts';
import { useAppStore } from '@/store/useAppStore';

export function WorkoutsPage() {
  const workouts = useAppStore((s) => s.workouts);
  const sessions = useAppStore((s) => s.sessions);
  const addWorkout = useAppStore((s) => s.addWorkout);
  const navigate = useNavigate();
  const todayIso = toISODate(new Date());

  const handleAdd = () => {
    const id = addWorkout();
    navigate(`/treinos/${id}`);
  };

  return (
    <>
      <AppHeader />
      <main className="px-5 pb-28">
        <section className="pt-4">
          <h1 className="text-[1.75rem] font-extrabold leading-tight tracking-tight text-foreground">
            Seus treinos
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Monte a sequência A, B, C do seu jeito.
          </p>
        </section>

        {workouts.length === 0 ? (
          <Card className="mt-5 border-dashed p-6 text-center">
            <p className="text-sm font-semibold text-foreground">Nenhum treino ainda</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Crie o primeiro treino e adicione exercícios do catálogo pra montar sua rotina.
            </p>
            <Button className="mt-4" onClick={handleAdd}>
              <Plus />
              Criar treino
            </Button>
          </Card>
        ) : (
          <div className="mt-5 space-y-3">
            {workouts.map((workout) => (
              <WorkoutCard
                key={workout.id}
                workout={workout}
                lastSession={getLastSessionForWorkout(sessions, workout.id)}
                todayIso={todayIso}
              />
            ))}
          </div>
        )}

        {workouts.length > 0 ? (
          <Button
            variant="secondary"
            className="mt-4 w-full border-dashed bg-transparent"
            onClick={handleAdd}
          >
            <Plus />
            Novo treino
          </Button>
        ) : null}

        <p className="mt-4 px-2 text-center text-xs leading-relaxed text-muted-foreground">
          A sequência segue a ordem da lista: depois do A vai o B, depois o C, e assim por diante.
          Toque num treino pra editar exercícios, séries e opções A/B/C.
        </p>
      </main>
    </>
  );
}

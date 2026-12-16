import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Minus, Plus, Smartphone, Trash2 } from 'lucide-react';
import { TopBar } from '@/components/organisms/TopBar';
import { ConfirmDialog } from '@/components/molecules/ConfirmDialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { CATALOG_META } from '@/lib/catalog';
import { initialsOf } from '@/lib/utils';
import { useAppStore } from '@/store/useAppStore';

export function ProfilePage() {
  const profile = useAppStore((s) => s.profile);
  const updateProfile = useAppStore((s) => s.updateProfile);
  const resetAll = useAppStore((s) => s.resetAll);
  const navigate = useNavigate();

  const [name, setName] = useState(profile?.name ?? '');
  const [confirmReset, setConfirmReset] = useState(false);

  if (!profile) return <Navigate to="/" replace />;

  const commitName = () => {
    if (name.trim()) {
      updateProfile({ name });
    } else {
      setName(profile.name);
    }
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col sm:border-x sm:border-border/60">
      <TopBar title="Perfil" backTo="/" />

      <main className="flex-1 px-5 pb-28">
        <div className="flex flex-col items-center pt-1 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full border border-primary/30 bg-primary/15 text-2xl font-extrabold text-primary">
            {initialsOf(profile.name)}
          </span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground">
            {profile.name}
          </h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Meta de {profile.weeklyGoal} {profile.weeklyGoal === 1 ? 'treino' : 'treinos'} por semana
          </p>
        </div>

        <Card className="mt-6 p-4">
          <label
            htmlFor="profile-name"
            className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground"
          >
            Seu nome
          </label>
          <Input
            id="profile-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            onBlur={commitName}
            onKeyDown={(event) => {
              if (event.key === 'Enter') (event.target as HTMLInputElement).blur();
            }}
            maxLength={40}
            className="mt-2"
          />

          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-border/70 bg-background/40 p-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground">Meta de treinos por semana</p>
              <p className="mt-0.5 text-xs text-muted-foreground">Quantos dias você quer treinar</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Button
                variant="secondary"
                size="iconSm"
                aria-label="Diminuir meta"
                onClick={() => updateProfile({ weeklyGoal: profile.weeklyGoal - 1 })}
              >
                <Minus />
              </Button>
              <span className="numeric w-6 text-center text-lg font-extrabold text-primary">
                {profile.weeklyGoal}
              </span>
              <Button
                variant="secondary"
                size="iconSm"
                aria-label="Aumentar meta"
                onClick={() => updateProfile({ weeklyGoal: profile.weeklyGoal + 1 })}
              >
                <Plus />
              </Button>
            </div>
          </div>
        </Card>

        <Card className="mt-3 p-4">
          <div className="flex items-center gap-2 text-sm font-bold text-foreground">
            <Smartphone className="size-4 text-primary" />
            Instalar no iPhone
          </div>
          <ol className="mt-3 list-decimal space-y-2 pl-4 text-[13px] leading-relaxed text-muted-foreground marker:font-bold marker:text-primary">
            <li>
              Abra este app no <span className="font-semibold text-foreground">Safari</span> do
              iPhone.
            </li>
            <li>
              Toque em <span className="font-semibold text-foreground">Compartilhar</span> (ícone de
              quadrado com seta).
            </li>
            <li>
              Escolha{' '}
              <span className="font-semibold text-foreground">Adicionar à Tela de Início</span>.
            </li>
          </ol>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Ele abre em tela cheia, funciona offline e não expira.
          </p>
        </Card>

        <Card className="mt-3 p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
            Sobre
          </p>
          <p className="mt-2 text-sm font-semibold text-foreground">Treino · versão 0.1.0</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Protótipo de app de treinos feito como PWA. Seus dados ficam salvos só neste aparelho,
            sem login nem servidor.
          </p>
          <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
            Mídia dos exercícios (protótipo): {CATALOG_META.mediaAttribution}. Não licenciada para
            publicação — troque por uma biblioteca licenciada antes de publicar.
          </p>
        </Card>

        <Button
          variant="destructive"
          className="mt-4 w-full"
          onClick={() => setConfirmReset(true)}
        >
          <Trash2 />
          Apagar todos os dados
        </Button>
        <p className="mt-2 text-center text-[11px] leading-relaxed text-muted-foreground">
          Apaga perfil, treinos, histórico e marcações deste aparelho.
        </p>
      </main>

      <ConfirmDialog
        open={confirmReset}
        onOpenChange={setConfirmReset}
        title="Apagar todos os dados?"
        description="Seu perfil, treinos, histórico e dias marcados serão apagados deste aparelho. Não dá pra desfazer."
        confirmLabel="Apagar tudo"
        destructive
        onConfirm={() => {
          resetAll();
          navigate('/', { replace: true });
        }}
      />
    </div>
  );
}

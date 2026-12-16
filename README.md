# Treino — PWA de treinos (protótipo v0.1.0)

App de treinos mobile-first (PWA instalável no iPhone) feito com React + Vite + TypeScript + Tailwind CSS e componentes no estilo shadcn/ui (Radix).

## O que tem na 1.0

- **Hoje**: próximo treino do ciclo A → B → C, timer, sequência e botão "Fui hoje" (marca/desmarca o dia manualmente).
- **Treinos**: lista de treinos, editor com nome, reordenação, séries/repetições/descanso, catálogo de exercícios com busca e filtro por grupo muscular, e **Opções A/B/C** (troca por exercício similar mantendo séries e repetições).
- **Treino em andamento**: um exercício por vez com GIF animado, "Como fazer", check de séries, descanso automático com timer (tom + vibração), e **Opções A/B/C** para trocar só naquele treino ("Só hoje") ou de vez no plano ("Trocar no plano"), com opção de voltar ao original.
- **Progresso (habit tracker)**: calendário com dias marcados, sequência atual e recorde, meta semanal, marcação manual por dia, resumo dos últimos treinos.
- **Perfil**: nome, meta semanal, instruções de instalação no iPhone, créditos e apagar dados.
- Tudo salvo localmente no aparelho (localStorage), sem login/servidor. PWA com manifest, ícones, service worker e cache offline.

## Rodar no PC

Requisitos: Node.js 20+.

```bash
npm install
npm run dev          # abre em http://localhost:5173 (também expõe na rede local)
```

Para testar a versão de produção (PWA completo, com service worker):

```bash
npm run build
npm run preview      # http://localhost:4173
```

No Chrome/Edge no PC, `localhost` conta como contexto seguro, então dá para ver o app instalável ("Instalar app" na barra de endereço).

## Testar no iPhone

- **Só navegador na rede local**: com o Mac e o iPhone no mesmo Wi‑Fi, rode `npm run dev -- --host` e abra `http://<IP-do-Mac>:5173` no Safari.
- **Instalar de verdade (tela cheia + offline)**: publique a pasta `dist` em um host HTTPS (Vercel, Netlify, Cloudflare Pages, GitHub Pages) ou use um túnel HTTPS. No iPhone, abra no Safari → Compartilhar → Adicionar à Tela de Início. Em `http://` na rede local o service worker não ativa, então o modo offline não funciona.

## Estrutura (Atomic Design)

```
src/
  components/
    atoms/       # BrandMark, OptionBadge, StreakBadge, ExerciseImage
    molecules/   # ExerciseOptionCard, WorkoutCard, StatCard, StepperControl, ConfirmDialog, RestTimerBar
    organisms/   # TopBar, AppHeader, BottomNav, WeekStrip, HabitCalendar, sheets, ActiveExerciseCard, WorkoutSummaryView
    templates/   # TabLayout
    ui/          # botões, cards, dialog, sheet, progress, input (estilo shadcn)
  data/catalog.json
  lib/           # catálogo, similaridade, datas, hábitos, treinos, som, utils
  pages/         # Onboarding, Hoje, Treinos, Editor, Treino ativo, Progresso, Perfil, Exercício
  store/         # zustand + persist
public/exercises/  # GIFs 180x180 e thumbnails do catálogo
scripts/           # build_catalog.py, generate-icons.mjs
```

## Catálogo e mídia (importante)

- Catálogo curado com 76 exercícios comuns (peito, tríceps, ombros, dorsais, costas, trapézio, bíceps, quadríceps, posterior de coxa, glúteos, panturrilha e abdômen), nomes/instruções em português.
- Os GIFs e thumbnails vêm do dataset aberto [hasaneyldrm/exercises-dataset](https://github.com/hasaneyldrm/exercises-dataset) (dados sob MIT). A **mídia** é © Gym visual — https://gymvisual.com/, incluída lá em 180×180 com permissão para uso com atribuição. **Para publicar o app**, obtenha sua própria licença na Gym visual (ou troque por outra biblioteca licenciada) e mantenha a atribuição. A camada de catálogo está isolada em `src/lib/catalog.ts` + `src/data/catalog.json` para facilitar a troca.
- `scripts/build_catalog.py` reconstrói o catálogo e baixa a mídia a partir do `exercises.json` do dataset (baixe-o para `scripts/.cache/exercises.json` ou aponte `EXERCISES_DATASET` para o arquivo).

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | servidor de desenvolvimento com HMR |
| `npm run build` | typecheck + build de produção em `dist/` |
| `npm run preview` | serve o build de produção |
| `npm run typecheck` | apenas TypeScript |
| `npm run icons` | regenera os ícones do PWA a partir do SVG |

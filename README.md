<div align="center">

# 🏋️ Treino

**Seu treino, sua sequência.**

PWA de treinos mobile-first para montar os treinos A, B e C, marcar os dias na academia,
manter a sequência e trocar o exercício na hora quando a academia estiver cheia.

[![Demo online](https://img.shields.io/badge/demo-online-C8F53C?style=for-the-badge&logo=cloudflare&logoColor=0B0D0C)](https://treino-pwa.samuelleal1997.workers.dev)
[![Versão](https://img.shields.io/badge/vers%C3%A3o-0.1.0%20%C2%B7%20prot%C3%B3tipo-1A201C?style=for-the-badge)](#-sobre)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=0B0D0C)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-instal%C3%A1vel%20%C2%B7%20offline-5A6B1F)

<a href="https://treino-pwa.samuelleal1997.workers.dev">
  <img src="docs/screenshots/today.jpg" alt="Tela Hoje do app Treino" width="280" />
</a>

</div>

---

## ✨ Sobre

O **Treino** nasceu como um app de academia no estilo FitnessOnline, mas em vez de um app nativo
que expira a cada 7 dias com Apple ID grátis, virou um **PWA instalável no iPhone**: abre em tela
cheia, funciona offline depois da primeira visita, recebe atualizações sozinho e não precisa de
App Store. Todos os dados ficam salvos no próprio aparelho — sem login, sem servidor, sem
rastreamento.

> [!NOTE]
> Este repositório está na versão **0.1.0 (protótipo)**. A mídia dos exercícios é uma prévia
> gratuita para prototipação — veja [Catálogo e mídia](#-catálogo-e-mídia) antes de publicar
> comercialmente.

## 📱 Telas

| Onboarding | Hoje | Treino em andamento |
| --- | --- | --- |
| ![Onboarding](docs/screenshots/onboarding.jpg) | ![Hoje](docs/screenshots/today.jpg) | ![Treino em andamento](docs/screenshots/active-workout.jpg) |
| **Opções A/B/C** | **Editor de treino** | **Progresso** |
| ![Opções A/B/C](docs/screenshots/options-sheet.jpg) | ![Editor de treino](docs/screenshots/workout-editor.jpg) | ![Progresso](docs/screenshots/progress.jpg) |

## 🚀 Funcionalidades

### Hoje
- Próximo treino do ciclo **A → B → C** com base no último treino concluído.
- Timer estimado, quantidade de exercícios e séries, atalho para ver o treino.
- Tira da semana com os dias marcados, sequência atual (streak) e progresso da meta semanal.
- Botão **Fui hoje** para marcar/desmarcar o dia manualmente.
- Retomada de treino em andamento: se você fechar no meio, aparece o aviso para continuar.

### Treinos
- Lista de treinos com letra, grupos musculares, total de séries e quando foi feito pela última vez.
- Criar, renomear e apagar treinos (já vêm **Treino A, Treino B e Treino C** de exemplo).
- Editor com reordenação de exercícios, ajuste de **séries**, **repetições** e **descanso**.
- Catálogo com **76 exercícios** comuns, busca por nome e filtro por grupo muscular.
- **Opções A/B/C no editor**: substitui o exercício por um similar mantendo séries e repetições.

### Treino em andamento
- Um exercício por vez com **GIF animado** da execução, grupos musculares e equipamento.
- Passo a passo **Como fazer** em português.
- Marcação de séries com um toque, barra de progresso geral e navegação entre exercícios.
- **Timer de descanso automático** ao concluir uma série, com barra de progresso, botão
  **Pular** e aviso sonoro + vibração no final.
- **Opções A/B/C** para quando a academia estiver cheia:
  - **Só hoje** — troca o exercício apenas neste treino (as séries zeram para o novo exercício).
  - **Trocar no plano** — substitui o exercício de vez no treino salvo.
  - **Voltar ao original** — desfaz a troca temporária.
- Tela de resumo ao finalizar, com tempo, séries concluídas e lista de exercícios (marcando quais
  usaram uma opção alternativa).

### Progresso (habit tracker)
- Calendário mensal navegável com dias treinados em destaque.
- Estatísticas de **sequência atual**, **recorde** e **dias marcados no mês**.
- Progresso da **meta semanal** configurável.
- Toque em qualquer dia para ver os treinos registrados ou marcar/desmarcar manualmente.
- Lista dos últimos treinos concluídos com data, séries e duração.
- Concluir um treino marca o dia automaticamente.

### Perfil e PWA
- Nome e meta de treinos por semana editáveis.
- Instruções de instalação no iPhone e créditos da mídia.
- **Apagar todos os dados** com confirmação (perfil, treinos, histórico e marcações).
- Manifest completo, ícones 192/512/maskable, `apple-touch-icon`, service worker com
  `Workbox` e cache offline do app + thumbnails; GIFs sob demanda em `CacheFirst`.
- Interface em tema escuro com acento verde-limão, feita para o celular (e centralizada em
  coluna de 480 px no desktop para facilitar os testes no PC).

## 🧠 Como as Opções A/B/C são escolhidas

A similaridade é calculada localmente em [`src/lib/similarity.ts`](src/lib/similarity.ts):

1. O pool considera exercícios do **mesmo grupo muscular principal**.
2. A pontuação prioriza **equipamento diferente** do exercício atual (útil quando a máquina,
   banco ou barra está ocupada): mesmo músculo + outro equipamento = 140 pts.
3. O resultado é ordenado e os 3 melhores viram **Opção A**, **Opção B** e **Opção C**.

Exemplo: **Supino reto com barra** → A: Supino reto com halteres · B: Supino inclinado com
halteres · C: Supino na máquina.

## 🛠️ Stack

| Camada | Tecnologia |
| --- | --- |
| Base | React 19 + TypeScript + Vite 8 |
| Estilo | Tailwind CSS 4 + componentes no estilo shadcn/ui (Radix Dialog) |
| Rotas | React Router 7 |
| Estado | Zustand com `persist` em `localStorage` |
| Ícones | Lucide React |
| Fonte | Space Grotesk Variable (empacotada, funciona offline) |
| PWA | `vite-plugin-pwa` (Workbox) |
| Deploy | Cloudflare Workers (assets estáticos) |

## 🧱 Estrutura do projeto (Atomic Design)

```text
src/
├── components/
│   ├── atoms/        # BrandMark, OptionBadge, StreakBadge, ExerciseImage
│   ├── molecules/    # ExerciseOptionCard, WorkoutCard, StatCard, StepperControl, RestTimerBar, ConfirmDialog
│   ├── organisms/    # AppHeader, TopBar, BottomNav, WeekStrip, HabitCalendar, sheets, ActiveExerciseCard, WorkoutSummaryView
│   ├── templates/    # TabLayout
│   └── ui/           # button, card, badge, input, progress, dialog, sheet
├── data/
│   └── catalog.json  # 76 exercícios: nome PT, músculo, equipamento, passos, mídia
├── lib/
│   ├── catalog.ts    # acesso ao catálogo e rótulos PT
│   ├── similarity.ts # ranqueamento das Opções A/B/C
│   ├── dates.ts      # datas, calendário e formatação PT-BR
│   ├── habits.ts     # sequência, semana e contagem de dias marcados
│   ├── workouts.ts   # próxima rotação, letras, estimativas
│   ├── sound.ts      # aviso sonoro/vibração do descanso
│   └── utils.ts
├── pages/
│   ├── OnboardingPage.tsx
│   ├── TodayPage.tsx
│   ├── WorkoutsPage.tsx
│   ├── WorkoutEditorPage.tsx
│   ├── ActiveWorkoutPage.tsx
│   ├── ProgressPage.tsx
│   ├── ProfilePage.tsx
│   └── ExerciseDetailPage.tsx
├── store/
│   └── useAppStore.ts  # perfil, treinos, sessões, marcações, treino ativo
├── App.tsx
├── main.tsx
└── index.css
public/
├── exercises/        # 76 GIFs animados (180×180) + thumbnails
├── pwa-192x192.png · pwa-512x512.png · apple-touch-icon.png · favicon.svg
scripts/
├── build_catalog.py  # gera catalog.json e baixa a mídia do dataset
└── generate-icons.mjs
docs/screenshots/     # imagens deste README
wrangler.jsonc        # configuração do Worker de assets do Cloudflare
```

Cada componente vive em um único arquivo, com props tipadas e nomenclatura em inglês;
textos, nomes de exercícios e instruções ficam em português.

## 💻 Rodando no PC

**Pré-requisitos:** Node.js 22+ (recomendado 24, usado no deploy) e npm.

```bash
npm install
npm run dev        # abre em http://localhost:5173 (também expõe na rede local)
```

Para testar a versão de produção, com service worker e instalação PWA:

```bash
npm run build
npm run preview    # abre em http://localhost:4173
```

No Chrome/Edge, `localhost` conta como contexto seguro, então aparece a opção de **instalar o
app** na barra de endereço. No Safari do Mac, use **Arquivo → Adicionar ao Dock**.

## 📲 Instalando no iPhone

1. Abra **https://treino-pwa.samuelleal1997.workers.dev** no **Safari** do iPhone.
2. Toque em **Compartilhar** (quadrado com seta).
3. Escolha **Adicionar à Tela de Início**.

O app abre em tela cheia, sem barra do navegador, e funciona offline depois da primeira visita.
Para testar localmente no celular, use a URL `http://<IP-do-Mac>:5173` do `npm run dev`; só
lembre que service worker e instalação offline exigem **HTTPS** — por isso a versão publicada é
o melhor jeito de validar no iPhone.

## ☁️ Deploy

O deploy é feito no **Cloudflare Workers (assets estáticos)** e já está no ar em
[treino-pwa.samuelleal1997.workers.dev](https://treino-pwa.samuelleal1997.workers.dev), conectado
ao repositório GitHub pela branch `feat/v1-mvp`: **cada push nessa branch refaz o build e publica
sozinho**.

Configuração usada:

| Item | Valor |
| --- | --- |
| Comando de build | `npm run build` |
| Comando de deploy | `npx wrangler deploy` |
| Branch de produção | `feat/v1-mvp` |
| Versão do Node | 24 (funciona em 22+) |
| Saída | `dist/` (definida em `wrangler.jsonc`) |

O [`wrangler.jsonc`](wrangler.jsonc) configura o Worker `treino-pwa` como site estático:

```jsonc
{
  "name": "treino-pwa",
  "compatibility_date": "2026-12-16",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "single-page-application", // fallback de SPA para o React Router
    "html_handling": "none"                          // evita redirect 307 em /index.html (precache do Workbox)
  }
}
```

Para criar um projeto novo, no painel do Cloudflare vá em **Workers & Pages → Create → Connect to
Git**, escolha o repositório e preencha os comandos acima (o campo de deploy já vem com
`npx wrangler deploy`). Se mudar o nome do Worker, atualize `name` no `wrangler.jsonc`.

## ⚠️ Catálogo e mídia

- O catálogo inicial tem **76 exercícios** cobrindo 12 grupos musculares: peito, tríceps, ombros,
  dorsais, costas, trapézio, bíceps, quadríceps, posterior de coxa, glúteos, panturrilha e
  abdômen. Nomes e passos foram escritos em português em [`scripts/build_catalog.py`](scripts/build_catalog.py)
  e gerados em [`src/data/catalog.json`](src/data/catalog.json).
- A base de dados vem do dataset aberto [hasaneyldrm/exercises-dataset](https://github.com/hasaneyldrm/exercises-dataset)
  (camada de dados sob licença MIT, derivada do ExerciseDB).
- **A mídia (GIFs e thumbnails) é © [Gym visual](https://gymvisual.com/)**, redistribuída em
  180×180 pelo dataset com atribuição e permissão de uso. Ela pode ser usada neste protótipo com
  a atribuição visível no app (Perfil → Sobre), mas **não está licenciada para publicação
  comercial**. Antes de lançar o app, contrate uma licença na Gym visual ou troque os arquivos por
  outra biblioteca licenciada.
- A camada de catálogo é isolada (`src/data/catalog.json`, `src/lib/catalog.ts` e os caminhos
  `gif`/`thumb`), então trocar a mídia não exige mexer nas telas.
- Para regenerar o catálogo: baixe o `exercises.json` do dataset para
  `scripts/.cache/exercises.json` (ou aponte `EXERCISES_DATASET=/caminho/exercises.json`) e rode
  `python3 scripts/build_catalog.py`. Os ícones do PWA são regenerados com `npm run icons`.

## 📜 Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento com HMR, acessível na rede local |
| `npm run build` | Typecheck (`tsc --noEmit`) + build de produção em `dist/` |
| `npm run preview` | Serve o build de produção localmente |
| `npm run typecheck` | Apenas a checagem de tipos |
| `npm run icons` | Regenera os ícones do PWA a partir do SVG |

## 🗺️ Próximos passos (ideias)

- [ ] Mídia licenciada (ou biblioteca paga) e ampliação do catálogo de exercícios.
- [ ] Marcar carga (kg) e repetições por série, com gráficos de evolução.
- [ ] Ordenar/reordenar os treinos do ciclo e permitir mais de um ciclo.
- [ ] Contas e sincronização entre aparelhos (hoje tudo é local).
- [ ] Feed social de fotos dos treinos — ficou de fora da 1.0 de propósito.
- [ ] Notificações de lembrete de treino.
- [ ] Integração com Apple Health / Apple Watch (exigiria um wrapper nativo ou app nativo).

## 🔐 Dados e privacidade

Tudo é salvo no `localStorage` do aparelho sob a chave `treino-store-v1` (perfil, treinos,
sessões, marcações de hábito e treino em andamento). Nenhuma informação é enviada para servidor
ou serviço externo. Para limpar, use **Perfil → Apagar todos os dados**.

## 🙌 Créditos

- Feito por [@osamuelleal](https://github.com/osamuelleal).
- Mídia dos exercícios: **© Gym visual — https://gymvisual.com/** (uso em protótipo, com
  atribuição).
- Estrutura de dados de exercícios: [hasaneyldrm/exercises-dataset](https://github.com/hasaneyldrm/exercises-dataset).

Projeto pessoal, sem licença de distribuição definida até o momento.

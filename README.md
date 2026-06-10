# Gym Client Admin

Application d'administration front-end pour la gestion d'un gym. SPA React sans backend intégré — conçue pour consommer des services externes via HTTP.

## Stack technique

| Couche | Technologie |
|--------|-------------|
| Build | [Vite](https://vite.dev/) 8 |
| UI | [React](https://react.dev/) 19 + [React Compiler](https://react.dev/learn/react-compiler) |
| Routing | [TanStack Router](https://tanstack.com/router) (file-based) |
| Data fetching | [TanStack Query](https://tanstack.com/query) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) 4 |
| Composants | [shadcn/ui](https://ui.shadcn.com/) — preset **Rhea** (Radix) |
| Qualité de code | [Biome](https://biomejs.dev/) |
| Tests | [Vitest](https://vitest.dev/) |
| Package manager | [pnpm](https://pnpm.io/) |

## Prérequis

- Node.js ≥ 22
- pnpm
- Cursor ou VS Code avec la CLI disponible dans le `PATH` (`cursor` ou `code`)

L'extension [Biome](https://marketplace.visualstudio.com/items?itemName=biomejs.biome) est installée automatiquement via `postinstall` lors du `pnpm install`. Si la CLI de l'éditeur n'est pas détectée, installez l'extension manuellement.

## Démarrage rapide

```bash
pnpm install
pnpm dev
```

L'application est disponible sur [http://localhost:3000](http://localhost:3000).

## Scripts disponibles

| Commande | Description |
|----------|-------------|
| `pnpm dev` | Serveur de développement |
| `pnpm build` | Build de production (`dist/`) |
| `pnpm preview` | Prévisualiser le build |
| `pnpm generate-routes` | Régénérer `src/routeTree.gen.ts` |
| `pnpm typecheck` | Vérification TypeScript (`tsc --noEmit`) |
| `pnpm check` | Lint + format Biome (lecture seule) |
| `pnpm fix` | Corriger format et lint sur tout le projet |
| `pnpm quality` | `typecheck` + `check` |
| `pnpm test` | Lancer les tests Vitest |
| `pnpm format` | Formater avec Biome |
| `pnpm lint` | Linter avec Biome |

## Structure du projet

```
src/
├── components/
│   └── ui/              # Composants shadcn/ui
├── lib/
│   └── utils.ts         # Utilitaires (cn, etc.)
├── routes/
│   ├── __root.tsx       # Layout racine
│   └── index.tsx        # Page d'accueil (/)
├── main.tsx             # Point d'entrée
├── router.tsx           # Configuration du routeur
├── routeTree.gen.ts     # Arbre de routes (auto-généré)
└── styles.css           # Thème Tailwind + shadcn
```

## Routing

Le routing est basé sur les fichiers dans `src/routes/`. TanStack Router génère automatiquement `routeTree.gen.ts`.

### Ajouter une route

Créez un fichier dans `src/routes/` :

```tsx
// src/routes/settings.tsx
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  return <div>Paramètres</div>;
}
```

Puis régénérez l'arbre de routes :

```bash
pnpm generate-routes
```

### Navigation

```tsx
import { Link } from "@tanstack/react-router";

<Link to="/settings">Paramètres</Link>
```

## shadcn/ui

Le projet utilise le preset **Rhea** (thème bleu, police Inter, radius none).

Ajouter un composant :

```bash
pnpm dlx shadcn@latest add card
```

Les composants sont copiés dans `src/components/ui/` avec l'alias d'import `#/components/ui/...`.

## Qualité de code

Biome gère le formatage et le linting. À chaque sauvegarde dans Cursor / VS Code :

- formatage automatique
- correction des problèmes lint
- organisation des imports

La configuration est dans `.vscode/settings.json`. L'extension Biome est installée automatiquement au `pnpm install` (voir `scripts/install-editor-extensions.mjs`).

Vérification manuelle avant commit :

```bash
pnpm quality
```

## Build de production

```bash
pnpm build
```

Les fichiers statiques sont générés dans `dist/` et peuvent être déployés sur n'importe quel hébergeur statique (Netlify, Vercel, S3, etc.).

## Architecture

```
┌─────────────────────────────────────┐
│         Navigateur (SPA)            │
│  React + TanStack Router + Query    │
│  shadcn/ui + Tailwind               │
└──────────────┬──────────────────────┘
               │ HTTP (à brancher)
               ▼
┌─────────────────────────────────────┐
│     Services externes (futurs)      │
│  Auth, API métier, etc.             │
└─────────────────────────────────────┘
```

L'application est **purement front-end** : pas de serveur, pas d'API intégrée. Les appels vers des services externes (authentification, données métier) seront ajoutés au fur et à mesure.

## Alias d'import

Le projet utilise l'alias `#/` pour les imports internes :

```tsx
import { Button } from "#/components/ui/button";
import { cn } from "#/lib/utils";
```

Configuré dans `tsconfig.json` et `package.json` (`imports`).

## Fichiers générés (ne pas modifier)

- `src/routeTree.gen.ts` — régénéré par `pnpm generate-routes`

## Ressources

- [TanStack Router](https://tanstack.com/router)
- [TanStack Query](https://tanstack.com/query)
- [shadcn/ui](https://ui.shadcn.com/)
- [Biome](https://biomejs.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/docs)

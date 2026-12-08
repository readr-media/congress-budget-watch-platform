## Proposal discussion excerpts

The budget detail page combines meeting stages, unfreeze history and published
`ProposalDiscussion` records into one timeline after the proposal text. Each
discussion belongs to one Meeting and can relate to multiple Proposals. Entries
merge by actual Meeting ID, preserving distinct meetings on the same day and all
excerpts within each meeting. Meetings without excerpts remain visible, including
their historical-version links and unfreeze markers. Meetings are ordered by date
in Asia/Taipei; headings link to `Meeting.meetingRecordUrl`. The first excerpt
opens initially when short. Excerpts over five paragraphs or 1,200 characters
start collapsed, with a three-line preview of the last retained paragraph, paragraph count and a collapse
control at the end. Original text and omission blocks remain intact. The section is omitted only
when neither meeting stages nor discussion content exist.
Paragraph text and explicit `omission` blocks retain the exporter's order. A
meeting's confirmed outcome is displayed separately from the proposal's result.

Discussion reads are enabled by default and can be disabled with
`VITE_DISCUSSIONS_ENABLED=false`. They use a separate optional request: an older
API without `proposalDiscussions` falls back to existing meeting stages, while an
empty new table needs no placeholder records or edits to existing proposals.
Other failures stay isolated from the main proposal query. Once published
excerpts are imported and linked, they appear without another frontend release.
The READr test deployment enables the demonstration route and runs the
compatibility tests before building. Production deployments keep the
demonstration route disabled.
After changing schema or queries, run `pnpm codegen`; a local backend schema can
also be used with `GRAPHQL_SCHEMA_PATH=../Lilith/packages/ly-budget/schema.graphql`.
Run `pnpm test:discussions` and `pnpm typecheck` for validation.

`VITE_DISCUSSION_PREVIEW=true` enables `/preview/budget-discussions`, an explicitly
labelled demonstration using public source text. It offers multiple, single and
stage-only views, plus the supplied case 181 with 17 original paragraphs, and
never writes to the backend. The second meeting's
proposal association is unconfirmed and has no inferred outcome or Meeting ID.
Keep this preview flag off in production.
Pushing this repository's `main` deploys the test site to
`https://readr-media.github.io/congress-budget-watch-platform/`. Its GraphQL
endpoint is the existing `ly-budget-gql-dev` service. The demonstration is at
`/congress-budget-watch-platform/preview/budget-discussions`. Only the test GQL
service permits `https://readr-media.github.io` via `PUBLIC_GQL_ALLOWED_ORIGINS`;
the authenticated CMS and production configuration are unchanged.

## Project Structure

### Directory Overview

Main structure under `app/`:

```
app/
├── all-budgets/       # Budget list page
├── budget-detail/     # Single budget detail page
├── components/        # Reusable React components
├── constants/         # Global application constants
├── graphql/           # GraphQL client and codegen output
├── hooks/             # Custom React hooks
├── queries/           # Hand-written GraphQL operations
├── routes/            # Page-level components and route definitions
├── stores/            # Zustand state
├── utils/             # Shared helpers
└── visualization/     # Data visualization components
```

### Core Concepts

1. **Centralized Routes (`routes/`)**
   - All page-level components live in `routes/`, such as `home.tsx`.
   - Each route is mapped to a file that composes the page UI and data.

2. **Componentization (`components/`)**
   - Follow an "atomic" approach: small, reusable UI components.
   - Complex or specialized components (like `timeline` or `skeleton`) can have their own subdirectories.

3. **Data Layer (`graphql/`, `queries/`)**
   - The project uses GraphQL for data access.
   - `graphql/` contains `graphql-codegen` output (types and client helpers).
   - `queries/` contains hand-authored queries, mutations, and fragments for reuse.

4. **State Management (`stores/`)**
   - See the "State Management (Zustand)" section below.

---

## State Management (Zustand)

This project uses [Zustand](https://github.com/pmndrs/zustand) for shared/global state.

### Principles

1. **Keep Stores Focused**: Each store owns a single domain (for example, `paginationStore` only manages pagination). Avoid a single, massive store.
2. **Separate Actions and State**: Keep state and action functions separate inside the store for clarity and performance.
3. **Export Selector Hooks Only**: Do not export the store instance directly. Export selector hooks (for example, `usePagination()`) to avoid unnecessary re-renders.

### Example

Using `paginationStore.ts`:

```typescript
// Store structure
const usePaginationStore = create((set) => ({
  page: 1,
  actions: {
    setPage: (page) => set({ page }),
  },
}));

// Export selector hooks
export const usePage = () => usePaginationStore((state) => state.page);
export const usePaginationActions = () =>
  usePaginationStore((state) => state.actions);
```

### When to Use Zustand

- When multiple components without a direct parent-child relationship need shared state.
- When state should persist across pages.
- For local state used by a single component subtree, prefer React `useState` or `useReducer`.

---

## Other Important Areas

### Visualization (`visualization/`)

- Contains D3.js and other complex visualization components (for example, `circle-pack-chart.tsx`).
- Goal: keep visualization logic separate from business logic so it can be self-contained.

### Constants (`constants/`)

- `config.ts`: environment variables and app-level settings.
- `endpoints.ts`: API endpoints.
- `legends.ts`: chart legend definitions.

### React Query Cache Defaults

- Global defaults live in `app/root.tsx`.
- `staleTime`: 60 seconds
- `gcTime`: 10 minutes
- `refetchOnWindowFocus`: `false`
- `retry`: 1

## Known Limitations

- The `/all-budgets` "unfreeze" filter currently approximates by `freezeAmount > 0`. The GraphQL schema does not yet support list filtering on `proposalTypes`, so freeze-type proposals with `freezeAmount = 0` or unset are not included. This should switch to `proposalTypes` once the backend supports it.

## Dark Mode

### Current Status: Paused

Dark mode is currently disabled. Only light mode is used.

### Re-enabling Dark Mode

To re-enable, edit `app/app.css`:

```css
html,
body {
  @apply bg-background dark:bg-gray-950;

  @media (prefers-color-scheme: dark) {
    color-scheme: dark;
  }
}
```

### Change Log

- **Paused on**: January 2025
- **File**: `app/app.css`
- **Changes**:
  - Removed `dark:bg-gray-950`
  - Removed `@media (prefers-color-scheme: dark)`
  - Kept base `@apply bg-background`

---

# Pokémon Detail Modal — Design

## Goal
Implement the "Pokémon Detail View" core feature from the project brief: clicking a card
opens a detail view showing stats, abilities, height/weight, official artwork, and
evolution chain with sprites.

## Decisions
- **Modal, not a separate page.** No router in the project today; a modal avoids adding
  `react-router` and keeps grid scroll/filter state intact when closed.
- **No URL sync.** Modal open/close is plain React state via a zustand store. No
  `history.pushState`, no shareable link. Keeps scope small.
- **Evolution chain nodes are clickable.** Clicking a sprite in the chain re-opens the
  modal for that Pokémon (`openDetail(name)`), reusing the same fetch path.

## State
New store `src/store/detailStore.ts` (zustand, no persistence):
```ts
type DetailStore = {
  selectedPokemon: string | null;
  openDetail: (name: string) => void;
  closeDetail: () => void;
};
```
`PokemonCard` calls `openDetail(name)` on click; the existing favorite button calls
`e.stopPropagation()` so it doesn't also open the modal.

## API additions (`src/api/pokemon.ts`)
- `fetchPokemonSpecies(nameOrId)` → `GET /pokemon-species/{id}`, returns
  `evolution_chain.url` among other fields.
- `fetchEvolutionChain(url)` → `GET` the given evolution-chain URL, returns the
  recursive chain.

## New types (`src/types/pokemon.ts`)
```ts
type PokemonSpecies = { evolution_chain: { url: string } };

type EvolutionChainLink = {
  species: { name: string; url: string };
  evolves_to: EvolutionChainLink[];
};

type EvolutionChainResponse = { chain: EvolutionChainLink };
```

## Components
### `PokemonDetailModal.tsx`
Rendered once in `App.tsx`. Reads `selectedPokemon` from `useDetailStore`; renders
nothing when null. Closes on Escape key or overlay click.

Fetches:
- `fetchPokemonDetail(selectedPokemon)` — reused from existing grid/card code, same
  react-query cache key `["pokemon-detail", name]`.
- `fetchPokemonSpecies(selectedPokemon)` → `fetchEvolutionChain(url)` chained queries.

Layout, top to bottom:
1. Close button, official artwork with a shiny/normal toggle button (click, not hover —
   modal is a deliberate view, not a hover surface).
2. Name (capitalized), type badges (reuse `.type-badge`).
3. Height/weight, converted from the API's decimeters/hectograms to meters/kg.
4. Abilities list, hidden abilities marked.
5. Stats: one horizontal bar per stat (HP, Attack, Defense, Sp. Atk, Sp. Def, Speed),
   width = `base_stat / 255 * 100%`, numeric value shown alongside.
6. `<EvolutionChain currentName={selectedPokemon} />`.

### `EvolutionChain.tsx`
Props: `{ currentName: string }`. Fetches species → chain, flattens the recursive
structure into stages (depth-ordered). Each stage renders as a column; multiple species
at the same depth (branching, e.g. Eevee) stack within that column. Columns are
separated by an arrow. Each node's sprite comes from `fetchPokemonDetail(name)`
(cached), fetched via `useQueries` for all chain members at once. Clicking a node calls
`openDetail(name)` unless it's the currently open Pokémon.

## Styling
Additions to `src/styles/global.css`, following existing theme variables
(`--accent`, `--border`, `--code-bg`, `--text-h`): `.modal-overlay`, `.modal-content`,
`.modal-close`, `.detail-stats`, `.stat-row`, `.stat-bar`, `.stat-bar-fill`,
`.evolution-chain`, `.evolution-stage`, `.evolution-arrow`.

## Out of scope
Compare mode, team builder, type-effectiveness indicator — separate brief items, not
part of this feature.

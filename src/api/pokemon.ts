import type {
  PokemonListItem,
  PokemonListResponse,
  PokemonTypeListResponse,
  PokemonDetail,
  PokemonSpecies,
  EvolutionChainResponse,
} from "../types/pokemon";

export async function fetchAllPokemonNames(): Promise<PokemonListItem[]> {
  const res = await fetch(
    "https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0",
  );
  const data: PokemonListResponse = await res.json();
  return data.results;
}

export async function fetchPokemonDetail(
  nameOrId: string | number,
): Promise<PokemonDetail> {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nameOrId}`);
  return res.json();
}

export async function fetchPokemonNamesByType(type: string): Promise<string[]> {
  const res = await fetch(`https://pokeapi.co/api/v2/type/${type}`);
  const data: PokemonTypeListResponse = await res.json();
  return data.pokemon.map((entry) => entry.pokemon.name);
}

export async function fetchPokemonSpecies(
  nameOrId: string | number,
): Promise<PokemonSpecies> {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${nameOrId}`);
  return res.json();
}

export async function fetchEvolutionChain(
  url: string,
): Promise<EvolutionChainResponse> {
  const res = await fetch(url);
  return res.json();
}
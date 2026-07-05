export type PokemonListItem = {
  name: string;
  url: string;
};

export type PokemonListResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
};

export type PokemonTypeSlot = {
  slot: number;
  type: { name: string; url: string };
};

export type PokemonAbilitySlot = {
  ability: { name: string; url: string };
  is_hidden: boolean;
  slot: number;
};

export type PokemonStatSlot = {
  base_stat: number;
  stat: { name: string; url: string };
};

export type PokemonDetail = {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
    front_shiny: string;
    other: {
  "official-artwork": {
    front_default: string;
    front_shiny: string;
  };
};
  };
  types: PokemonTypeSlot[];
  abilities: PokemonAbilitySlot[];
  stats: PokemonStatSlot[];
};

export async function fetchPokemonList(
  offset: number,
  limit: number,
): Promise<PokemonListResponse> {
  const res = await fetch(
  `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`,
);
  const data = await res.json();
  return data;
}

export async function fetchPokemonDetail(
  nameOrId: string | number,
): Promise<PokemonDetail> {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nameOrId}`);
  return res.json();
}

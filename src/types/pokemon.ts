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

export type PokemonTypeListResponse = {
  pokemon: {
    pokemon: { name: string; url: string };
    slot: number;
  }[];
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

export type PokemonSpecies = {
  evolution_chain: { url: string };
};

export type EvolutionChainLink = {
  species: { name: string; url: string };
  evolves_to: EvolutionChainLink[];
};

export type EvolutionChainResponse = {
  chain: EvolutionChainLink;
};

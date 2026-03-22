export interface PokemonStat {
  name: string;
  base: number;
}

export interface PokemonAbility {
  name: string;
  isHidden: boolean;
}

/** Lightweight row for grids / sorting / filters */
export interface PokemonSummary {
  id: number;
  name: string;
  imageUrl: string;
  types: string[];
  stats: Record<string, number>;
}

/** Full detail for popup */
export interface PokemonDetail extends PokemonSummary {
  abilities: PokemonAbility[];
  heightM: number;
  weightKg: number;
}

/** Raw PokeAPI pokemon payload (subset) */
export interface PokeApiPokemonDto {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    other?: {
      'official-artwork'?: { front_default: string | null };
    };
  };
  types: { type: { name: string } }[];
  stats: { base_stat: number; stat: { name: string } }[];
  abilities: { is_hidden: boolean; ability: { name: string } }[];
}

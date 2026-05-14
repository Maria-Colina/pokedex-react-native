import { PokemonDetail, PokemonListItem } from '@/src/types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';

export async function getPokemonList(
  limit = 20,
  offset = 0
): Promise<PokemonListItem[]> {
  const response = await fetch(
    `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`
  );

  if (!response.ok) {
    throw new Error('Error al obtener la lista de Pokémon');
  }

  const data = await response.json();

  return data.results;
}

export async function getPokemonDetail(
  name: string
): Promise<PokemonDetail> {
  const response = await fetch(
    `${BASE_URL}/pokemon/${name.toLowerCase()}`
  );

  if (!response.ok) {
    throw new Error('Pokémon no encontrado');
  }

  const data = await response.json();

  return {
    id: data.id,
    name: data.name,
    image: data.sprites.front_default,
    officialImage:
      data.sprites.other['official-artwork'].front_default,
    height: data.height,
    weight: data.weight,
    types: data.types.map((type: any) => type.type.name),
    abilities: data.abilities.map(
      (ability: any) => ability.ability.name
    ),
    stats: data.stats.map((stat: any) => ({
      name: stat.stat.name,
      value: stat.base_stat,
    })),
    baseExperience: data.base_experience,
  };
}

import { PokemonDetail, PokemonListItem } from '@/src/types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';
const TOTAL_POKEMON_LIMIT = 1302;

export async function getPokemonList(limit = 20, offset = 0): Promise<PokemonListItem[]> {
  const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);

  if (!response.ok) {
    throw new Error('Error al obtener la lista de Pokémon');
  }

  const data = await response.json();
  return data.results;
}

export async function getAllPokemonNames(): Promise<PokemonListItem[]> {
  const response = await fetch(`${BASE_URL}/pokemon?limit=${TOTAL_POKEMON_LIMIT}&offset=0`);

  if (!response.ok) {
    throw new Error('Error al obtener los nombres de Pokémon');
  }

  const data = await response.json();
  return data.results;
}

export async function getPokemonByType(type: string, limit = 40): Promise<PokemonListItem[]> {
  const response = await fetch(`${BASE_URL}/type/${type}`);

  if (!response.ok) {
    throw new Error('Error al filtrar por tipo');
  }

  const data = await response.json();

  return data.pokemon
    .slice(0, limit)
    .map((item: any) => item.pokemon);
}

export async function getPokemonDetail(nameOrId: string): Promise<PokemonDetail> {
  const normalizedValue = nameOrId.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-');

  const response = await fetch(`${BASE_URL}/pokemon/${normalizedValue}`);

  if (!response.ok) {
    throw new Error('Pokémon no encontrado');
  }

  const data = await response.json();

  return {
    id: data.id,
    name: data.name,
    image: data.sprites.front_default,
    officialImage: data.sprites.other['official-artwork'].front_default,
    height: data.height,
    weight: data.weight,
    types: data.types.map((type: any) => type.type.name),
    abilities: data.abilities.map((ability: any) => ability.ability.name),
    stats: data.stats.map((stat: any) => ({
      name: stat.stat.name,
      value: stat.base_stat,
    })),
    baseExperience: data.base_experience,
  };
}

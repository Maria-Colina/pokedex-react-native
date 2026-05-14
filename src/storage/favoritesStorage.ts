import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = '@pokedex_favorites';

export async function getFavorites(): Promise<string[]> {
  const storedFavorites = await AsyncStorage.getItem(FAVORITES_KEY);
  return storedFavorites ? JSON.parse(storedFavorites) : [];
}

export async function isFavorite(name: string): Promise<boolean> {
  const favorites = await getFavorites();
  return favorites.includes(name);
}

export async function toggleFavorite(name: string): Promise<boolean> {
  const favorites = await getFavorites();
  const normalizedName = name.toLowerCase();

  const updatedFavorites = favorites.includes(normalizedName)
    ? favorites.filter((pokemonName) => pokemonName !== normalizedName)
    : [...favorites, normalizedName];

  await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));

  return updatedFavorites.includes(normalizedName);
}

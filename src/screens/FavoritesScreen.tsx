import { useCallback, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { PokemonList } from '@/src/components/PokemonList';
import { getPokemonDetail } from '@/src/services/pokemonService';
import { getFavorites } from '@/src/storage/favoritesStorage';
import { PokemonDetail } from '@/src/types/pokemon';

export function FavoritesScreen() {
  const [favorites, setFavorites] = useState<PokemonDetail[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadFavorites() {
    try {
      setLoading(true);
      const names = await getFavorites();
      const details = await Promise.all(
        names.map((name) => getPokemonDetail(name))
      );
      setFavorites(details);
    } finally {
      setLoading(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Cargando favoritos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.hero}>
        <Text style={styles.title}>Pokémon favoritos</Text>
        <Text style={styles.subtitle}>
          Guarda tus Pokémon preferidos y consúltalos rápidamente.
        </Text>
      </View>

      <PokemonList
        pokemon={favorites}
        loadingMore={false}
        onEndReached={() => {}}
        onPokemonPress={(name) => router.push(`/pokemon/${name}` as never)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  hero: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  title: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '900',
  },
  subtitle: {
    color: '#cbd5e1',
    marginTop: 8,
    lineHeight: 20,
  },
  center: {
    flex: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  loadingText: {
    color: '#475569',
    fontWeight: '800',
  },
});

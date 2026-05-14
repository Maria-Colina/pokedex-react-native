import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { PokemonList } from '@/src/components/PokemonList';
import { SearchBar } from '@/src/components/SearchBar';
import { TypeFilter } from '@/src/components/TypeFilter';
import { getPokemonDetail, getPokemonList } from '@/src/services/pokemonService';
import { PokemonDetail } from '@/src/types/pokemon';

const PAGE_SIZE = 20;

export function HomeScreen() {
  const [pokemon, setPokemon] = useState<PokemonDetail[]>([]);
  const [offset, setOffset] = useState(0);
  const [searchText, setSearchText] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [selectedType, setSelectedType] = useState('all');
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  async function loadPokemon(nextOffset = 0) {
    try {
      const isFirstLoad = nextOffset === 0;
      isFirstLoad ? setInitialLoading(true) : setLoadingMore(true);

      const list = await getPokemonList(PAGE_SIZE, nextOffset);
      const details = await Promise.all(
        list.map((item) => getPokemonDetail(item.name))
      );

      setPokemon((current) =>
        isFirstLoad ? details : [...current, ...details]
      );
      setOffset(nextOffset + PAGE_SIZE);
    } catch {
      Alert.alert('Error de conexión', 'No se pudo cargar la Pokédex. Comprueba tu conexión e inténtalo de nuevo.');
    } finally {
      setInitialLoading(false);
      setLoadingMore(false);
    }
  }

  async function handleSearch() {
    const normalizedSearch = searchText.trim().toLowerCase();

    if (!normalizedSearch) {
      Alert.alert('Búsqueda vacía', 'Escribe el nombre de un Pokémon para buscarlo.');
      return;
    }

    try {
      setIsSearching(true);
      const result = await getPokemonDetail(normalizedSearch);
      setPokemon([result]);
    } catch {
      Alert.alert('Pokémon no encontrado', 'Revisa el nombre escrito y vuelve a intentarlo.');
    } finally {
      setIsSearching(false);
    }
  }

  function handleClearSearch() {
    setSearchText('');
    loadPokemon(0);
  }

  const filteredPokemon = selectedType === 'all'
    ? pokemon
    : pokemon.filter((item) => item.types.includes(selectedType));

  function handleLoadMore() {
    if (!loadingMore && !initialLoading && searchText.trim().length === 0) {
      loadPokemon(offset);
    }
  }

  useEffect(() => {
    loadPokemon(0);
  }, []);

  if (initialLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Preparando Pokédex...</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.hero}>
        <View>
          <Text style={styles.kicker}>PokéAPI REST</Text>
          <Text style={styles.title}>Pokédex React Native</Text>
          <Text style={styles.subtitle}>
            Consulta Pokémon, tipos, habilidades, favoritos y estadísticas.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => router.push('/favorites' as never)}
        >
          <Text style={styles.favoriteButtonText}>★ Favoritos</Text>
        </TouchableOpacity>
      </View>

      <SearchBar
        value={searchText}
        onChangeText={setSearchText}
        onSearch={handleSearch}
        onClear={handleClearSearch}
      />

      <TypeFilter
        selectedType={selectedType}
        onSelectType={setSelectedType}
      />

      {isSearching ? (
        <View style={styles.searchingBox}>
          <ActivityIndicator />
          <Text style={styles.searchingText}>Buscando Pokémon...</Text>
        </View>
      ) : (
        <PokemonList
          pokemon={filteredPokemon}
          loadingMore={loadingMore}
          onEndReached={handleLoadMore}
          onPokemonPress={(name) => router.push(`/pokemon/${name}` as never)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f8fafc',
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
  hero: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 22,
    gap: 18,
  },
  kicker: {
    color: '#93c5fd',
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 6,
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
  favoriteButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#facc15',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
  },
  favoriteButtonText: {
    color: '#422006',
    fontWeight: '900',
  },
  searchingBox: {
    paddingTop: 50,
    alignItems: 'center',
    gap: 10,
  },
  searchingText: {
    color: '#64748b',
    fontWeight: '700',
  },
});

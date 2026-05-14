import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { PokemonList } from '@/src/components/PokemonList';
import { SearchBar } from '@/src/components/SearchBar';
import { TypeFilter } from '@/src/components/TypeFilter';
import { getAllPokemonNames, getPokemonByType, getPokemonDetail, getPokemonList } from '@/src/services/pokemonService';
import { PokemonDetail, PokemonListItem } from '@/src/types/pokemon';

const PAGE_SIZE = 20;

function normalize(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-');
}

export function HomeScreen() {
  const [pokemon, setPokemon] = useState<PokemonDetail[]>([]);
  const [allPokemon, setAllPokemon] = useState<PokemonListItem[]>([]);
  const [offset, setOffset] = useState(0);
  const [searchText, setSearchText] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [searching, setSearching] = useState(false);
  const [customResult, setCustomResult] = useState(false);

  async function getDetails(list: PokemonListItem[]) {
    return Promise.all(list.map((item) => getPokemonDetail(item.name)));
  }

  async function loadInitialList(nextOffset = 0) {
    try {
      const firstLoad = nextOffset === 0;
      firstLoad ? setInitialLoading(true) : setLoadingMore(true);

      const list = await getPokemonList(PAGE_SIZE, nextOffset);
      const details = await getDetails(list);

      setPokemon((current) => (firstLoad ? details : [...current, ...details]));
      setOffset(nextOffset + PAGE_SIZE);
      setCustomResult(false);
      setSelectedType('all');
    } catch {
      Alert.alert('Error de conexión', 'No se pudo cargar la Pokédex.');
    } finally {
      setInitialLoading(false);
      setLoadingMore(false);
    }
  }

  async function handleSearch() {
    const term = normalize(searchText);

    if (!term) {
      Alert.alert('Búsqueda vacía', 'Escribe un nombre, parte del nombre o número de Pokémon.');
      return;
    }

    try {
      setSearching(true);
      setSelectedType('all');

      if (term === 'poke' || term === 'pokemon' || term === 'pokedex') {
        setSearchText('');
        await loadInitialList(0);
        return;
      }

      if (/^\d+$/.test(term)) {
        const result = await getPokemonDetail(term);
        setPokemon([result]);
        setCustomResult(true);
        return;
      }

      const names = allPokemon.length > 0 ? allPokemon : await getAllPokemonNames();
      if (allPokemon.length === 0) {
        setAllPokemon(names);
      }

      const exact = names.find((item) => item.name === term);

      if (exact) {
        const result = await getPokemonDetail(exact.name);
        setPokemon([result]);
        setCustomResult(true);
        return;
      }

      const matches = names.filter((item) => item.name.includes(term)).slice(0, 20);

      if (matches.length === 0) {
        setPokemon([]);
        setCustomResult(true);
        Alert.alert('Sin resultados', 'No se encontraron Pokémon con esa búsqueda.');
        return;
      }

      const details = await getDetails(matches);
      setPokemon(details);
      setCustomResult(true);
    } catch {
      setPokemon([]);
      setCustomResult(true);
      Alert.alert('Error de búsqueda', 'No se pudo completar la búsqueda.');
    } finally {
      setSearching(false);
    }
  }

  async function handleTypeSelect(type: string) {
    try {
      setSearching(true);
      setSearchText('');
      setSelectedType(type);

      if (type === 'all') {
        await loadInitialList(0);
        return;
      }

      const list = await getPokemonByType(type);
      const details = await getDetails(list);
      setPokemon(details);
      setCustomResult(true);
    } catch {
      Alert.alert('Error', 'No se pudo aplicar el filtro por tipo.');
    } finally {
      setSearching(false);
    }
  }

  function handleClearSearch() {
    setSearchText('');
    loadInitialList(0);
  }

  function handleLoadMore() {
    if (!loadingMore && !initialLoading && !customResult && selectedType === 'all') {
      loadInitialList(offset);
    }
  }

  useEffect(() => {
    loadInitialList(0);
    getAllPokemonNames().then(setAllPokemon).catch(() => setAllPokemon([]));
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
          <Text style={styles.subtitle}>Consulta Pokémon, tipos, habilidades, favoritos y estadísticas.</Text>
        </View>

        <TouchableOpacity style={styles.favoriteButton} onPress={() => router.push('/favorites' as never)}>
          <Text style={styles.favoriteButtonText}>★ Favoritos</Text>
        </TouchableOpacity>
      </View>

      <SearchBar value={searchText} onChangeText={setSearchText} onSearch={handleSearch} onClear={handleClearSearch} />

      <View style={styles.filterBox}>
        <TypeFilter selectedType={selectedType} onSelectType={handleTypeSelect} />
      </View>

      {searching ? (
        <View style={styles.searchingBox}>
          <ActivityIndicator />
          <Text style={styles.searchingText}>Cargando datos...</Text>
        </View>
      ) : (
        <PokemonList
          pokemon={pokemon}
          loadingMore={loadingMore}
          onEndReached={handleLoadMore}
          onPokemonPress={(name) => router.push(`/pokemon/${name}` as never)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f8fafc' },
  center: { flex: 1, backgroundColor: '#f8fafc', alignItems: 'center', justifyContent: 'center', gap: 14 },
  loadingText: { color: '#475569', fontWeight: '800' },
  hero: { backgroundColor: '#0f172a', paddingHorizontal: 20, paddingTop: 24, paddingBottom: 22, gap: 18 },
  kicker: { color: '#93c5fd', fontWeight: '900', letterSpacing: 1, marginBottom: 6 },
  title: { color: '#ffffff', fontSize: 28, fontWeight: '900' },
  subtitle: { color: '#cbd5e1', marginTop: 8, lineHeight: 20 },
  favoriteButton: { alignSelf: 'flex-start', backgroundColor: '#facc15', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 999 },
  favoriteButtonText: { color: '#422006', fontWeight: '900' },
  filterBox: { backgroundColor: '#f8fafc', borderBottomWidth: 1, borderBottomColor: '#e2e8f0' },
  searchingBox: { paddingTop: 50, alignItems: 'center', gap: 10 },
  searchingText: { color: '#64748b', fontWeight: '700' },
});

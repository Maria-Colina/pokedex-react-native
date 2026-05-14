import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { PokemonDetail } from '@/src/types/pokemon';
import { PokemonCard } from './PokemonCard';

type PokemonListProps = {
  pokemon: PokemonDetail[];
  loadingMore: boolean;
  onEndReached: () => void;
  onPokemonPress: (name: string) => void;
};

export function PokemonList({
  pokemon,
  loadingMore,
  onEndReached,
  onPokemonPress,
}: PokemonListProps) {
  return (
    <FlatList
      data={pokemon}
      keyExtractor={(item) => item.name}
      numColumns={2}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.4}
      ListEmptyComponent={
        <View style={styles.emptyBox}>
          <Text style={styles.emptyTitle}>No hay Pokémon para mostrar</Text>
          <Text style={styles.emptyText}>Prueba a buscar otro nombre.</Text>
        </View>
      }
      ListFooterComponent={
        loadingMore ? (
          <View style={styles.footer}>
            <ActivityIndicator size="small" />
            <Text style={styles.footerText}>Cargando más Pokémon...</Text>
          </View>
        ) : null
      }
      renderItem={({ item }) => (
        <PokemonCard
          id={item.id}
          name={item.name}
          image={item.officialImage || item.image}
          types={item.types}
          onPress={() => onPokemonPress(item.name)}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 8,
    paddingBottom: 32,
  },
  emptyBox: {
    marginTop: 80,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0f172a',
    marginBottom: 8,
  },
  emptyText: {
    color: '#64748b',
    textAlign: 'center',
  },
  footer: {
    paddingVertical: 24,
    alignItems: 'center',
    gap: 8,
  },
  footerText: {
    color: '#64748b',
    fontWeight: '700',
  },
});

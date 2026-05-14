import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { PokemonDetail } from '@/src/types/pokemon';
import { getPokemonDetail } from '@/src/services/pokemonService';
import { formatPokemonName, getTypeColor } from '@/src/theme/pokemonTypes';
import { isFavorite, toggleFavorite } from '@/src/storage/favoritesStorage';
import { StatBar } from '@/src/components/StatBar';

type DetailScreenProps = {
  name: string;
};

export function DetailScreen({ name }: DetailScreenProps) {
  const [pokemon, setPokemon] = useState<PokemonDetail | null>(null);
  const [favorite, setFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  async function loadDetail() {
    try {
      setLoading(true);
      const detail = await getPokemonDetail(name);
      const favoriteStatus = await isFavorite(name);
      setPokemon(detail);
      setFavorite(favoriteStatus);
    } finally {
      setLoading(false);
    }
  }

  async function handleToggleFavorite() {
    const newStatus = await toggleFavorite(name);
    setFavorite(newStatus);
  }

  useEffect(() => {
    loadDetail();
  }, [name]);

  if (loading || !pokemon) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Cargando detalle...</Text>
      </View>
    );
  }

  const mainType = pokemon.types[0];
  const mainColor = getTypeColor(mainType);
  const totalStats = pokemon.stats.reduce((sum, stat) => sum + stat.value, 0);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={[styles.hero, { backgroundColor: mainColor }]}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.number}>#{String(pokemon.id).padStart(3, '0')}</Text>
            <Text style={styles.name}>{formatPokemonName(pokemon.name)}</Text>
          </View>

          <TouchableOpacity style={styles.favoriteButton} onPress={handleToggleFavorite}>
            <Text style={styles.favoriteText}>{favorite ? '★' : '☆'}</Text>
          </TouchableOpacity>
        </View>

        <Image
          source={{ uri: pokemon.officialImage || pokemon.image }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Resumen</Text>

        <View style={styles.summaryBox}>
          <Text style={styles.summaryText}>
            {formatPokemonName(pokemon.name)} es un Pokémon de tipo principal {formatPokemonName(mainType)} con {pokemon.abilities.length} habilidades y un total base de estadísticas de {totalStats} puntos.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Información básica</Text>

        <View style={styles.infoGrid}>
          <View style={styles.infoBox}>
            <Text style={styles.infoValue}>{pokemon.height / 10} m</Text>
            <Text style={styles.infoLabel}>Altura</Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoValue}>{pokemon.weight / 10} kg</Text>
            <Text style={styles.infoLabel}>Peso</Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoValue}>{pokemon.baseExperience}</Text>
            <Text style={styles.infoLabel}>Exp. base</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Tipos</Text>
        <View style={styles.badgeRow}>
          {pokemon.types.map((type) => (
            <View key={type} style={[styles.badge, { backgroundColor: getTypeColor(type) }]}>
              <Text style={styles.badgeText}>{formatPokemonName(type)}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Habilidades</Text>
        <View style={styles.badgeRow}>
          {pokemon.abilities.map((ability) => (
            <View key={ability} style={styles.abilityBadge}>
              <Text style={styles.abilityText}>{formatPokemonName(ability)}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Estadísticas</Text>
        <View style={styles.statsBox}>
          {pokemon.stats.map((stat) => (
            <StatBar key={stat.name} name={stat.name} value={stat.value} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    paddingBottom: 32,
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
    padding: 22,
    paddingBottom: 6,
    borderBottomLeftRadius: 34,
    borderBottomRightRadius: 34,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  number: {
    color: '#ffffff',
    opacity: 0.85,
    fontWeight: '900',
    fontSize: 16,
  },
  name: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '900',
    marginTop: 4,
  },
  favoriteButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteText: {
    color: '#f59e0b',
    fontSize: 34,
    lineHeight: 38,
  },
  image: {
    width: '100%',
    height: 260,
  },
  card: {
    margin: 16,
    backgroundColor: '#ffffff',
    borderRadius: 28,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 16,
  },
  sectionTitle: {
    color: '#0f172a',
    fontSize: 18,
    fontWeight: '900',
    marginTop: 4,
  },
  summaryBox: {
    backgroundColor: '#f8fafc',
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  summaryText: {
    color: '#334155',
    lineHeight: 21,
    fontWeight: '700',
  },
  infoGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  infoBox: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    borderRadius: 20,
    padding: 14,
    alignItems: 'center',
  },
  infoValue: {
    color: '#0f172a',
    fontSize: 18,
    fontWeight: '900',
  },
  infoLabel: {
    color: '#64748b',
    fontWeight: '800',
    marginTop: 4,
    fontSize: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  badgeText: {
    color: '#ffffff',
    fontWeight: '900',
  },
  abilityBadge: {
    backgroundColor: '#e0f2fe',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  abilityText: {
    color: '#075985',
    fontWeight: '900',
  },
  statsBox: {
    gap: 12,
  },
});

import Animated, { FadeInDown } from 'react-native-reanimated';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatPokemonName, getTypeColor } from '@/src/theme/pokemonTypes';

type PokemonCardProps = {
  id: number;
  name: string;
  image: string;
  types: string[];
  onPress: () => void;
};

export function PokemonCard({
  id,
  name,
  image,
  types,
  onPress,
}: PokemonCardProps) {
  const mainType = types[0];
  const color = getTypeColor(mainType);

  return (
    <Animated.View
      entering={FadeInDown.duration(450)}
      style={styles.wrapper}
    >
      <TouchableOpacity
        activeOpacity={0.88}
        onPress={onPress}
        style={styles.card}
      >
        <View
          style={[
            styles.imageBox,
            {
              backgroundColor: `${color}25`,
            },
          ]}
        >
          <Text style={styles.number}>
            #{String(id).padStart(3, '0')}
          </Text>

          <Image
            source={{ uri: image }}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        <View style={styles.content}>
          <Text style={styles.name}>
            {formatPokemonName(name)}
          </Text>

          <View style={styles.types}>
            {types.map((type) => (
              <View
                key={type}
                style={[
                  styles.typeBadge,
                  { backgroundColor: getTypeColor(type) },
                ]}
              >
                <Text style={styles.typeText}>
                  {formatPokemonName(type)}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  card: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 26,
    margin: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 3,
  },
  imageBox: {
    minHeight: 145,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  number: {
    alignSelf: 'flex-end',
    color: '#64748b',
    fontWeight: '900',
    fontSize: 13,
  },
  image: {
    width: 110,
    height: 110,
  },
  content: {
    padding: 14,
    gap: 10,
  },
  name: {
    color: '#0f172a',
    fontSize: 18,
    fontWeight: '900',
  },
  types: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  typeBadge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  typeText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '900',
  },
});

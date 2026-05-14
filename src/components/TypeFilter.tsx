import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { formatPokemonName, getTypeColor, typeColors } from '@/src/theme/pokemonTypes';

type TypeFilterProps = {
  selectedType: string;
  onSelectType: (type: string) => void;
};

export function TypeFilter({ selectedType, onSelectType }: TypeFilterProps) {
  const types = ['all', ...Object.keys(typeColors)];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.content}
    >
      {types.map((type) => {
        const selected = selectedType === type;
        const color = type === 'all' ? '#0f172a' : getTypeColor(type);

        return (
          <TouchableOpacity
            key={type}
            style={[
              styles.chip,
              {
                backgroundColor: selected ? color : '#ffffff',
                borderColor: color,
              },
            ]}
            onPress={() => onSelectType(type)}
          >
            <Text style={[styles.text, { color: selected ? '#ffffff' : color }]}>
              {type === 'all' ? 'Todos' : formatPokemonName(type)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    minHeight: 60,
    maxHeight: 60,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
    gap: 8,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  text: {
    fontWeight: '900',
    fontSize: 14,
  },
});

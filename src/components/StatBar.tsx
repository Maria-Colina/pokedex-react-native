import { StyleSheet, Text, View } from 'react-native';

type StatBarProps = {
  name: string;
  value: number;
};

const MAX_STAT_VALUE = 255;

export function StatBar({ name, value }: StatBarProps) {
  const width = Math.min((value / MAX_STAT_VALUE) * 100, 100);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.name}>{name.toUpperCase()}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>

      <View style={styles.track}>
        <View style={[styles.fill, { width: `${width}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  name: {
    color: '#475569',
    fontSize: 12,
    fontWeight: '900',
  },
  value: {
    color: '#0f172a',
    fontWeight: '900',
  },
  track: {
    height: 10,
    backgroundColor: '#e2e8f0',
    borderRadius: 999,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#2563eb',
    borderRadius: 999,
  },
});

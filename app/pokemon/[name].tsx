import { useLocalSearchParams } from 'expo-router';
import { DetailScreen } from '@/src/screens/DetailScreen';

export default function PokemonDetailRoute() {
  const { name } = useLocalSearchParams<{ name: string }>();

  return <DetailScreen name={name} />;
}

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#0f172a' },
          headerTintColor: '#ffffff',
          headerTitleStyle: { fontWeight: '800' },
          contentStyle: { backgroundColor: '#f8fafc' },
        }}
      >
        <Stack.Screen
          name="index"
          options={{ title: 'Pokédex' }}
        />
        <Stack.Screen
          name="pokemon/[name]"
          options={{ title: 'Detalle Pokémon' }}
        />
        <Stack.Screen
          name="favorites/index"
          options={{ title: 'Favoritos' }}
        />
      </Stack>
    </>
  );
}

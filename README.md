Pokédex React Native
Aplicación móvil desarrollada con React Native y Expo que consume la PokéAPI para mostrar información de Pokémon mediante listado, búsqueda, detalle, filtros, favoritos y estadísticas.
Funcionalidades principales


Listado inicial de Pokémon obtenido desde PokéAPI.


Carga de al menos 20 Pokémon.


Tarjetas con nombre, imagen, ID y tipos.


Pantalla de detalle con imagen oficial, altura, peso, experiencia base, tipos, habilidades y estadísticas.


Buscador por nombre.


Control de errores.


Indicadores de carga.


Paginación para cargar más Pokémon.


Filtro por tipo.


Favoritos persistentes con AsyncStorage.


Pantalla independiente de favoritos.


Colores dinámicos según el tipo de Pokémon.


Animaciones suaves en las tarjetas.


Diseño responsive y visualmente cuidado.


Tecnologías utilizadas


React Native


Expo


Expo Router


TypeScript


PokéAPI


AsyncStorage


React Native Reanimated


StyleSheet


Endpoints utilizados
Listado de Pokémon
https://pokeapi.co/api/v2/pokemon?limit=20&offset=0
Detalle de un Pokémon
https://pokeapi.co/api/v2/pokemon/{nombre}
Ejemplo
https://pokeapi.co/api/v2/pokemon/pikachu
Estructura del proyecto
app/
├── _layout.tsx
├── index.tsx
├── favorites/
│   └── index.tsx
└── pokemon/
└── [name].tsx
src/
├── components/
│   ├── PokemonCard.tsx
│   ├── PokemonList.tsx
│   ├── SearchBar.tsx
│   ├── StatBar.tsx
│   └── TypeFilter.tsx
├── screens/
│   ├── DetailScreen.tsx
│   ├── FavoritesScreen.tsx
│   └── HomeScreen.tsx
├── services/
│   └── pokemonService.ts
├── storage/
│   └── favoritesStorage.ts
├── theme/
│   └── pokemonTypes.ts
└── types/
└── pokemon.ts
Instalación y ejecución
Instalar dependencias:
npm install
Ejecutar la aplicación:
npx expo start
Abrir en navegador:
w
También puede ejecutarse en dispositivo físico mediante Expo Go o en emulador Android.
Explicación del funcionamiento
La pantalla principal carga un listado inicial de Pokémon desde PokéAPI. Para cada Pokémon se consulta su detalle y se muestra en una tarjeta con imagen oficial, número, nombre y tipos.
El usuario puede buscar un Pokémon concreto por nombre. Si el campo está vacío o el Pokémon no existe, la aplicación muestra un mensaje claro.
Al pulsar una tarjeta se abre la pantalla de detalle, donde se muestran los datos principales del Pokémon: ID, imagen, altura, peso, experiencia base, tipos, habilidades y estadísticas.
La aplicación permite marcar Pokémon como favoritos. Estos favoritos se guardan localmente con AsyncStorage y pueden consultarse desde una pantalla independiente.
Además, se incluye paginación, filtro por tipo, diseño visual por colores según el tipo de Pokémon y animaciones suaves para mejorar la experiencia de usuario.
Requisitos cumplidos


Aplicación React Native.


Componentes funcionales.


Uso de useState y useEffect.


Uso de FlatList.


Consumo de API REST con fetch.


Servicio separado para conexión con la API.


Navegación entre pantallas.


Pantalla principal.


Pantalla de detalle.


Buscador.


Gestión de errores.


Indicador de carga.


Estilos con StyleSheet.


Ejecución en Expo.


Mejoras opcionales implementadas


Paginación.


Filtro por tipo.


Favoritos.


Pantalla de favoritos.


Persistencia con AsyncStorage.


Diseño responsive.


Mejora visual de tarjetas.


Colores por tipo.


Estadísticas visuales.


Animaciones.


TypeScript.


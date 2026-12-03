# Pokédex estática con Astro

Este proyecto genera una interfaz de consulta de Pokémon con Astro y los datos
de [PokéAPI](https://pokeapi.co/). Es un ejemplo académico para practicar la
composición de páginas y componentes, el enrutamiento dinámico y la generación
de un sitio estático a partir de datos externos.

## Objetivos de aprendizaje

- Organizar una aplicación Astro con páginas, componentes, configuración y un
  layout compartido.
- Obtener datos JSON con `fetch` desde el frontmatter de Astro.
- Recorrer colecciones y pasar datos a un componente mediante props.
- Crear páginas estáticas para rutas dinámicas con `getStaticPaths`.
- Leer parámetros de ruta y cargar los datos de detalle de cada Pokémon.

## Estructura y recorrido de los datos

```text
src/
├── components/Pokemon.astro       # Enlace y resumen de cada Pokémon
├── config/constants.js            # Límite de Pokémon a generar
├── layouts/Layout.astro           # Documento HTML común
└── pages/
    ├── index.astro                # Listado principal
    └── pokemons/[id].astro        # Página estática de detalle por ID
```

En `src/config/constants.js`, `MAX_POKEMON` establece el límite (actualmente
1000). La página `index.astro` solicita a PokéAPI la lista hasta ese límite,
obtiene el ID de cada URL y crea un componente `Pokemon` por resultado. El
componente recibe el nombre y el ID como props y enlaza a `/pokemons/{id}`.

La ruta `pokemons/[id].astro` define `getStaticPaths()` para generar una ruta
por cada ID del 1 al límite. Durante la compilación, Astro toma el parámetro
`id`, solicita el detalle a PokéAPI y renderiza el nombre, la imagen y algunos
atributos. `Layout.astro` aporta el documento HTML que contiene el listado.

## Requisitos y comandos

Se necesita Node.js 22.23.4 o posterior y pnpm. Ejecuta los comandos desde
esta carpeta:

| Comando | Acción |
| --- | --- |
| `pnpm install` | Instala las dependencias. |
| `pnpm dev` | Inicia el servidor de desarrollo en `http://localhost:4321`. |
| `pnpm build` | Genera el sitio estático en `dist/`. |
| `pnpm preview` | Previsualiza localmente el sitio generado. |

El listado y las páginas de detalle consultan PokéAPI durante la generación;
por tanto, se necesita conexión a internet para compilar. La imagen de cada
Pokémon también se carga desde el repositorio de sprites de PokéAPI.

## Observaciones para la práctica

- Cambiar `MAX_POKEMON` modifica tanto el límite de la petición del listado
  como la cantidad de rutas de detalle que se intenta generar.
- Los campos `height` y `weight` de PokéAPI se muestran directamente en esta
  versión de ejemplo. La API los expresa en decímetros y hectogramos,
  respectivamente; cualquier conversión o etiqueta de unidad debe tratarse
  explícitamente si se amplía la interfaz.
- El proyecto ilustra generación estática, no una API propia ni una aplicación
  con datos cargados de forma interactiva en el navegador.

## Referencias

- [Documentación de Astro: páginas y rutas](https://docs.astro.build/en/guides/routing/)
- [Documentación de Astro: componentes](https://docs.astro.build/en/basics/astro-components/)
- [PokéAPI: documentación](https://pokeapi.co/docs/v2)

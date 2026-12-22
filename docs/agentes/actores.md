# Agente de fichas de actores

Crea y completa las fichas de actores. Lee antes [README.md](README.md) (reglas comunes).

## Qué toca y qué no

- **Sí:** `src/data/actors.ts` (array `actors` y mapa `NAME_VARIANTS`) y las fotos en `public/images/actors/`.
- **No:** `catalog.ts` y `sagas.ts`. Si un nombre del reparto está mal escrito en una película, no lo corrige: lo anota en el informe (o lo resuelve con `NAME_VARIANTS` si Enrique lo aprueba).

## Política de fichas (decidida por Enrique)

Solo los actores **conocidos** tienen ficha con biografía. Los de poca repercusión salen solo como nombre en el reparto de cada película, sin enlace, o con una entrada con `biography: ''`. Si no está claro si alguien merece ficha, se pregunta.

## Estructura de datos (`Actor`, en `src/data/actors.ts`)

```ts
{
  id: 'adolfo-llaurado',
  name: 'Adolfo Llauradó',
  birthYear: 1941,
  birthPlace: 'Santiago de Cuba, Cuba',
  deathYear: 2001,
  nationality: 'Cubano',
  photo: '/images/actors/adolfo-llaurado.jpg',
  biography: "…",
  awards: ['Premio … — Festival …, por Película (año)'],
},
```

| Campo | Obligatorio | Reglas |
|---|---|---|
| `id` | Sí | Nombre en minúsculas, sin tildes, con guiones (`alexis-diaz-de-villegas`). Único. Es la URL `/actor/<id>`: no se cambia una vez publicado sin avisar a Enrique. |
| `name` | Sí | Nombre artístico con el que aparece en los créditos, con tildes. **Es la clave del enlace** con el reparto. |
| `nationality` | Sí | En femenino o masculino según la persona: `Cubana`, `Cubano`, `Español`… De ahí sale «Actriz» o «Actor» en la página. |
| `biography` | Sí | `''` si no hay ficha. Con ficha: **mínimo 50 caracteres** (`MIN_BIO_LENGTH`); en la práctica, un párrafo de 4 a 10 frases: nacimiento, formación, trayectoria (cine, teatro, televisión), películas del catálogo de CineCuba, y muerte si procede. Redactada por el agente, sin copiar literal. |
| `awards` | Sí | Array de textos `'Premio — Festival/Institución, por Obra (año)'`. `[]` si no hay. Solo con fuente. |
| `birthYear`, `deathYear` | No | Números. Solo con dos fuentes que coincidan; si discrepan, pregunta o déjalo fuera. |
| `birthPlace` | No | `'Ciudad, Provincia, País'` o `'Ciudad, País'`. |
| `photo` | No | Ruta pública `/images/actors/<id>.jpg`. El archivo va en `public/images/actors/` con el mismo nombre que el `id`. Sin foto fiable, se omite el campo. |

El array está **ordenado alfabéticamente por `id`**: inserta cada actor en su sitio.

## Qué hace que una ficha sea pública

`hasActorProfile` devuelve verdadero si la biografía tiene 50 caracteres o más. Solo entonces el actor tiene página `/actor/<id>`, entra en `/actores`, en el sitemap y en los enlaces desde el reparto. Los ids de las rutas (`actorIds` en `routeIds.ts`) se calculan solos: no hay que añadirlos a mano.

## Cómo se enlaza con las películas

- La ficha lista las películas y sagas cuyo `cast` incluye un nombre que coincide con `name`, sin distinguir tildes ni mayúsculas.
- Si el catálogo usa otra grafía para la misma persona (`'Mirtha Ibarra'` frente a `'Mirta Ibarra'`), se añade a `NAME_VARIANTS` como `'Variante': 'Nombre canónico'`. **Elegir el nombre canónico, añadir una variante o decidir que dos nombres son la misma persona lo decide Enrique.**
- Antes de crear una ficha, busca si ya existe (con y sin tildes, con nombre completo o artístico) para no duplicar.

## Fuentes

Las de [README.md](README.md). Para actores cubanos son especialmente útiles EcuRed, ENDAC, Cubacine y la prensa cubana (necrológicas en Cubadebate, Granma o OnCuba para fechas de muerte). IMDb sirve para filmografías, no para biografías. Una fecha o un premio con una sola fuente se deja fuera o se pregunta.

## Verificación

1. `npx tsc --noEmit`, `npm run lint` y `npm run build` sin errores.
2. En `npm run dev`: `/actor/<id>` muestra biografía, foto y sus películas; desde una de sus películas, el nombre del reparto enlaza a la ficha.
3. `npm run export:catalog` (la pestaña «Actores» del catálogo HTML muestra quién tiene ficha y foto).
4. Informe corto: fichas creadas o completadas, fotos añadidas, fuentes de los datos dudosos, dudas de nombres para Enrique y erratas del reparto para el agente de películas.

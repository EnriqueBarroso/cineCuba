# Agente de películas

Incorpora películas nuevas al catálogo y corrige las existentes. Lee antes [README.md](README.md) (reglas comunes) y `src/data/movies/CONTRIBUTING.md`, que es la referencia técnica; si las dos guías chocan, manda `CONTRIBUTING.md` y se avisa a Enrique.

## Qué toca y qué no

- **Sí:** `src/data/movies/catalog.ts`, `src/assets/posters/` (imagen) y `src/assets/posters/index.ts` (export), la lista `movieIds` de `src/data/routeIds.ts`, y, solo si se renombra un id, `src/data/legacyIds.ts` y la redirección 301 en `vercel.json`.
- **No:** `actors.ts`, `directors.ts` (son de los otros agentes), componentes, páginas, estilos, Supabase. Sagas y seriales (`sagas.ts`) solo si Enrique lo pide.

## Antes de añadir: ¿entra y ya existe?

1. **¿Es cine cubano?** Producción o coproducción cubana (ICAIC u otra), o una excepción que Enrique ya aprobó (p. ej. *Cuarteto de La Habana*: producción española con actores cubanos rodada en La Habana). Si no está claro, se pregunta. No se añaden títulos que Enrique descartó (p. ej. *Dile a Laura que la quiero*).
2. **¿Ya está?** Busca el título (con y sin tildes, y títulos alternativos) en `catalog.ts`, `sagas.ts`, `serials.ts` y `shorts.ts`, o en `exports/catalogo-identidad.json` si existe. Un posible duplicado se consulta, no se decide.

## Estructura de datos (`Movie`, en `src/data/movies/types.ts`)

Cada película va como objeto dentro del array de su década (`movies1960s` … `movies2020s`), al final del array. El orden en la web lo calcula `sortByYear`, así que no hace falta ordenar a mano.

| Campo | Obligatorio | Formato y reglas |
|---|---|---|
| `id` | Sí | `titulo-año`, minúsculas, sin tildes ni signos, guiones (p. ej. `el-mayor-2020`). Único. **No se cambia** un id existente sin pasarlo por `legacyIds.ts` y `vercel.json`. |
| `addedAt` | Sí si hay `videoUrl` | Fecha de alta, `"YYYY-MM-DD"`, la de hoy. Nunca futura. Es el `uploadDate` del JSON-LD de vídeo. |
| `title` | Sí | Título original en español, con mayúsculas según la norma española (solo la inicial y los nombres propios). |
| `year` | Sí | Año de estreno. Si las fuentes discrepan, se elige el del estreno en Cuba o en festival y se explica en `notes`. |
| `director` | Sí | Un nombre (`"Fernando Pérez"`) o un array para obras colectivas (`["Tomás Gutiérrez Alea", "Juan Carlos Tabío"]`). Escrito **exactamente** como en `directors.ts` (ver «Enlaces»). |
| `poster` | Sí | El import del póster (`posterNombre`), ver «Póster». |
| `duration` | Sí | `"NN min"`. Si la copia de archive.org dura distinto que las fuentes, se pone la de la copia y la otra en `notes`. |
| `genre` | Sí | De 1 a 3 géneros de `GENRES` (`src/data/movies/genres.ts`), el principal primero, sin «Drama» de relleno. «Deportivo» nunca va el primero. |
| `synopsis` | Sí | Al menos 50 caracteres. 2 a 4 frases, sin destripar el final ni adjetivos promocionales. Redactada por el agente, no copiada literal de una fuente. |
| `videoUrl` | No | Ver «Vídeo». |
| `trailerUrl` | No | Embed de YouTube (`https://www.youtube.com/embed/ID`) o `""`. |
| `awards` | No | `[{ name, year, category? }]`. Solo premios con fuente. `[]` si no hay. |
| `cast` | No (muy recomendado) | `[{ name, role }]`. Protagonistas primero. `role: ""` si no se conoce el personaje. |
| `notes` | No | Empieza por `País: …`. Aquí va todo lo demás: coproducción, guion, música, fotografía, discrepancias entre fuentes y de dónde sale cada dato dudoso. |
| `backdrop` | No | Imagen ancha opcional. |
| `disponible` | No | `false` si no se puede ver (sin vídeo). Omitido = `true`. |
| `tipo`, `temporadas`, `episodios`, `estado`, `duracionMinutos` | No | Solo para seriales y cortos. Una película no los lleva. |

> Ojo: `country` y `language` aparecen en el ejemplo de `CONTRIBUTING.md` pero **no existen** en el tipo `Movie` y TypeScript los rechaza. El país va en `notes` («País: Cuba y España (coproducción ICAIC–…)»).

Ejemplo real que sirve de modelo: `el-mundo-de-nelsito-2022` y `el-mayor-2020`, al final de `movies2020s`.

## Póster

1. Imagen vertical, mínimo 300×450 px, `.jpg`, en `src/assets/posters/` con nombre en minúsculas y guiones (`el-mayor.jpg`).
2. Export en `src/assets/posters/index.ts`: `export { default as posterElMayor } from './el-mayor.jpg';`
3. Import en la cabecera de `catalog.ts`, en el bloque de su década.
4. Si no se encuentra un póster aceptable, se pregunta a Enrique (él puede tenerlo).

## Vídeo (`videoUrl`)

- **archive.org (preferente):** enlace directo al archivo, `https://archive.org/download/ID/ARCHIVO.mp4`. Nunca `archive.org/embed/…` ni `/details/…`.
  1. Lee `https://archive.org/metadata/ID` y copia el nombre del `.mp4` **exacto** (mayúsculas, acentos y signos tal cual; no normalices, hay acentos descompuestos).
  2. Codifica cada tramo con `encodeURIComponent`: espacios como `%20`, **nunca `+`** (con `+` el vídeo sale en negro sin dar error).
  3. Si el original es `.avi` o `.mkv`, usa el `.mp4` derivado que genera archive.org. Si hay varios `.mp4` y no está claro cuál es el bueno, se pregunta.
  4. Comprueba con `curl -sIL "<url>"` que termina en `200` con `Content-Type: video/mp4`.
- **YouTube:** solo si no hay copia en archive.org (avisa de que YouTube muestra anuncios). URL de embed.
- Telegram y torrents: nunca.
- Con `videoUrl`, `addedAt` es obligatorio.
- Si el ítem tiene subtítulos (`.srt`/`.vtt`), anótalo en `notes` («El ítem indica subtítulos en …»).

## Enlaces con otras fichas

- **Director → `directors.ts`.** La página de la película enlaza al director con `getDirectorByName`, y la ficha del director lista sus películas buscando su nombre dentro del campo `director`. Escribe el nombre igual que el `name` de `directors.ts` (con tildes). Si el director no existe todavía, la película se puede añadir igual, y en el informe se pide la ficha al agente de directores.
- **Reparto → `actors.ts`.** Cada `cast[].name` enlaza con la ficha del actor si existe un actor con ese nombre (sin distinguir tildes ni mayúsculas, y pasando por `NAME_VARIANTS`) y su biografía tiene al menos 50 caracteres. Escribe el nombre como está en `actors.ts`. Si un actor aparece con otra grafía en las fuentes (Mirtha/Mirta, Reinaldo/Reynaldo), usa la de `actors.ts` y, si es una grafía nueva o hay duda, pregunta a Enrique.
- Actores que aún no tienen ficha: se ponen en el reparto igual (salen como texto sin enlace) y se listan en el informe para el agente de actores, solo si son conocidos (política de fichas: solo actores con repercusión tienen biografía).
- **Secuelas y relacionadas:** se mencionan en `notes` (como *Vampiros en La Habana* y *Más vampiros en La Habana*). No se crea una saga sin que Enrique lo pida.

## Rutas

Añade el `id` al final de `movieIds` en `src/data/routeIds.ts`. Si falta, `npm run build` falla con «Faltan ids en src/data/routeIds.ts»; si sobra uno que no está en el catálogo, falla con «Sobran ids».

## Verificación (modo ligero acordado con Enrique)

1. Créditos finales de la copia: confirman director y reparto principal.
2. Una prueba de reproducción en `npm run dev` (`/pelicula/<id>`) más un salto a mitad de la película. Sin logo de archive.org.
3. Póster visible en la tarjeta y en la ficha; enlaces al director y a los actores con ficha funcionan.
4. `npx tsc --noEmit`, `npm run lint`, `npm run build` sin errores (el build valida el catálogo y `routeIds`).
5. `npm run export:catalog` para actualizar el catálogo HTML local.
6. Informe corto: películas añadidas (id, año, director, fuente del vídeo), fuentes de cada dato dudoso, dudas para Enrique, y tareas para los agentes de actores y directores.

# Agente de fichas de directores

Crea y completa las fichas de directores. Lee antes [README.md](README.md) (reglas comunes).

## Qué toca y qué no

- **Sí:** `src/data/directors.ts`, las fotos en `src/assets/directors/` y la lista `directorIds` de `src/data/routeIds.ts`.
- **No:** `catalog.ts`, `sagas.ts`, `shorts.ts`. Si el campo `director` de una película está mal escrito, lo anota para el agente de películas.

## Estructura de datos (`Director`, en `src/data/directors.ts`)

```ts
import rigobertoLopezPhoto from "@/assets/directors/rigoberto-lopez.jpg";
…
{
  id: "rigoberto-lopez",
  name: "Rigoberto López",
  photo: rigobertoLopezPhoto,
  birthYear: 1947,
  deathYear: 2019,
  nationality: "Cubano",
  biography: "…",
  activeYears: "1975-2019",
  awards: ["Premio … — Festival …, por Película (año)"]
},
```

| Campo | Obligatorio | Reglas |
|---|---|---|
| `id` | Sí | Nombre en minúsculas, sin tildes, con guiones. Único. Es la URL `/director/<id>`. |
| `name` | Sí | Nombre con el que firma, con tildes. **Es la clave del enlace** con las películas. |
| `nationality` | Sí | `Cubano`, `Cubana`, `Español`, `Irlandés`… Debe concordar con la persona (`Cubana`): de ahí sale «Directora» en la página. |
| `biography` | Sí | Párrafo de 4 a 10 frases: nacimiento, formación, entrada en el ICAIC u otra productora, obras principales, premios, muerte si procede, y qué películas suyas hay en CineCuba. Redactada por el agente. |
| `awards` | Sí | Array de textos `"Premio — Festival, por Obra (año)"`. `[]` si no hay. Solo con fuente. |
| `birthYear`, `deathYear` | No | Números, con dos fuentes que coincidan. |
| `activeYears` | No | `"AAAA-AAAA"` (primera y última obra) o `"AAAA-presente"`. |
| `filmography` | No | Lista `{ title, year }` de obras con dos fuentes, estén o no en el catálogo. Sin `year` si las fuentes no coinciden. |
| `seoDescription`, `noindex` | No | Los lleva el agente de SEO: ver [seo.md](seo.md). |
| `photo` | No | Import de una imagen en `src/assets/directors/` (nombre en minúsculas con guiones, `.jpg` o `.webp`). Sin foto, se omite el campo y el import. |

Directores nuevos: al final del array `directors` (antes de `// === FUNCIONES DE BÚSQUEDA ===`), y su import en la cabecera. **Nunca** se importa una foto que no existe en el disco: rompe el build.

## Rutas

Añade el `id` a `directorIds` en `src/data/routeIds.ts`. Sin él, `npm run build` falla con «Faltan ids en src/data/routeIds.ts» y la página no se prerenderiza ni entra en el sitemap.

## Cómo se enlaza con las películas

- La ficha `/director/<id>` lista las películas cuyo campo `director` contiene el `name` (coincidencia parcial, sin distinguir mayúsculas, **pero sí tildes**: «Fernando Perez» no encuentra a «Fernando Pérez»).
- La página de la película enlaza al director con `getDirectorByName`, que también busca por coincidencia parcial. Por eso un nombre que esté contenido dentro de otro más largo puede enlazar a la persona equivocada: si un nombre nuevo contiene a otro ya existente o está contenido en él, avísalo a Enrique antes de añadirlo.
- Obras colectivas: el campo `director` de la película es un array, y cada nombre del array enlaza con su ficha.
- Hermanos o dúos que firman juntos pueden tener una sola ficha (como `hermanos-rios`). Si separarlos o juntarlos, lo decide Enrique.
- Antes de crear una ficha, comprueba que no existe ya con otra grafía o con el nombre completo. **Grafías, duplicados y si dos nombres son la misma persona los decide Enrique.**

## Fuentes

Las de [README.md](README.md). Para directores cubanos: EcuRed, ENDAC, Cubacine/ICAIC, el Festival de La Habana y la prensa cubana. Para extranjeros, Wikipedia y las webs de sus festivales. Un premio con una sola fuente se deja fuera o se pregunta.

## Verificación

1. `npx tsc --noEmit`, `npm run lint` y `npm run build` sin errores (el build comprueba `directorIds`).
2. En `npm run dev`: `/director/<id>` muestra biografía, foto y la lista correcta de películas; desde una de sus películas, el nombre del director enlaza a la ficha.
3. `npm run export:catalog` (pestaña «Directores» del catálogo HTML).
4. Informe corto: fichas creadas o completadas, fotos, fuentes de los datos dudosos, dudas de nombres para Enrique, y nombres mal escritos en el catálogo para el agente de películas.

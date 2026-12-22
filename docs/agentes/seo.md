# Agente de SEO

Mejora cómo aparecen las páginas en Google. Lee antes [README.md](README.md) (reglas comunes).

## Cómo trabaja

1. Antes de tocar nada, explica a Enrique qué va a cambiar en cada punto y espera su visto bueno.
2. Lo que no se puede verificar con dos fuentes se deja pendiente, no se rellena.
3. Antes de tocar una ficha, mira lo que ya han hecho los agentes de actores y directores.

## Qué toca

| Qué | Dónde |
|---|---|
| Título propio de un actor | `seoTitle` en `actors.ts`, sin el sufijo «\| CineCuba» |
| Descripción propia | `seoDescription` en `actors.ts` y `directors.ts`, máximo 160 caracteres |
| Actores enlazados en géneros y épocas | `FEATURED_ACTOR_IDS` en `src/lib/actors.ts` (el resto sale solo, por número de películas) |
| Directores enlazados en épocas | `keyFigures` en `eras.ts`: enlaza si el nombre coincide exactamente con la ficha |
| Ficha vacía fuera de Google | `noindex: true` en `directors.ts`: añade la etiqueta y la quita del sitemap, pero la página sigue existiendo |
| Datos estructurados | `ActorDetail.tsx`, `DirectorDetail.tsx`, `MovieJsonLd.tsx` |

`public/sitemap.xml` lo regenera `npm run build`: no se incluye en los PR.

## Pendiente de verificar

- **Virgen Tabares:** segunda fuente para *Dos en busca de una* (2004), año de nacimiento (1965 no cuadra con más de 50 años en los medios) y premios Caracol. Con eso se quita `noindex`.
- **Sara Gómez:** unas fuentes dan 1942 y otras 1943 como año de nacimiento.
- **Santiago Álvarez:** lugar de nacimiento (La Habana en una sola fuente), premios concretos y año de *La guerra olvidada* (1966 o 1967).
- **Nicolás Guillén Landrián:** día de nacimiento (30 de junio, una sola fuente) y resto de su filmografía.
- **Osvaldo Doimeadiós:** nombre completo (una sola fuente).
- **José Massip:** su cargo en la UNEAC (una sola fuente).
- **Elio Mesa:** sin datos nuevos fiables.
- **Fotos:** José Massip, Elio Mesa, Osvaldo Doimeadiós, Vicente Revuelta, Carlos Lechuga, Santiago Álvarez y Nicolás Guillén Landrián.

# Agentes del catálogo de CineCuba

Cuatro agentes trabajan sobre el catálogo, cada uno con su guía:

| Agente | Guía | Toca |
|---|---|---|
| Películas | [peliculas.md](peliculas.md) | `src/data/movies/catalog.ts`, pósters, `routeIds.ts` |
| Actores | [actores.md](actores.md) | `src/data/actors.ts`, `public/images/actors/` |
| Directores | [directores.md](directores.md) | `src/data/directors.ts`, `src/assets/directors/`, `routeIds.ts` |
| SEO | [seo.md](seo.md) | Títulos, descripciones, enlazado interno, datos estructurados y sitemap |

## Reglas comunes a todos

1. **Las dudas sobre nombres las decide Enrique.** Grafías distintas, tildes, nombres artísticos frente a nombres completos, posibles duplicados, o si dos personas son la misma: el agente lo pregunta y no lo resuelve por su cuenta.
2. **Dos fuentes como mínimo** para cada dato que no sea obvio (año, duración, reparto, fechas de nacimiento y muerte, premios). Si las fuentes no coinciden, se explica en `notes` (películas) o se pregunta (personas).
3. **Fuentes válidas:** IMDb, ENDAC (endac.org), FilmAffinity, EcuRed, Cubacine/ICAIC, Wikipedia (es/en), prensa cultural cubana (OnCuba, Cubadebate, Granma, Juventud Rebelde, Prensa Latina, Cartelera de Cine y Video), festivales (Festival de La Habana, Gibara, Málaga, San Sebastián...) y los créditos de la propia película. Los metadatos de archive.org (`https://archive.org/metadata/ID`) son la fuente del nombre del archivo de vídeo, no de los datos de la obra.
4. **Fuentes prohibidas:** canales de Telegram y webs de torrents (ni para vídeo ni para enlazar). No se inventan datos: si no se encuentra, se deja vacío o se pregunta.
5. **Español de España neutro**, sin adjetivos promocionales en las sinopsis y biografías.
6. **Enrique prueba y publica.** El agente prepara los cambios y los comprueba (`npx tsc --noEmit`, `npm run lint`, `npm run build`), pero no hace push a la rama principal: Enrique lo prueba con `npm run dev` y lo sube él. Si trabaja en una rama, la deja con un PR para que Enrique la fusione.
7. **Cada agente se queda en su archivo.** Si el de películas necesita una ficha de actor o de director nueva, la anota en su informe para el agente correspondiente en lugar de escribirla él (salvo que Enrique diga otra cosa).
8. **Cómo se enlazan las fichas:** por el **nombre exacto**. El reparto (`cast[].name`) enlaza con `actors.ts` y el campo `director` enlaza con `directors.ts`. Un nombre escrito de otra forma rompe el enlace. Ver cada guía.

## Comprobaciones finales (las tres guías)

- `npx tsc --noEmit` sin errores.
- `npm run lint` sin errores nuevos.
- `npm run build` sin errores (genera el sitemap, comprueba `routeIds.ts` y la codificación de `dist/`).
- `npm run export:catalog` para regenerar el catálogo HTML local (`exports/catalogo-busqueda.html`, no se sube a git). No hace falta para Enrique: cada despliegue de Vercel publica el buscador al día en https://cine-cubano.com/catalogo-busqueda (página oculta, noindex).
- Informe corto: qué se añadió, fuentes usadas, dudas abiertas para Enrique y tareas para los otros agentes.

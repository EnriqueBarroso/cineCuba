import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { movieIds, directorIds, eraIds, serialIds, sagaIds, actorIds } from "./src/data/routeIds";
import { getPopulatedGenreIds } from "./scripts/lib/genreRoutes";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  // Nº de películas para el contador del navbar; el build comprueba que movieIds coincide con el catálogo.
  define: {
    __MOVIE_COUNT__: JSON.stringify(new Set(movieIds).size),
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    dedupe: ["react-helmet-async", "react", "react-dom", "react-router-dom"],
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  ssr: {
    noExternal: ["react-helmet-async"],
  },
  ssgOptions: {
    script: "async",
    formatting: "minify",
    // U+FFFD sobrante en el HTML prerenderizado. Causa: React 18.3.1 (renderToPipeableStream) escribe en
    // bloques de 2048 bytes; cuando el siguiente carácter multibyte (á, «, •…) no cabe en el hueco que
    // queda, lo pasa entero al bloque siguiente, pero envía el bloque completo con el último byte sin
    // rellenar (0x00). jsdom, que vite-react-ssg usa después, descarta ese NUL dentro de un texto, pero en
    // un valor de atributo lo convierte en U+FFFD (p. ej. aria-label="Añadir «Antes de que anochezca�»…").
    // No se pierde ningún carácter: el U+FFFD es un añadido, así que quitarlo deja el texto correcto.
    // scripts/check-dist-encoding.ts comprueba después del build que no queda ninguno en dist/.
    //
    // Además se quitan los <link rel="preload" as="image">: vite-react-ssg precarga todas las imágenes que
    // importa el módulo de la página, y en "/" eso son las del pool del hero aunque solo se vea una. La que se
    // ve ya va con fetchPriority="high" y las demás las pide HeroSection cuando le toca a cada una.
    onPageRendered: (route: string, rendered: string) => {
      const html = rendered.replace(/<link rel="preload" as="image"[^>]*>/g, "");
      const count = html.split("�").length - 1;
      if (count === 0) return html;
      console.warn(`encoding: ${route} → ${count} U+FFFD eliminado${count === 1 ? "" : "s"}`);
      return html.replaceAll("�", "");
    },
    includedRoutes: async () => [
      "/",
      "/peliculas",
      "/directores",
      "/epocas",
      "/decadas",
      "/generos",
      "/acerca",
      "/terminos",
      "/seriales",
      "/cortos",
      "/actores",
      "/favoritos",
      "/sugerir",
      "/admin",
      "/404", // casa con la ruta "*": genera dist/404.html con NotFound, que Vercel sirve en URLs inexistentes
      ...movieIds.map((id) => `/pelicula/${id}`),
      ...directorIds.map((id) => `/director/${id}`),
      ...eraIds.map((id) => `/epoca/${id}`),
      ...(await getPopulatedGenreIds()).map((slug) => `/genero/${slug}`), // solo géneros con películas
      ...serialIds.map((id) => `/serial/${id}`),
      ...sagaIds.map((id) => `/saga/${id}`),
      ...actorIds.map((id) => `/actor/${id}`),
    ],
  },
}));

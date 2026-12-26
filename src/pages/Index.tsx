import { HeroSection } from "@/components/HeroSection";
import { ContinueWatching } from "@/components/ContinueWatching";
import { SEO } from "@/components/SEO";
import { Footer } from "@/components/Footer";
import { MovieRow } from "@/components/catalog/MovieRow"; // Importamos el nuevo componente
import { Link } from "react-router-dom";
import { movies, moviesByDecade } from "@/data/movies"; // Importamos los datos ya organizados

// Nº real de películas (ids únicos); entra en la meta description de la home.
const movieCount = new Set(movies.map((m) => m.id)).size;

// Últimas incorporaciones: las películas con fecha de alta (addedAt) más reciente.
// Se actualiza sola al añadir una película al catálogo (addedAt es obligatorio si hay vídeo).
const LATEST_COUNT = 12;
const latestAdditions = movies
  .map((movie, index) => ({ movie, index }))
  .filter(({ movie }) => Boolean(movie.addedAt))
  .sort((a, b) => b.movie.addedAt!.localeCompare(a.movie.addedAt!) || b.index - a.index) // a igual fecha, desempata por posición
  .slice(0, LATEST_COUNT)
  .map(({ movie }) => movie);

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Películas cubanas online gratis | cine-cubano.com"
        exactTitle
        description={`${movieCount} películas cubanas para ver online gratis: clásicos, comedias y dramas, con fichas de directores y actores. Del cine de los 60 a hoy.`}
        url="https://cine-cubano.com/"
      />
      <main>
        {/* Lo que se dejó a medias, arriba del todo: es lo primero que se busca al volver a abrir la app */}
        <ContinueWatching />

        {/* El Hero Principal (Slider grande) */}
        <HeroSection />

        {/* Últimas incorporaciones: primera fila, justo debajo del hero (como en las plataformas) */}
        <div className="relative pt-6 md:pt-10">
          <MovieRow
            title="Últimas incorporaciones"
            movies={latestAdditions}
          />
        </div>

        <section className="container mx-auto px-6 lg:px-12 pt-10 md:pt-14 max-w-4xl">
          <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Películas cubanas online y gratis
          </h1>
          <p className="text-base md:text-lg text-foreground/85 leading-relaxed">
            CineCuba es un archivo gratuito de cine cubano con películas, series y cortos, acompañados de fichas de sus
            directores y actores. Recorre el{" "}
            <Link to="/peliculas" className="text-turquesa underline-offset-4 hover:underline">catálogo de películas</Link>, conoce a los{" "}
            <Link to="/directores" className="text-turquesa underline-offset-4 hover:underline">directores</Link> y los{" "}
            <Link to="/actores" className="text-turquesa underline-offset-4 hover:underline">actores</Link>, o sigue los{" "}
            <Link to="/seriales" className="text-turquesa underline-offset-4 hover:underline">seriales</Link> y los{" "}
            <Link to="/cortos" className="text-turquesa underline-offset-4 hover:underline">cortos</Link>.
          </p>
        </section>
        
        {/* ZONA DE FILAS (CARROUSELES) */}
        {/* La separación con el Hero va aquí (un único sitio): pt-6 / md:pt-10.
            Sin margen negativo, para que las filas no tapen los controles del carrusel. */}
        <div className="relative pt-6 md:pt-10 pb-20 space-y-2 md:space-y-6">
          
          {/* Década de los 60 */}
          {moviesByDecade['1960s'] && moviesByDecade['1960s'].length > 0 && (
            <MovieRow 
              title="Los años 60: Cine Revolucionario" 
              movies={moviesByDecade['1960s']} 
            />
          )}

          {/* Década de los 70 */}
          {moviesByDecade['1970s'] && moviesByDecade['1970s'].length > 0 && (
            <MovieRow 
              title="Los 70: Historia y Conflicto" 
              movies={moviesByDecade['1970s']} 
            />
          )}

          {/* Década de los 80 */}
          {moviesByDecade['1980s'] && moviesByDecade['1980s'].length > 0 && (
            <MovieRow 
              title="Los 80: Clásicos Inolvidables" 
              movies={moviesByDecade['1980s']} 
            />
          )}

          {/* Década de los 90 */}
          {moviesByDecade['1990s'] && moviesByDecade['1990s'].length > 0 && (
            <MovieRow 
              title="Los 90: Período Especial" 
              movies={moviesByDecade['1990s']} 
            />
          )}

          {/* Década de los 2000 */}
          {moviesByDecade['2000s'] && moviesByDecade['2000s'].length > 0 && (
            <MovieRow 
              title="Años 2000: Nuevo Milenio" 
              movies={moviesByDecade['2000s']} 
            />
          )}
          
          {/* Década de los 2010 */}
          {moviesByDecade['2010s'] && moviesByDecade['2010s'].length > 0 && (
            <MovieRow 
              title="Cine Contemporáneo" 
              movies={moviesByDecade['2010s']} 
            />
          )}
          
          {/* Década de los 2020 */}
          {moviesByDecade['2020s'] && moviesByDecade['2020s'].length > 0 && (
            <MovieRow 
              title="Años 2020" 
              movies={moviesByDecade['2020s']} 
            />
          )}

        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
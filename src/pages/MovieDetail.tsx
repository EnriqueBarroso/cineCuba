import { useEffect, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Heart, Play, Calendar, Clock, Film, Award, Users, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/Footer";
import { useFavorites } from "@/hooks/useFavorites";
import { Movie, getMovieById, getRelatedMovies } from "@/data/movies";
import { getDirectorByName } from "@/data/directors";
import { getActorProfileByName } from "@/data/actors";
import { SEO } from "@/components/SEO";
import { useGoBack } from "@/hooks/useBackLink";
import { useMobilePlayer } from "@/hooks/useMobilePlayer";
import { VideoJsonLd } from "@/components/VideoJsonLd";
import { MovieJsonLd } from "@/components/MovieJsonLd";
import { directorLabel, directorList } from "@/lib/directors";
import { genreSlug } from "@/data/movies/genres";
import { isDirectVideoFile } from "@/lib/video";

const RelatedMovieCard = ({ 
  movie, 
  isFavorite, 
  onToggleFavorite 
}: { 
  movie: Movie; 
  isFavorite: boolean;
  onToggleFavorite: () => void;
}) => {
  return (
    <Link to={`/pelicula/${movie.id}`} className="group block">
      <article>
        <div className="relative aspect-[2/3] overflow-hidden bg-secondary rounded-xl ring-2 ring-transparent ring-offset-2 ring-offset-background transition-shadow duration-200 group-hover:ring-marfil">
          <img
            src={movie.poster} loading="lazy" decoding="async" width={400} height={600}
            alt={`Poster de ${movie.title} (${movie.year}) - Dir. ${directorLabel(movie.director)}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors duration-300" />
          <button
            aria-label={isFavorite ? `Quitar «${movie.title}» de favoritos` : `Añadir «${movie.title}» a favoritos`}
            aria-pressed={isFavorite}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleFavorite();
            }}
            className="absolute top-3 right-3 p-2 rounded-full bg-background/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-background/80"
          >
            <Heart 
              className={`w-4 h-4 transition-colors ${
                isFavorite ? 'fill-turquesa text-turquesa' : 'text-foreground hover:text-turquesa'
              }`} 
            />
          </button>
        </div>
        <div className="mt-4 space-y-1">
          <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-turquesa transition-colors duration-300">
            {movie.title}
          </h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground font-light">
            <span>{movie.year}</span>
            <span aria-hidden="true" className="text-white/30">•</span>
            <span>{directorLabel(movie.director)}</span>
          </div>
        </div>
      </article>
    </Link>
  );
};

/** Cada director como enlace independiente (a su ficha si existe), separados por coma. */
const DirectorNames = ({
  director,
  from,
  linkClassName,
}: {
  director: Movie["director"];
  from: { path: string; label: string };
  linkClassName: string;
}) => (
  <>
    {directorList(director).map((name, i) => {
      const obj = getDirectorByName(name);
      return (
        <span key={name}>
          {i > 0 && ", "}
          {obj ? (
            <Link to={`/director/${obj.id}`} state={{ from }} className={linkClassName}>
              {name}
            </Link>
          ) : (
            name
          )}
        </span>
      );
    })}
  </>
);

const MovieDetail = () => {
  const { id } = useParams<{ id: string }>();
  const goBack = useGoBack("/peliculas"); // atrás en el historial; sin historial, al catálogo
  const { isFavorite, toggleFavorite } = useFavorites();
  const playerRef = useRef<HTMLDivElement>(null);

  // Datos síncronos: se inicializan en el primer render (SSR y cliente)
  const [movie, setMovie] = useState<Movie | undefined>(() => id ? getMovieById(id) : undefined);
  const [relatedMovies, setRelatedMovies] = useState<Movie[]>(() => id ? getRelatedMovies(id, 4) : []);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) return;
    // Actualiza si el id cambia por navegación SPA
    const foundMovie = getMovieById(id);
    setMovie(foundMovie);
    setRelatedMovies(foundMovie ? getRelatedMovies(id, 4) : []);
    window.scrollTo(0, 0);
  }, [id]);

  const scrollToPlayer = () => {
    if (playerRef.current) {
      playerRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // Móvil: pantalla completa al pulsar «Ver Película» (Android/iPad) y reproductor a pantalla entera al girar.
  const playerSlotRef = useRef<HTMLDivElement>(null);
  const playerBoxRef = useRef<HTMLDivElement>(null);
  const { expanded: playerExpanded, enterFullscreen, dismiss: closeExpandedPlayer } = useMobilePlayer(playerSlotRef, playerBoxRef);

  const watchMovie = () => {
    if (!enterFullscreen()) scrollToPlayer();
  };

  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-turquesa">Cargando...</div>;
  if (!movie) return null;

  const favorite = isFavorite(movie.id);
  const showIframe = !!movie.videoUrl;

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title={movie.videoUrl ? `${movie.title} (${movie.year}) – Ver película completa online | cine-cubano.com` : movie.title}
        exactTitle={!!movie.videoUrl}
        description={movie.videoUrl ? `Ver ${movie.title} online gratis. ${movie.synopsis}` : movie.synopsis}
        image={movie.poster}
        url={`https://cine-cubano.com/pelicula/${movie.id}`}
        type="video.movie"
      />

      <MovieJsonLd movie={movie} />

      {movie.videoUrl && (
        <VideoJsonLd
          name={`${movie.title} - Película Completa`}
          description={movie.synopsis}
          thumbnail={movie.poster}
          uploadDate={movie.addedAt}
          videoUrl={movie.videoUrl}
          duration={movie.duration}
          genre={movie.genre}
          director={movie.director}
        />
      )}

      {/* === SECCIÓN DEL REPRODUCTOR === */}
      <section ref={playerRef} className="relative pt-24 pb-10 bg-petroleo/25 border-b border-white/10">
        <div className="container mx-auto px-6">
          {/* El hueco conserva su altura aunque el reproductor pase a ocupar la pantalla (sin saltos al volver). */}
          <div ref={playerSlotRef} className="max-w-5xl mx-auto aspect-video relative">
          <div
            ref={playerBoxRef}
            className={
              playerExpanded
                ? "fixed inset-0 z-[70] bg-black"
                : "absolute inset-0 bg-black rounded-2xl overflow-hidden shadow-2xl shadow-black/60 border border-white/10 group [&:fullscreen]:rounded-none [&:fullscreen]:border-0"
            }
          >
            {playerExpanded && (
              <button
                type="button"
                onClick={closeExpandedPlayer}
                aria-label="Salir de pantalla completa"
                className="absolute top-3 left-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
            {showIframe ? (
              // Archivo directo (archive.org/download/...mp4): reproductor propio, sin el logo ni los menús del embed.
              // Embeds (YouTube, etc.): iframe como siempre.
              isDirectVideoFile(movie.videoUrl!) ? (
                <video
                  key={movie.id}
                  src={movie.videoUrl}
                  title={`Película: ${movie.title}`}
                  poster={movie.backdrop || undefined}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full bg-black"
                />
              ) : (
                <iframe
                  src={movie.videoUrl}
                  title={`Película: ${movie.title}`}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )
            ) : (
              <div className="w-full h-full relative">
                {movie.backdrop ? (
                   <img src={movie.backdrop} alt={`Escena de ${movie.title} (${movie.year})`} className="w-full h-full object-cover opacity-50" />
                ) : (
                   <div className="w-full h-full bg-secondary/20" />
                )}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                  <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mb-4 backdrop-blur-md">
                    <Film className="w-8 h-8 text-white/50" />
                  </div>
                  <p className="text-muted-foreground font-medium text-lg">Película completa no disponible aún</p>
                </div>
              </div>
            )}
          </div>
          </div>
        </div>
      </section>

      {/* === INFO Y BOTONES === */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Botón de volver con historial */}
          <button 
            onClick={goBack}
            className="inline-flex items-center gap-2 rounded-md text-muted-foreground hover:text-turquesa transition-colors mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> <span className="text-sm">Volver al catálogo</span>
          </button>

          <div className="grid lg:grid-cols-[300px_1fr] gap-12">
            <div className="hidden lg:block">
              <div className="aspect-[2/3] overflow-hidden bg-secondary sticky top-24 shadow-lg shadow-black/40 rounded-2xl border border-white/10">
                <img src={movie.poster} alt={`Poster de ${movie.title} (${movie.year}) - Dir. ${directorLabel(movie.director)}`} className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                 <div className="flex flex-wrap gap-2">
                  {movie.genre.map((g) => (
                    <Link
                      key={g}
                      to={`/genero/${genreSlug(g)}`}
                      aria-label={`Ver películas de ${g}`}
                      className="text-xs font-semibold uppercase tracking-wider px-3 py-1 border border-turquesa/50 text-turquesa rounded-full transition-colors hover:bg-turquesa hover:text-noche"
                    >
                      {g}
                    </Link>
                  ))}
                </div>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight text-foreground">
                  {movie.title}
                </h1>
                
                {/* 2. CAMBIO AQUÍ: Cabecera con enlace al director */}
                <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                  <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>{movie.year}</span></div>
                  <span aria-hidden="true" className="text-white/30">•</span>
                  <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>{movie.duration}</span></div>
                  <span aria-hidden="true" className="text-white/30">•</span>
                  
                  {/* Bloque del Director Linkeado */}
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" /> 
                    <span>
                      <DirectorNames
                        director={movie.director}
                        from={{ path: `/pelicula/${movie.id}`, label: movie.title }}
                        linkClassName="hover:text-turquesa transition-colors underline decoration-turquesa/50 hover:decoration-turquesa"
                      />
                    </span>
                  </div>
                </div>
              </div>

              {/* BOTONES */}
              <div className="flex flex-wrap gap-4">
                {movie.videoUrl ? (
                  <Button size="lg" variant="cta" className="px-8 h-12 gap-2 text-base" onClick={watchMovie}>
                    <Play className="w-5 h-5 fill-current" /> Ver Película
                  </Button>
                ) : (
                  <Button disabled variant="secondary" size="lg" className="h-12 px-8 gap-2">
                    <Film className="w-5 h-5" /> Próximamente
                  </Button>
                )}
                <Button variant="outlineLight" size="lg" aria-pressed={favorite} className={`h-12 px-4 gap-2 text-base ${favorite ? 'text-turquesa border-turquesa bg-turquesa/10 hover:border-turquesa' : ''}`} aria-label={favorite ? `Quitar «${movie.title}» de favoritos` : `Añadir «${movie.title}» a favoritos`} onClick={() => toggleFavorite(movie.id)}>
                  <Heart className={`w-5 h-5 ${favorite ? 'fill-turquesa' : ''}`} />
                </Button>
              </div>

              {/* SINOPSIS */}
              <div className="space-y-4 border-t border-white/10 pt-8">
                <h2 className="font-serif text-2xl text-white">Sinopsis</h2>
                <p className="text-foreground/90 leading-relaxed text-lg">{movie.synopsis}</p>
              </div>
              
              {/* 3. CAMBIO AQUÍ: Ficha Técnica con enlace al director */}
              <div className="grid sm:grid-cols-2 gap-6 border-t border-white/10 pt-8">
                <div className="space-y-1">
                  <span className="section-label">Director</span>
                  <p className="text-white font-medium">
                    <DirectorNames
                      director={movie.director}
                      from={{ path: `/pelicula/${movie.id}`, label: movie.title }}
                      linkClassName="hover:text-turquesa transition-colors"
                    />
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="section-label">Año</span>
                  <p className="text-white font-medium">{movie.year}</p>
                </div>
              </div>

              {/* PREMIOS */}
              {movie.awards && movie.awards.length > 0 && (
                <div className="space-y-6 border-t border-white/10 pt-8">
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-turquesa" />
                    <h2 className="font-serif text-2xl text-white">Premios y Reconocimientos</h2>
                  </div>
                  <div className="grid gap-3">
                    {movie.awards.map((award, index) => (
                      <div 
                        key={index}
                        className="flex items-start gap-4 p-4 bg-petroleo/50 border border-white/10 rounded-xl hover:border-turquesa/60 transition-colors"
                      >
                        <Award className="w-5 h-5 text-turquesa mt-0.5 shrink-0" />
                        <div>
                          <p className="font-medium text-white">{award.name}</p>
                          <p className="text-sm text-muted-foreground">{award.category} ({award.year})</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ELENCO */}
              {movie.cast && movie.cast.length > 0 && (
                <div className="space-y-6 border-t border-white/10 pt-8">
                   <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-turquesa" />
                    <h2 className="font-serif text-2xl text-white">Elenco</h2>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {movie.cast.map((member, index) => {
                      const actorObj = getActorProfileByName(member.name);
                      const inner = (
                        <>
                          <div className="w-10 h-10 bg-turquesa/20 rounded-full flex items-center justify-center shrink-0 text-turquesa font-serif font-bold">
                            {member.name.charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <p className={`font-medium truncate ${actorObj ? "text-turquesa" : "text-white"}`}>{member.name}</p>
                            <p className="text-sm text-muted-foreground truncate">{member.role}</p>
                          </div>
                        </>
                      );
                      return actorObj ? (
                        <Link
                          key={index}
                          to={`/actor/${actorObj.id}`}
                          state={{ from: { path: `/pelicula/${movie.id}`, label: movie.title } }}
                          className="flex items-center gap-3 p-3 bg-petroleo/50 border border-white/10 rounded-xl hover:border-turquesa/60 transition-colors"
                        >
                          {inner}
                        </Link>
                      ) : (
                        <div key={index} className="flex items-center gap-3 p-3 bg-petroleo/50 border border-white/10 rounded-xl">
                          {inner}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
          </div>
          
           {/* RELACIONADOS */}
            <section className="py-16 lg:py-24 border-t border-white/10 mt-12">
              <div className="mb-8">
                <h2 className="font-serif text-3xl md:text-4xl font-semibold text-white">Películas Relacionadas</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
                {relatedMovies.map((rm) => (
                  <RelatedMovieCard key={rm.id} movie={rm} isFavorite={isFavorite(rm.id)} onToggleFavorite={() => toggleFavorite(rm.id)} />
                ))}
              </div>
            </section>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default MovieDetail;
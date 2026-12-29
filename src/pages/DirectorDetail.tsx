import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Award, Calendar, Film, MapPin, Heart, Layers } from "lucide-react";
import { Footer } from "@/components/Footer";
import { getDirectorById } from "@/data/directors";
import { movies, Movie } from "@/data/movies";
import { sagas, Saga } from "@/data/sagas";
import { SagaPosterPlaceholder } from "@/components/SagaPosterPlaceholder";
import { useFavorites } from "@/hooks/useFavorites";
import { SEO } from "@/components/SEO";
import { useBackLink } from "@/hooks/useBackLink";
import { directorLabel, directorRole, directorRoleLabel, moviesOfDirector, sagasOfDirector } from "@/lib/directors";
import { absoluteUrl } from "@/lib/seo";

const DirectorInitials = ({ name }: { name: string }) => {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="w-full h-full bg-gradient-to-br from-turquesa/20 to-background flex items-center justify-center">
      <span className="font-serif text-6xl md:text-8xl text-turquesa/60">{initials}</span>
    </div>
  );
};

const DirectorFilmCard = ({ 
  movie, 
  isFavorite,
  onToggleFavorite 
}: { 
  movie: Movie;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}) => (
  <Link to={`/pelicula/${movie.id}`} className="group block">
    <article>
      <div className="relative aspect-[2/3] overflow-hidden bg-secondary rounded-xl ring-2 ring-transparent ring-offset-2 ring-offset-background transition-shadow duration-200 group-hover:ring-marfil">
        <img
          loading="lazy"
          src={movie.poster}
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
              isFavorite 
                ? 'fill-turquesa text-turquesa' 
                : 'text-foreground hover:text-turquesa'
            }`} 
          />
        </button>
      </div>
      
      <div className="mt-4 space-y-1">
        <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-turquesa transition-colors duration-300 line-clamp-1">
          {movie.title}
        </h3>
        <p className="text-sm text-muted-foreground">
          {movie.year} · {movie.duration}
        </p>
      </div>
    </article>
  </Link>
);

const DirectorSagaCard = ({ saga }: { saga: Saga }) => (
  <Link to={`/saga/${saga.id}`} className="group block">
    <article>
      <div className="relative aspect-[2/3] overflow-hidden bg-secondary rounded-xl ring-2 ring-transparent ring-offset-2 ring-offset-background transition-shadow duration-200 group-hover:ring-marfil">
        {saga.poster ? (
          <img
            loading="lazy"
            src={saga.poster}
            alt={`Poster de ${saga.title} - ${saga.director}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <SagaPosterPlaceholder title={saga.title} episodios={saga.episodios.length} />
        )}
        <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors duration-300" />
        <div className="absolute bottom-3 right-3">
          <span className="flex items-center gap-1 text-xs px-2 py-1 bg-black/70 backdrop-blur-sm text-turquesa border border-turquesa/20 rounded font-medium">
            <Layers className="w-3 h-3" />
            {saga.episodios.length} ep.
          </span>
        </div>
      </div>

      <div className="mt-4 space-y-1">
        <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-turquesa transition-colors duration-300 line-clamp-1">
          {saga.title}
        </h3>
        <p className="text-sm text-muted-foreground">{saga.anioInicio}–{saga.anioFin}</p>
      </div>
    </article>
  </Link>
);

const DirectorDetail = () => {
  const { id } = useParams<{ id: string }>();
  const back = useBackLink({ path: "/directores", label: "Volver a directores" });
  const { isFavorite, toggleFavorite } = useFavorites();
  
  // Scroll arriba al cargar
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const director = id ? getDirectorById(id) : undefined;
  
  const directorMovies = director
    ? moviesOfDirector(movies, director.name)
    : [];

  const directorSagas = director
    ? sagasOfDirector(sagas, director.name)
    : [];

  if (!director) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-6 lg:px-12 py-32 text-center">
          <h1 className="font-serif text-3xl mb-4">Director no encontrado</h1>
          {/* CAMBIO 1: Enlace corregido en pantalla de error */}
          <Link to="/directores" className="text-turquesa hover:underline">
            Volver a directores
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const lifeYears = director.birthYear
    ? director.deathYear
      ? `${director.birthYear} - ${director.deathYear}`
      : `${director.birthYear} - presente`
    : undefined;

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={director.name}
        description={director.seoDescription ?? `Biografía y filmografía de ${director.name}. ${director.activeYears ? `${directorRoleLabel(director)}, ${director.activeYears}. ` : ""}${director.biography.slice(0, 120)}...`}
        image={director.photo}
        url={`https://cine-cubano.com/director/${director.id}`}
        robots={director.noindex ? "noindex, follow" : undefined}
      />

      {/* Schema.org Person */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: director.name,
            jobTitle: `${directorRole(director)} de cine`,
            nationality: director.nationality,
            url: `https://cine-cubano.com/director/${director.id}`,
            ...(director.birthYear && { birthDate: String(director.birthYear) }),
            ...(director.deathYear && { deathDate: String(director.deathYear) }),
            description: director.biography,
            ...(director.photo && { image: absoluteUrl(director.photo) }),
          }),
        }}
      />

      <section className="pt-32 pb-16 lg:pb-24 animate-fade-in">
        <div className="container mx-auto px-6 lg:px-12">
          {/* CAMBIO 2: Enlace corregido en la navegación principal */}
          <Link
            to={back.path}
            onClick={back.onClick}
            className="inline-flex max-w-full items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-12"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span className="text-sm truncate">{back.label}</span>
          </Link>

          <div className="grid lg:grid-cols-[320px_1fr] gap-12 lg:gap-16">
            
            {/* Foto Sticky */}
            <div className="mx-auto lg:mx-0 w-full max-w-[320px] lg:sticky lg:top-32 self-start">
              <div className="aspect-[3/4] overflow-hidden bg-secondary shadow-xl rounded-xl ring-2 ring-transparent ring-offset-2 ring-offset-background transition-shadow duration-200 group-hover:ring-marfil">
                {director.photo ? (
                  <img
                    src={director.photo}
                    alt={`${director.name} - ${directorRoleLabel(director)}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <DirectorInitials name={director.name} />
                )}
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <span className="section-label">
                  {directorRole(director)}
                </span>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold">
                  {director.name}
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                  {lifeYears && (
                    <>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{lifeYears}</span>
                      </div>
                      <span className="text-hairline">•</span>
                    </>
                  )}
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{director.nationality}</span>
                  </div>
                  {director.activeYears && (
                    <>
                      <span className="text-hairline">•</span>
                      <div className="flex items-center gap-2">
                        <Film className="w-4 h-4" />
                        <span>{director.activeYears}</span>
                      </div>
                    </>
                  )}
                  {directorSagas.length > 0 && (
                    <>
                      <span className="text-hairline">•</span>
                      <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4" />
                        <span>
                          {directorSagas.length}{" "}
                          {directorSagas.length === 1 ? "saga" : "sagas"} en catálogo
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-4 border-t border-hairline pt-8">
                <h2 className="font-serif text-2xl">Biografía</h2>
                <p className="text-muted-foreground leading-relaxed text-lg font-light whitespace-pre-line">
                  {director.biography}
                </p>
              </div>

              {director.filmography && (
                <div className="space-y-4 border-t border-hairline pt-8">
                  <h2 className="font-serif text-2xl">Filmografía seleccionada</h2>
                  <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
                    {director.filmography.map((film) => (
                      <li key={film.title} className="text-muted-foreground pl-4 border-l-2 border-turquesa/30">
                        {film.title}
                        {film.year && ` (${film.year})`}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {director.awards.length > 0 && (
                <div className="space-y-4 border-t border-hairline pt-8">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-turquesa" />
                    <h2 className="font-serif text-2xl">Premios y Reconocimientos</h2>
                  </div>
                  <ul className="space-y-2">
                    {director.awards.map((award, index) => (
                      <li 
                        key={index}
                        className="text-muted-foreground pl-4 border-l-2 border-turquesa/30"
                      >
                        {award}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {directorMovies.length > 0 && (
        <section className="py-16 lg:py-24 border-t border-hairline bg-secondary/5">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="space-y-2 mb-12">
              <span className="section-label">
                En nuestro catálogo
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold">
                Filmografía Disponible
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
              {directorMovies.map((movie) => (
                <DirectorFilmCard 
                  key={movie.id} 
                  movie={movie}
                  isFavorite={isFavorite(movie.id)}
                  onToggleFavorite={() => toggleFavorite(movie.id)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {directorSagas.length > 0 && (
        <section className="py-16 lg:py-24 border-t border-hairline">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="space-y-2 mb-12">
              <span className="section-label">
                Series de cortometrajes
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold">
                Sagas en CineCuba
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
              {directorSagas.map((saga) => (
                <DirectorSagaCard key={saga.id} saga={saga} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default DirectorDetail;
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Info, ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isFirstPageLoad } from "@/components/PageTransition";
import { getMovieById } from "@/data/movies";
import { getSagaById } from "@/data/sagas";
import { MovieInfoModal, movieToInfo, sagaToInfo, type MovieInfo } from "@/components/MovieInfoModal";
import { HERO_ELIGIBLE, HERO_CONFIG } from "@/data/heroPool";
import { selectHeroEntries } from "@/lib/heroRotation";

/**
 * Destacadas de esta semana (rotación semanal determinista, ver src/lib/heroRotation.ts).
 *
 * IMPORTANTE: __HERO_WEEK__ lo fija vite.config.ts en el BUILD. El HTML prerenderizado y el JS
 * del cliente salen del mismo build, así que la selección es idéntica en servidor y cliente
 * (sin error de hidratación ni salto visual). Consecuencia: la rotación avanza con cada
 * despliegue; si no se despliega en una semana, el hero mantiene la selección del último build.
 */
const HERO_MOVIES = selectHeroEntries(HERO_ELIGIBLE, __HERO_WEEK__, HERO_CONFIG);

export const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [skipFirstEntrance] = useState(isFirstPageLoad);
  // "Más Info": el modal guarda su propia copia de la película activa al abrirse,
  // así que sigue mostrando la misma aunque el carrusel avance.
  const [infoOpen, setInfoOpen] = useState(false);
  const [info, setInfo] = useState<MovieInfo | null>(null);
  const infoButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (infoOpen) return; // autoplay en pausa mientras el modal está abierto
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [currentIndex, infoOpen]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_MOVIES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_MOVIES.length) % HERO_MOVIES.length);
  };

  const movie = HERO_MOVIES[currentIndex];
  if (!movie) return null; // pool vacío: no se pinta el hero (no debería ocurrir)
  const saga = getSagaById(movie.id);
  const isSaga = Boolean(saga);
  const linkTo = isSaga ? `/saga/${movie.id}` : `/pelicula/${movie.id}`;
  const movieData = getMovieById(movie.id);
  // El título sale siempre de los datos (película o saga): una única fuente de verdad.
  const title = saga?.title ?? movieData?.title ?? "";
  const fallbackPoster = saga?.poster || movieData?.poster;
  const visual = movie.image || fallbackPoster;
  // Punto de enfoque horizontal (focusX, 0–100 %): evita cortar al protagonista en el móvil.
  const focusX = movie.image && typeof movie.focusX === "number" ? `${movie.focusX}%` : "50%";

  const openInfo = () => {
    setInfo(
      saga
        ? sagaToInfo(saga)
        : movieData
          ? movieToInfo(movieData)
          : { id: movie.id, title, year: movie.year, href: linkTo, synopsis: movie.description, director: movie.director }
    );
    setInfoOpen(true);
  };

  // Las distinciones (p. ej. "Nominada al Oscar") van en chip marfil con borde turquesa; el resto, chip turquesa.
  const isDistinction = /oscar|óscar|premi|nominad|goya|coral/i.test(movie.badge);

  return (
    <div className="relative w-full overflow-hidden bg-background text-foreground lg:min-h-screen">
      {/* Degradado radial turquesa muy suave (un solo color, sin brillos) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 65% 60% at 18% 48%, hsl(var(--turquesa) / 0.13), transparent 70%)" }}
      />

      {/* Tira de película decorativa (esquina inferior izquierda, solo escritorio) */}
      <svg
        aria-hidden="true"
        focusable="false"
        className="hidden lg:block absolute -bottom-6 -left-10 w-[460px] h-[300px] pointer-events-none"
        viewBox="0 0 460 300"
        fill="none"
      >
        <path d="M-20 40 C 60 170, 190 250, 480 290" stroke="hsl(var(--turquesa))" strokeWidth="38" />
        <path d="M-20 40 C 60 170, 190 250, 480 290" stroke="hsl(var(--noche))" strokeWidth="16" strokeDasharray="14 12" />
      </svg>

      {/* En la primera carga la diapositiva 0 nace en su estado final (visible en el prerender y sin error de hidratación);
          las siguientes diapositivas y las visitas posteriores a la portada animan como siempre. */}
      <AnimatePresence mode="wait" initial={skipFirstEntrance ? false : undefined}>
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* IMAGEN MÓVIL: a sangre, detrás del texto */}
          <div className="lg:hidden absolute inset-0 overflow-hidden">
            {visual && (
              <img
                src={visual}
                alt={`Escena de ${title} (${movie.year})`}
                loading={currentIndex === 0 ? "eager" : "lazy"}
                fetchPriority="high"
                className="w-full h-full object-cover object-top"
                style={{ objectPosition: `${focusX} top` }}
              />
            )}
            {/* Degradado oscuro para que el texto se lea sobre la imagen */}
            <div className="absolute inset-0 bg-gradient-to-t from-background from-20% via-background/70 to-background/5" />
            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-background/80 to-transparent" />
          </div>

          <div className="relative container mx-auto px-6 pt-28 pb-6 min-h-[560px] sm:min-h-[600px] md:pb-24 lg:pt-32 lg:pb-24 lg:min-h-screen flex flex-col justify-end lg:flex-row lg:items-center gap-8 lg:gap-12">
            {/* TEXTO */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="relative z-10 w-full lg:w-[52%] space-y-5 lg:space-y-6"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className={isDistinction ? "chip-distincion" : "chip-solid"}>{movie.badge}</span>
                <span className="chip-outline">{movie.year}</span>
              </div>

              <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.02] tracking-tight text-balance text-foreground">
                {title}
              </h2>

              <p className="text-base md:text-lg lg:text-xl text-foreground/90 line-clamp-3 md:line-clamp-none max-w-xl leading-relaxed">
                {movie.description}
              </p>

              <div className="flex flex-nowrap items-center gap-3 sm:gap-4 pt-2 lg:pt-4">
                <Button asChild variant="cta" size="lg" className="h-12 px-5 sm:px-8 text-base">
                  <Link to={linkTo}>
                    <Play className="w-5 h-5 fill-current" aria-hidden="true" /> Ver Ahora
                  </Link>
                </Button>
                <Button
                  ref={infoButtonRef}
                  onClick={openInfo}
                  variant="outlineLight"
                  size="lg"
                  className="h-12 px-5 sm:px-8 text-base"
                >
                  <Info className="w-5 h-5" aria-hidden="true" /> Más Info
                </Button>
              </div>
            </motion.div>

            {/* IMAGEN ESCRITORIO */}
            <div className="hidden lg:flex lg:w-[48%] justify-center">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="relative w-full max-w-xl aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/60"
              >
                {visual && (
                  <img
                    src={visual}
                    alt={`Escena de ${title} (${movie.year})`}
                    loading={currentIndex === 0 ? "eager" : "lazy"}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: `${focusX} center` }}
                  />
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controles: en móvil van en el flujo, bajo los botones (puntos a la izquierda, flechas a la derecha);
          desde md: el envoltorio desaparece (contents) y cada grupo se posiciona sobre el hero como siempre. */}
      <div className="relative z-20 container mx-auto px-6 pb-8 flex items-center justify-between md:contents">
      {/* Flechas */}
      <div className="order-2 flex gap-2 z-20 md:order-none md:absolute md:bottom-8 md:right-8">
        <button onClick={handlePrev} aria-label="Anterior" className="h-11 w-11 flex items-center justify-center rounded-full bg-background/60 hover:bg-white/10 backdrop-blur-md border border-white/50 hover:border-white transition-colors">
          <ChevronLeft className="w-5 h-5 text-foreground" aria-hidden="true" />
        </button>
        <button onClick={handleNext} aria-label="Siguiente" className="h-11 w-11 flex items-center justify-center rounded-full bg-background/60 hover:bg-white/10 backdrop-blur-md border border-white/50 hover:border-white transition-colors">
          <ChevronRight className="w-5 h-5 text-foreground" aria-hidden="true" />
        </button>
      </div>

      {/* Indicadores */}
      <div className="order-1 flex items-center gap-2 z-20 md:order-none md:absolute md:bottom-8 md:left-1/2 md:-translate-x-1/2">
        {HERO_MOVIES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Ir a la destacada ${idx + 1} de ${HERO_MOVIES.length}`}
            aria-current={idx === currentIndex ? "true" : undefined}
            className="py-2 rounded-full"
          >
            <span
              className={`block h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex ? "w-7 bg-turquesa" : "w-2 bg-white/40 hover:bg-white/70"
              }`}
            />
          </button>
        ))}
      </div>
      </div>

      <MovieInfoModal open={infoOpen} onOpenChange={setInfoOpen} info={info} returnFocusRef={infoButtonRef} />
    </div>
  );
};

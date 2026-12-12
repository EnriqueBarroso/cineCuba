import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Play, Info, ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isFirstPageLoad } from "@/components/PageTransition";
import { getMovieById } from "@/data/movies";
import { getSagaById } from "@/data/sagas";
import { MovieInfoModal, movieToInfo, sagaToInfo, type MovieInfo } from "@/components/MovieInfoModal";
import { HERO_ELIGIBLE, HERO_INITIAL, shuffleHeroPool, type HeroEntry } from "@/data/heroPool";

/**
 * Destacadas del hero: híbrido prerender + barajado por visita.
 *
 *  1. El prerender y el primer render del cliente usan HERO_INITIAL (lista fija y determinista), así que el
 *     HTML de "/" trae una diapositiva completa (imagen, título, texto) y no hay error de hidratación.
 *  2. Ya hidratado, un efecto baraja HERO_ELIGIBLE con Math.random y sustituye la lista por 8 entradas al
 *     azar. Si la primera barajada no es la prerenderizada, se precarga su imagen antes del cambio; si no
 *     está lista a los 2 s, se conserva la prerenderizada como primera y las barajadas van detrás.
 *  3. El autoplay no arranca hasta que la lista barajada está en pantalla.
 */
const PRELOAD_TIMEOUT_MS = 2000;

/** Imagen que muestra una entrada: su escena, o el póster de la película/saga si no tiene. */
const getHeroVisual = (entry: HeroEntry): string | undefined =>
  entry.image || getSagaById(entry.id)?.poster || getMovieById(entry.id)?.poster;

/** Precarga y decodifica la imagen. Resuelve true si está lista a tiempo; false si falla o vence el timeout. */
const preloadImage = (src: string | undefined): Promise<boolean> =>
  new Promise((resolve) => {
    if (!src) return resolve(false);
    const timer = setTimeout(() => resolve(false), PRELOAD_TIMEOUT_MS);
    const img = new Image();
    img.src = src;
    img.decode().then(
      () => { clearTimeout(timer); resolve(true); },
      () => { clearTimeout(timer); resolve(false); }
    );
  });

interface HeroState {
  slides: HeroEntry[];
  index: number;
  /** false hasta que la lista barajada está en pantalla; con false el autoplay no corre. */
  ready: boolean;
}

export const HeroSection = () => {
  // slides, índice y ready en un solo estado: al sustituir la lista el índice vuelve a 0 en el mismo render,
  // así los indicadores nunca muestran un punto que no corresponde a la lista nueva.
  const [hero, setHero] = useState<HeroState>({ slides: HERO_INITIAL, index: 0, ready: false });
  const { slides, index: currentIndex, ready } = hero;
  const reduceMotion = useReducedMotion();
  // Con prefers-reduced-motion los cambios de diapositiva son instantáneos.
  const dur = (seconds: number) => (reduceMotion ? 0 : seconds);
  const [skipFirstEntrance] = useState(isFirstPageLoad);
  // "Más Info": el modal guarda su propia copia de la película activa al abrirse,
  // así que sigue mostrando la misma aunque el carrusel avance.
  const [infoOpen, setInfoOpen] = useState(false);
  const [info, setInfo] = useState<MovieInfo | null>(null);
  const infoButtonRef = useRef<HTMLButtonElement>(null);

  // Barajado por visita, solo tras hidratar (Math.random durante el render rompería la hidratación).
  useEffect(() => {
    let cancelled = false;
    const shuffled = shuffleHeroPool(HERO_ELIGIBLE);
    const prerendered = HERO_INITIAL[0];
    const show = (list: HeroEntry[]) => {
      if (!cancelled && list.length > 0) setHero({ slides: list, index: 0, ready: true });
    };

    if (shuffled.length === 0 || !prerendered || shuffled[0] === prerendered) {
      // La primera ya es la que se ve (o no hay nada que barajar): se sustituye el resto sin cambio visible.
      show(shuffled.length > 0 ? shuffled : HERO_INITIAL);
      return () => { cancelled = true; };
    }

    preloadImage(getHeroVisual(shuffled[0])).then((loaded) => {
      if (loaded) return show(shuffled);
      // Imagen no lista a tiempo: la prerenderizada sigue primera y detrás van las barajadas (sin repetirla).
      show([prerendered, ...shuffled.filter((e) => e !== prerendered)].slice(0, shuffled.length));
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!ready || infoOpen) return; // autoplay en pausa hasta que hay lista barajada y mientras el modal está abierto
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [currentIndex, infoOpen, ready]);

  const handleNext = () => {
    setHero((h) => ({ ...h, index: (h.index + 1) % h.slides.length }));
  };

  const handlePrev = () => {
    setHero((h) => ({ ...h, index: (h.index - 1 + h.slides.length) % h.slides.length }));
  };

  const movie = slides[currentIndex];
  if (!movie) return null; // pool vacío: no se pinta el hero (no debería ocurrir)
  const saga = getSagaById(movie.id);
  const isSaga = Boolean(saga);
  const linkTo = isSaga ? `/saga/${movie.id}` : `/pelicula/${movie.id}`;
  const movieData = getMovieById(movie.id);
  // El título sale siempre de los datos (película o saga): una única fuente de verdad.
  const title = saga?.title ?? movieData?.title ?? "";
  const visual = getHeroVisual(movie);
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
          key={movie.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: dur(0.8) }}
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
              transition={{ delay: dur(0.3), duration: dur(0.5) }}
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
                transition={{ delay: dur(0.15), duration: dur(0.6) }}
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
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setHero((h) => ({ ...h, index: idx }))}
            aria-label={`Ir a la destacada ${idx + 1} de ${slides.length}`}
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

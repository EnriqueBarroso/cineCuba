import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Play, X } from "lucide-react";
import { getMovieById } from "@/data/movies";
import { getSagaById } from "@/data/sagas";
import { formatTime, readProgress, removeProgress, requestAutoplay, type WatchProgress } from "@/lib/watchProgress";

interface Item {
  progress: WatchProgress;
  title: string;
  subtitle?: string;
  image?: string;
  href: string;
}

const toItem = (progress: WatchProgress): Item | null => {
  if (progress.type === "pelicula") {
    const movie = getMovieById(progress.id);
    if (!movie) return null;
    return { progress, title: movie.title, image: movie.poster, href: `/pelicula/${movie.id}` };
  }
  const saga = getSagaById(progress.id);
  const episode = saga?.episodios.find((e) => e.id === progress.episodeId);
  if (!saga || !episode) return null;
  return { progress, title: saga.title, subtitle: episode.titulo, image: saga.poster, href: `/saga/${saga.id}` };
};

/** Lo que está a medias; de cada saga, solo el último episodio visto. */
const readItems = (): Item[] => {
  const seen = new Set<string>();
  return readProgress()
    .map(toItem)
    .filter((item): item is Item => {
      if (!item || seen.has(item.href)) return false;
      seen.add(item.href);
      return true;
    });
};

/** Fila «Seguir viendo» de la portada. No aparece si no hay nada a medias. */
export const ContinueWatching = () => {
  // Vacía en el prerender y en el primer render del cliente; se rellena ya hidratada.
  const [items, setItems] = useState<Item[]>([]);
  useEffect(() => setItems(readItems()), []);

  if (items.length === 0) return null;

  const remove = (item: Item) => {
    // En una saga se quitan todos sus episodios; si no, aparecería el anterior.
    readProgress()
      .filter((p) => p.type === item.progress.type && p.id === item.progress.id)
      .forEach(removeProgress);
    setItems(readItems());
  };

  return (
    <section aria-labelledby="seguir-viendo" className="pt-24 pb-2 lg:pt-28">
      <h2 id="seguir-viendo" className="container px-6 lg:px-12 mb-4 font-serif text-2xl md:text-3xl font-semibold text-foreground">
        Seguir viendo
      </h2>
      <ul className="flex gap-4 overflow-x-auto px-6 lg:px-12 pb-2 scrollbar-hide snap-x" style={{ scrollbarWidth: "none" }}>
        {items.map((item) => {
          const { progress } = item;
          return (
            <li
              key={item.href}
              className="relative flex-none w-[300px] max-w-[85vw] snap-start scroll-ml-6 overflow-hidden rounded-xl border border-white/10 bg-petroleo/50 transition-colors hover:border-turquesa/60"
            >
              <Link to={item.href} onClick={() => requestAutoplay(progress)} className="flex items-center gap-3 pr-11">
                <div className="relative h-24 w-16 shrink-0 bg-secondary">
                  {item.image && <img src={item.image} alt="" className="h-full w-full object-cover" />}
                  <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                    <Play className="h-6 w-6 fill-marfil text-marfil" aria-hidden="true" />
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-foreground">{item.title}</p>
                  {item.subtitle && <p className="truncate text-xs text-muted-foreground">{item.subtitle}</p>}
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatTime(progress.position)} de {formatTime(progress.duration)}
                  </p>
                </div>
              </Link>
              <button
                type="button"
                onClick={() => remove(item)}
                aria-label={`Quitar «${item.title}» de Seguir viendo`}
                className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10" aria-hidden="true">
                <div className="h-full bg-turquesa" style={{ width: `${(progress.position / progress.duration) * 100}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

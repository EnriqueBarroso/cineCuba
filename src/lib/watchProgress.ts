import { currentMovieId } from "@/data/legacyIds";

/**
 * Punto en el que se dejó cada película o episodio, guardado en este dispositivo (localStorage).
 * Lo escribe ResumableVideo y lo lee la fila «Seguir viendo» de la portada.
 */
const STORAGE_KEY = "cinecuba_progress";
const MAX_ENTRIES = 20;

export interface WatchTarget {
  type: "pelicula" | "saga";
  id: string;
  /** Solo en sagas y series. */
  episodeId?: string;
}

export interface WatchProgress extends WatchTarget {
  /** Segundos. */
  position: number;
  duration: number;
  updatedAt: number;
}

const isSame = (a: WatchTarget, b: WatchTarget) =>
  a.type === b.type && a.id === b.id && a.episodeId === b.episodeId;

const isValid = (p: Partial<WatchProgress> | null): p is WatchProgress =>
  !!p &&
  typeof p.id === "string" &&
  (p.type === "pelicula" || p.type === "saga") &&
  Number.isFinite(p.position) &&
  Number.isFinite(p.duration) &&
  Number.isFinite(p.updatedAt);

/** Todo lo que está a medias, lo más reciente primero. */
export const readProgress = (): WatchProgress[] => {
  if (typeof window === "undefined") return [];
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(stored)) return [];
    return stored
      .filter(isValid)
      .map((p) => (p.type === "pelicula" ? { ...p, id: currentMovieId(p.id) } : p))
      .sort((a, b) => b.updatedAt - a.updatedAt);
  } catch {
    return [];
  }
};

const writeProgress = (entries: WatchProgress[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, MAX_ENTRIES)));
  } catch {
    /* Almacenamiento lleno o bloqueado: el vídeo se ve igual, solo que no se recuerda el minuto. */
  }
};

export const getProgress = (target: WatchTarget): WatchProgress | undefined =>
  readProgress().find((p) => isSame(p, target));

export const removeProgress = (target: WatchTarget) =>
  writeProgress(readProgress().filter((p) => !isSame(p, target)));

/** Guarda el punto actual. Recién empezada o en los créditos finales no hay nada que retomar: se borra. */
export const saveProgress = (target: WatchTarget, position: number, duration: number) => {
  if (!Number.isFinite(duration) || duration <= 0) return;
  const justStarted = position < Math.min(30, duration * 0.05);
  const finished = duration - position < Math.min(120, duration * 0.05);
  if (justStarted || finished) return removeProgress(target);
  writeProgress([
    { ...target, position, duration, updatedAt: Date.now() },
    ...readProgress().filter((p) => !isSame(p, target)),
  ]);
};

/** 754 → «12:34»; 4354 → «1:12:34». */
export const formatTime = (seconds: number): string => {
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = String(total % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
};

// Al tocar una tarjeta de «Seguir viendo», el siguiente reproductor de ese título arranca solo (una vez).
let pendingAutoplay: WatchTarget | null = null;

export const requestAutoplay = (target: WatchTarget) => {
  pendingAutoplay = target;
};

export const consumeAutoplay = (target: WatchTarget): boolean => {
  if (!pendingAutoplay || !isSame(pendingAutoplay, target)) return false;
  pendingAutoplay = null;
  return true;
};

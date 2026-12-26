import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { consumeAutoplay, formatTime, getProgress, saveProgress, type WatchTarget } from "@/lib/watchProgress";

const SAVE_EVERY_MS = 5000;
const NOTICE_MS = 8000;

interface ResumableVideoProps {
  target: WatchTarget;
  src: string;
  title: string;
  poster?: string;
}

/**
 * <video> que recuerda por dónde se dejó y lo retoma al volver.
 * Usar con `key` por título o episodio. Solo sirve para archivos directos: en un iframe (YouTube, embed de
 * archive.org) la web no puede saber el minuto.
 */
export const ResumableVideo = ({ target, src, title, poster }: ResumableVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [resumedAt, setResumedAt] = useState<number | null>(null);
  const { type, id, episodeId } = target;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const current: WatchTarget = { type, id, episodeId };
    // Hasta colocar el vídeo en su sitio no se guarda nada: el 0:00 inicial borraría el punto guardado.
    let ready = false;
    let lastSave = 0;
    let lastPosition = 0;
    // Punto pedido al navegador y aún sin confirmar (algún iPhone ignora el salto hasta que se pulsa play).
    let pendingPosition: number | null = null;
    let noticeTimer: ReturnType<typeof setTimeout> | undefined;

    const save = () => {
      // Abrir la ficha sin reproducir no cuenta como verla: solo se guarda si el minuto ha cambiado.
      if (!ready || Math.abs(video.currentTime - lastPosition) < 1) return;
      lastPosition = video.currentTime;
      lastSave = Date.now();
      saveProgress(current, video.currentTime, video.duration);
    };
    const restore = () => {
      if (ready) return;
      const saved = getProgress(current);
      if (saved && saved.position < video.duration) {
        lastPosition = pendingPosition = saved.position;
        video.currentTime = saved.position;
        setResumedAt(saved.position);
      }
      ready = true;
    };
    const onEmptied = () => {
      ready = false; // el navegador ha soltado el vídeo (p. ej. en segundo plano): se recoloca al recargar
    };
    const onTimeUpdate = () => {
      if (!video.paused && Date.now() - lastSave >= SAVE_EVERY_MS) save();
    };
    const onSeeked = () => {
      pendingPosition = null;
      save();
    };
    const onPlaying = () => {
      if (pendingPosition !== null && video.currentTime < 1) video.currentTime = pendingPosition;
      noticeTimer ??= setTimeout(() => setResumedAt(null), NOTICE_MS);
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") save();
      else if (video.error) video.load(); // la conexión se cortó con la app en segundo plano
    };

    // El HTML prerenderizado ya trae el <video>: los metadatos pueden haber llegado antes que este efecto.
    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) restore();
    video.addEventListener("loadedmetadata", restore);
    video.addEventListener("emptied", onEmptied);
    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("pause", save);
    video.addEventListener("seeked", onSeeked);
    video.addEventListener("ended", save);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", save);

    if (consumeAutoplay(current)) {
      video.play().catch(() => {
        /* El navegador no deja arrancar solo: queda en su minuto, a falta de pulsar play. */
      });
    }

    return () => {
      save();
      clearTimeout(noticeTimer);
      video.removeEventListener("loadedmetadata", restore);
      video.removeEventListener("emptied", onEmptied);
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("pause", save);
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("ended", save);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", save);
    };
  }, [type, id, episodeId]);

  const restart = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    setResumedAt(null);
    video.play().catch(() => {});
  };

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        title={title}
        poster={poster}
        controls
        playsInline
        preload="metadata"
        className="w-full h-full bg-black"
      />
      {resumedAt !== null && (
        <div className="absolute top-3 right-3 z-10 flex items-center gap-3 rounded-full bg-black/75 py-1 pl-4 pr-1 text-xs text-white backdrop-blur-sm">
          <span>Sigues en {formatTime(resumedAt)}</span>
          <button
            type="button"
            onClick={restart}
            className="flex min-h-9 items-center gap-1.5 rounded-full bg-white/15 px-3 font-medium transition-colors hover:bg-white/25"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Desde el principio
          </button>
        </div>
      )}
    </>
  );
};

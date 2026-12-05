import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

/**
 * Reproductor a pantalla completa en móvil.
 *
 * El vídeo es un iframe de archive.org: la web no ve el play que se pulsa dentro, y los navegadores
 * solo dejan entrar en pantalla completa tras un toque del usuario. Por eso hay dos vías combinadas:
 *
 * 1. enterFullscreen(): se llama desde el botón «Ver Película». En móviles con Fullscreen API
 *    (Android, iPad) pone el reproductor en pantalla completa real e intenta girarlo a horizontal.
 *    Donde no existe (iPhone) devuelve false y la ficha hace el desplazamiento de siempre.
 * 2. expanded: si el usuario gira el móvil a horizontal con el reproductor a la vista, el reproductor
 *    ocupa toda la pantalla con CSS (funciona también en iPhone). Se puede cerrar con dismiss().
 */

// Móvil en horizontal: pantalla táctil y poca altura (excluye tablets grandes y escritorio).
const MOBILE_LANDSCAPE = "(orientation: landscape) and (max-height: 500px) and (pointer: coarse)";

type FsElement = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };
type FsDocument = Document & {
  webkitFullscreenEnabled?: boolean;
  webkitFullscreenElement?: Element | null;
};
type LockableOrientation = ScreenOrientation & {
  lock?: (orientation: "landscape") => Promise<void>;
  unlock?: () => void;
};

const isTouchDevice = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

const canUseFullscreen = () => {
  if (typeof document === "undefined") return false;
  const doc = document as FsDocument;
  return Boolean(doc.fullscreenEnabled || doc.webkitFullscreenEnabled);
};

export function useMobilePlayer(placeholderRef: RefObject<HTMLElement>, boxRef: RefObject<HTMLElement>) {
  const [isLandscape, setIsLandscape] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [expandOnRotate, setExpandOnRotate] = useState(false);
  // Visibilidad del reproductor medida en vertical (al girar, el diseño ya ha cambiado).
  const visibleInPortrait = useRef(false);

  // ¿Se ve el reproductor? Solo se anota mientras el móvil está en vertical.
  useEffect(() => {
    const el = placeholderRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!window.matchMedia(MOBILE_LANDSCAPE).matches) {
          visibleInPortrait.current = entry.intersectionRatio >= 0.4;
        }
      },
      { threshold: [0, 0.4, 0.7, 1] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [placeholderRef]);

  // Cambios de orientación.
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_LANDSCAPE);
    const update = () => {
      setIsLandscape(mq.matches);
      if (mq.matches) {
        setExpandOnRotate(visibleInPortrait.current);
      } else {
        setExpandOnRotate(false);
        setDismissed(false);
      }
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const expanded = isLandscape && expandOnRotate && !dismissed;

  // Sin scroll de fondo mientras el reproductor ocupa la pantalla.
  useEffect(() => {
    if (!expanded) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [expanded]);

  // Al salir de la pantalla completa real, se suelta el bloqueo de orientación.
  useEffect(() => {
    const onChange = () => {
      const doc = document as FsDocument;
      if (!doc.fullscreenElement && !doc.webkitFullscreenElement) {
        (screen.orientation as LockableOrientation | undefined)?.unlock?.();
      }
    };
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);
    };
  }, []);

  /** Debe llamarse dentro del clic. Devuelve false si no se pudo (escritorio, iPhone): usar el desplazamiento normal. */
  const enterFullscreen = useCallback((): boolean => {
    const box = boxRef.current as FsElement | null;
    if (!box || !isTouchDevice() || !canUseFullscreen()) return false;

    // Al salir de la pantalla completa, que el reproductor quede a la vista.
    placeholderRef.current?.scrollIntoView({ block: "center" });

    const request = box.requestFullscreen
      ? box.requestFullscreen({ navigationUI: "hide" })
      : box.webkitRequestFullscreen?.();

    Promise.resolve(request)
      .then(() => (screen.orientation as LockableOrientation | undefined)?.lock?.("landscape"))
      .catch(() => {
        /* Sin permiso para girar o para la pantalla completa: el vídeo sigue en la página. */
      });
    return true;
  }, [boxRef, placeholderRef]);

  const dismiss = useCallback(() => setDismissed(true), []);

  return { expanded, enterFullscreen, dismiss };
}

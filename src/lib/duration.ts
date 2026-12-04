/**
 * Convierte una duración a ISO 8601 (para el JSON-LD de schema.org).
 *
 * Acepta un número de minutos o un texto: "101 min", "1h 30min", "1 h 30 min", "2h", "90'".
 * Devuelve `undefined` si no la entiende o no es positiva: en ese caso NO se debe emitir `duration`.
 *
 *   isoDuration("101 min") → "PT1H41M"      isoDuration("60 min") → "PT1H"
 *   isoDuration(45)        → "PT45M"        isoDuration("n/d")    → undefined
 */
export const isoDuration = (value: string | number | null | undefined): string | undefined => {
  let minutes: number | undefined;

  if (typeof value === "number") {
    minutes = value;
  } else if (typeof value === "string") {
    const text = value.trim().toLowerCase();
    const hm = text.match(/^(\d+)\s*h(?:oras?)?\s*(?:(\d+)\s*(?:min|m|')?)?$/);
    const m = text.match(/^(\d+)\s*(?:min(?:utos?)?|m|')?$/);
    if (hm) minutes = Number(hm[1]) * 60 + Number(hm[2] ?? 0);
    else if (m) minutes = Number(m[1]);
  }

  if (minutes === undefined || !Number.isFinite(minutes) || minutes <= 0 || !Number.isInteger(minutes)) return undefined;

  const h = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return `PT${h ? `${h}H` : ""}${rest ? `${rest}M` : ""}`;
};

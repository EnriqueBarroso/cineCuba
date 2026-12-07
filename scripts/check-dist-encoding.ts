/**
 * Control de codificación del build: busca U+FFFD (carácter de sustitución) en dist/.
 *
 * Se ejecuta al final de `npm run build`. Un U+FFFD en el HTML casi siempre es un error de codificación:
 * el caso conocido es el byte 0x00 que React 18.3.1 deja al final de un bloque de 2048 bytes y que jsdom
 * convierte en U+FFFD dentro de los atributos (ver onPageRendered en vite.config.ts, que ya los elimina).
 *
 * - Falla (código 1) si encuentra alguno que no venga de la fuente.
 * - Si el mismo U+FFFD, con el mismo contexto, está escrito en src/data, se considera legítimo: avisa y no falla.
 * - ENCODING_CHECK=warn: informa de todo, pero nunca rompe el build (para un despliegue urgente).
 *
 * Uso: tsx scripts/check-dist-encoding.ts [directorio]   (por defecto, dist)
 */
import { readdirSync, readFileSync, statSync, existsSync } from "fs";
import { resolve, dirname, join, relative, extname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const DIST = resolve(ROOT, process.argv[2] ?? "dist");
const SOURCE = resolve(ROOT, "src/data");
const FFFD = "�";
const CHECKED_EXTENSIONS = new Set([".html", ".json", ".xml"]);
const SOURCE_EXTENSIONS = new Set([".ts", ".tsx", ".json"]);
/** Caracteres de contexto a cada lado que deben coincidir con la fuente para darlo por legítimo. */
const MATCH_CONTEXT = 6;
const WARN_ONLY = process.env.ENCODING_CHECK === "warn";

function walk(dir: string, extensions: Set<string>): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return walk(path, extensions);
    return extensions.has(extname(name).toLowerCase()) ? [path] : [];
  });
}

/** Posiciones de cada U+FFFD en un texto. */
function positions(text: string): number[] {
  const out: number[] = [];
  for (let i = text.indexOf(FFFD); i !== -1; i = text.indexOf(FFFD, i + 1)) out.push(i);
  return out;
}

const around = (text: string, i: number, n: number) => [text.slice(Math.max(0, i - n), i), text.slice(i + 1, i + 1 + n)];

if (!existsSync(DIST)) {
  console.error(`✗ check-dist-encoding: no existe ${DIST}`);
  process.exit(1);
}

// U+FFFD escritos a propósito en los datos: su contexto (antes, después) los identifica en el HTML.
const sourceContexts = walk(SOURCE, SOURCE_EXTENSIONS).flatMap((file) => {
  const text = readFileSync(file, "utf8");
  return positions(text).map((i) => around(text, i, MATCH_CONTEXT));
});
const isFromSource = (text: string, i: number) => {
  const [before, after] = around(text, i, MATCH_CONTEXT);
  return sourceContexts.some(([b, a]) => b === before && a === after);
};

const files = walk(DIST, CHECKED_EXTENSIONS);
const problems: string[] = [];
const legit: string[] = [];

for (const file of files) {
  const text = readFileSync(file, "utf8");
  for (const i of positions(text)) {
    const [before, after] = around(text, i, 40);
    const line = `  - ${relative(DIST, file).replace(/\\/g, "/")}: …${before}${FFFD}${after}…`;
    (isFromSource(text, i) ? legit : problems).push(line);
  }
}

if (legit.length) {
  console.warn(`⚠ check-dist-encoding: ${legit.length} U+FFFD que también está en src/data (se acepta):\n${legit.join("\n")}`);
}
if (problems.length) {
  const header = `${WARN_ONLY ? "⚠" : "✗"} check-dist-encoding: ${problems.length} U+FFFD en ${DIST} que no vienen de src/data:`;
  console.error(`${header}\n${problems.join("\n")}`);
  if (WARN_ONLY) {
    console.warn("  ENCODING_CHECK=warn: el build continúa.");
  } else {
    console.error("  Revisa la codificación (o usa ENCODING_CHECK=warn para desplegar igualmente).");
    process.exit(1);
  }
} else {
  console.log(`✓ check-dist-encoding: ${files.length} archivos revisados, sin U+FFFD inesperados.`);
}

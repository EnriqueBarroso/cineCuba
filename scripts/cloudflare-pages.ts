/**
 * Adapta dist/ a Cloudflare Pages: genera dist/_redirects y dist/_headers a partir de vercel.json.
 *
 * Solo lo ejecuta `npm run build:cloudflare`; el build de Vercel (`npm run build`) no cambia. vercel.json sigue
 * siendo el único sitio donde se añaden redirecciones. Si allí aparece algo que este script no sabe traducir,
 * falla en lugar de perderlo en silencio.
 *
 * Uso: tsx scripts/cloudflare-pages.ts [directorio]   (por defecto, dist)
 */
import { existsSync, readFileSync, writeFileSync } from "fs";
import { resolve, dirname, join } from "path";
import { fileURLToPath } from "url";

interface VercelConfig {
  cleanUrls?: boolean;
  trailingSlash?: boolean;
  redirects?: { source: string; destination: string; statusCode?: number }[];
  headers?: { source: string; headers: { key: string; value: string }[] }[];
}

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = resolve(ROOT, process.argv[2] ?? "dist");
/** Claves de vercel.json que ya cubre este script o el comportamiento por defecto de Pages (URLs sin .html ni barra final). */
const KNOWN_KEYS = new Set(["$schema", "cleanUrls", "trailingSlash", "redirects", "headers"]);
const ASSETS = "/assets/*";

function fail(message: string): never {
  console.error(`✗ cloudflare-pages: ${message}`);
  process.exit(1);
}

if (!existsSync(join(DIST, "404.html"))) fail(`falta ${join(DIST, "404.html")}: sin él, Pages responde 200 con la portada en URLs inexistentes.`);

// Las variables VITE_ se incrustan al compilar: si faltan, la web se publica bien pero sin login ni favoritos.
if (process.env.CF_PAGES) {
  const missing = ["VITE_SUPABASE_URL", "VITE_SUPABASE_PUBLISHABLE_KEY"].filter((name) => !process.env[name]);
  if (missing.length) fail(`faltan variables de entorno en Cloudflare Pages: ${missing.join(", ")}`);
}

const config: VercelConfig = JSON.parse(readFileSync(join(ROOT, "vercel.json"), "utf-8"));

const unknown = Object.keys(config).filter((key) => !KNOWN_KEYS.has(key));
if (unknown.length) fail(`vercel.json usa opciones sin traducir a Cloudflare: ${unknown.join(", ")}`);
if (config.cleanUrls !== true || config.trailingSlash !== false) fail("Pages equivale a cleanUrls: true y trailingSlash: false; vercel.json ya no usa esos valores.");

const redirects = (config.redirects ?? []).flatMap(({ source, destination, statusCode, ...rest }) => {
  if (Object.keys(rest).length || !statusCode || !/^\/[\w/-]+$/.test(source) || /\s/.test(destination)) {
    fail(`redirección sin traducir: ${JSON.stringify({ source, destination, statusCode, ...rest })}`);
  }
  // Vercel quita la barra final antes de comparar; Pages compara la ruta exacta, así que hacen falta las dos.
  return [`${source} ${destination} ${statusCode}`, `${source}/ ${destination} ${statusCode}`];
});

const headers = (config.headers ?? []).map(({ source, headers: list, ...rest }) => {
  const path = source.replace(/\(\.\*\)$/, "*");
  if (Object.keys(rest).length || !/^\/[\w/-]*\*?$/.test(path)) fail(`cabecera sin traducir: ${source}`);
  return { path, lines: list.map(({ key, value }) => `${key}: ${value}`) };
});
if (!headers.some(({ path }) => path === ASSETS)) {
  headers.push({ path: ASSETS, lines: ["Cache-Control: public, max-age=31536000, immutable"] });
}
// La copia en pages.dev no debe competir en Google con cine-cubano.com.
for (const host of ["https://:project.pages.dev", "https://:version.:project.pages.dev"]) {
  headers.push({ path: `${host}/*`, lines: ["X-Robots-Tag: noindex"] });
}

writeFileSync(join(DIST, "_redirects"), redirects.join("\n") + "\n");
writeFileSync(join(DIST, "_headers"), headers.map(({ path, lines }) => [path, ...lines.map((l) => `  ${l}`)].join("\n")).join("\n\n") + "\n");
console.log(`✓ cloudflare-pages: ${redirects.length} redirecciones y ${headers.length} reglas de cabeceras en ${DIST}`);

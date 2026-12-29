/**
 * Comprueba una copia publicada de la web antes de mandarle tráfico (p. ej. la de pages.dev).
 *
 * - Todas las URLs del sitemap: 200 directo, HTML y canonical a cine-cubano.com.
 * - Las redirecciones de vercel.json, con y sin barra final; URLs con .html y con barra final; y el 404.
 * - La caché larga de /assets/, los archivos JSON/HTML sueltos y el noindex, que solo debe estar en pages.dev.
 *
 * Uso: npx tsx scripts/check-site.ts https://PROYECTO.pages.dev
 */
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const SITE = "https://cine-cubano.com";
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const base = process.argv[2]?.replace(/\/$/, "");
if (!base) {
  console.error("Uso: npx tsx scripts/check-site.ts https://PROYECTO.pages.dev");
  process.exit(1);
}

const errors: string[] = [];
const expect = (ok: boolean, message: string) => {
  if (!ok) errors.push(message);
};
const get = (path: string) => fetch(base + path, { redirect: "manual" });
const target = (res: Response) => {
  const url = new URL(res.headers.get("location") ?? "/sin-location", base);
  return url.pathname;
};

const sitemap = await (await get("/sitemap.xml")).text();
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url.replace(SITE, "") || "/");
expect(paths.length > 400, `el sitemap solo tiene ${paths.length} URLs`);

const queue = [...paths];
await Promise.all(
  Array.from({ length: 10 }, async () => {
    for (let path = queue.shift(); path; path = queue.shift()) {
      const res = await get(path);
      const html = await res.text();
      const canonical = html.match(/<link[^>]*rel="canonical"[^>]*>/)?.[0].match(/href="([^"]+)"/)?.[1];
      expect(res.status === 200, `${path}: responde ${res.status}`);
      expect(canonical?.replace(/\/$/, "") === (SITE + path).replace(/\/$/, ""), `${path}: canonical ${canonical}`);
    }
  }),
);

const { redirects } = JSON.parse(readFileSync(resolve(ROOT, "vercel.json"), "utf-8")) as {
  redirects: { source: string; destination: string }[];
};
for (const { source, destination } of redirects) {
  for (const path of [source, `${source}/`]) {
    const res = await get(path);
    expect([301, 308].includes(res.status) && [destination, source].includes(target(res)), `${path}: ${res.status} → ${target(res)}`);
  }
  expect((await get(destination)).status === 200, `${destination}: el destino de la redirección no responde 200`);
}

const sample = paths.find((path) => path.startsWith("/pelicula/")) ?? "/peliculas";
for (const path of [`${sample}/`, `${sample}.html`]) {
  const res = await get(path);
  expect([301, 308].includes(res.status) && target(res) === sample, `${path}: ${res.status} → ${target(res)}`);
}

const missing = await get("/pelicula/no-existe-esta-pelicula");
expect(missing.status === 404 && (await missing.text()).includes("Página no encontrada"), `URL inexistente: responde ${missing.status}`);

for (const path of ["/favoritos", "/sugerir", "/admin", "/catalogo-busqueda", "/data/social-catalog.json", "/robots.txt"]) {
  expect((await get(path)).status === 200, `${path}: no responde 200`);
}

const home = await get("/");
const asset = (await home.text()).match(/\/assets\/[^"']+\.js/)?.[0];
const cache = asset ? (await get(asset)).headers.get("cache-control") : null;
expect(!!cache?.includes("immutable"), `${asset}: cache-control ${cache}`);

const noindex = !!home.headers.get("x-robots-tag")?.includes("noindex");
const isPagesDev = new URL(base).hostname.endsWith(".pages.dev");
expect(noindex === isPagesDev, `x-robots-tag noindex: ${noindex}, y en ${base} debería ser ${isPagesDev}`);

if (errors.length) {
  console.error(`✗ check-site: ${errors.length} problemas en ${base}\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log(`✓ check-site: ${paths.length} URLs del sitemap, ${redirects.length} redirecciones, 404, caché y noindex correctos en ${base}`);

/**
 * LISTA CURADA DE DESTACADAS DEL HERO (portada)
 *
 * Para añadir una destacada basta con añadir un objeto a HERO_POOL con su imagen apaisada
 * (guárdala en src/assets/hero/ y expórtala en src/assets/hero/index.ts).
 * No hace falta tocar nada más: el barajado por visita la incluye sola.
 *
 * Una entrada solo entra en la rotación si tiene `description` y `badge` (no vacíos)
 * y su `id` existe como película o saga. Si no tiene `image`, el hero usa el póster.
 *
 * Los títulos no se escriben aquí: salen siempre de los datos (película o saga).
 */
import { getMovieById } from "@/data/movies";
import { getSagaById } from "@/data/sagas";
import {
  heroMemorias,
  heroLucia,
  heroVampiros,
  heroFresa,
  heroHabana,
  heroConducta,
  heroJuanDeLosMuertosEscena,
  heroElpidio,
  heroAlgoMasQueSonar,
  heroNicanor,
  heroDoceSillas,
  heroMuerteBurocrata,
  heroAventurasJuanQuinQuin,
  heroPrimeraCargaAlMachete,
  heroElBrigadista,
  heroSobrevivientes,
  heroSuiteHabana,
  heroVivaCuba,
  heroBoletoAlParaiso,
  heroInocencia,
  heroElMundoDeNelsito,
} from "@/assets/hero";

export interface HeroEntry {
  id: string;
  year: string;
  director: string;
  description: string;
  badge: string;
  // Imagen de escena panorámica (opcional). Si no existe, se usa el póster como fallback.
  image?: string;
  /**
   * Punto de enfoque horizontal de la imagen, en % (0 = borde izquierdo, 50 = centro, por defecto).
   * Sirve sobre todo en el móvil, donde la imagen se recorta en vertical: si el protagonista
   * está a la izquierda, un valor como 25 evita que se corte.
   */
  focusX?: number;
}

export const HERO_CONFIG = {
  /** Nº de destacadas que muestra el carrusel en cada visita. */
  count: 8,
} as const;

export const HERO_POOL: HeroEntry[] = [
  {
    id: "memorias-subdesarrollo",
    year: "1968",
    director: "Tomás Gutiérrez Alea",
    image: heroMemorias,
    description: "La obra maestra del cine cubano. Un intelectual burgués intenta encontrar su lugar en una sociedad en plena revolución.",
    badge: "Clásico Imprescindible"
  },
  {
    id: "lucia-1968",
    year: "1968",
    director: "Humberto Solás",
    image: heroLucia,
    description: "Tres mujeres, tres épocas, un mismo nombre. Una epopeya visual sobre la identidad femenina en la historia de Cuba.",
    badge: "Drama Histórico"
  },
  {
    id: "vampiros-habana",
    year: "1985",
    director: "Juan Padrón",
    image: heroVampiros,
    description: "Un científico vampiro ha creado una fórmula para resistir el sol. Mafias de Chicago y Europa luchan por el control en esta comedia de culto.",
    badge: "Animación de Culto"
  },
  {
    id: "fresa-chocolate-1993",
    year: "1993",
    director: "T. G. Alea & J. C. Tabío",
    image: heroFresa,
    description: "La amistad improbable entre un joven comunista y un artista homosexual que desafió los prejuicios de una época.",
    badge: "Nominada al Oscar"
  },
  {
    id: "habana-blues",
    year: "2005",
    director: "Benito Zambrano",
    image: heroHabana,
    description: "Música, dilemas y despedidas. Dos jóvenes músicos intentan triunfar sin perder su esencia en la Cuba de los 2000.",
    badge: "Musical / Drama"
  },
  {
    id: "conducta-2014",
    year: "2014",
    director: "Ernesto Daranas",
    image: heroConducta,
    description: "Chala, un niño de 11 años, y Carmela, su maestra, enfrentan juntos los desafíos de un sistema educativo rígido y una vida dura.",
    badge: "Cine Contemporáneo"
  },
  {
    id: "juan-de-los-muertos",
    year: "2011",
    director: "Alejandro Brugués",
    image: heroJuanDeLosMuertosEscena,
    description: "El primer zombie movie cubano. Juan y sus amigos sobreviven al apocalipsis de los no-muertos en La Habana con humor negro y mucha inventiva.",
    badge: "Terror / Comedia"
  },
  {
    id: "algo-mas-que-sonar",
    year: "1985",
    director: "Eduardo Moya",
    image: heroAlgoMasQueSonar,
    description: "La serie que marcó a una generación. Cuatro jóvenes cadetes viven sus sueños, amores y la dura realidad de la guerra de Angola.",
    badge: "Serie Clásica"
  },
  {
    id: "nicanor-odonnell",
    year: "2004 — 2019",
    director: "Eduardo del Llano",
    image: heroNicanor,
    description: "15 cortometrajes sobre Nicanor O'Donnell, el intelectual habanero más irreverente del cine cubano independiente. Con Luis Alberto García.",
    badge: "Saga de Cortos"
  },
  {
    id: "elpidio-valdes-film",
    year: "1979",
    director: "Juan Padrón",
    image: heroElpidio,
    description: "El coronel mambí más querido de Cuba lucha por la independencia contra el ejército español y el general Resoplez.",
    badge: "Animación Clásica"
  },
  // === Ampliación del carrusel (dic 2026) ===
  {
    id: "doce-sillas",
    year: "1962",
    director: "Tomás Gutiérrez Alea",
    image: heroDoceSillas,
    focusX: 35,
    description: "Un aristócrata y su antiguo chófer buscan una fortuna escondida en una de doce sillas. Una aventura llena de enredos.",
    badge: "Comedia Clásica"
  },
  {
    id: "muerte-burocrata",
    year: "1966",
    director: "Tomás Gutiérrez Alea",
    image: heroMuerteBurocrata,
    description: "Recuperar el carné laboral de su tío recién enterrado parece sencillo. Hasta que la burocracia convierte todo en una pesadilla.",
    badge: "Comedia Negra"
  },
  {
    id: "aventuras-juan-quin-quin",
    year: "1967",
    director: "Julio García Espinosa",
    image: heroAventurasJuanQuinQuin,
    description: "Juan Quin Quín pasa de una aventura a otra entre huidas, combates y situaciones disparatadas. Acción y humor a ritmo de cine popular.",
    badge: "Aventura Clásica"
  },
  {
    id: "primera-carga-al-machete",
    year: "1969",
    director: "Manuel Octavio Gómez",
    image: heroPrimeraCargaAlMachete,
    description: "La lucha independentista cubana llega a la pantalla con una puesta en escena cruda y una mirada casi documental.",
    badge: "Drama Histórico"
  },
  {
    id: "el-brigadista",
    year: "1977",
    director: "Octavio Cortázar",
    image: heroElBrigadista,
    focusX: 38,
    description: "En 1961, un joven alfabetizador llega a una zona rural para enseñar a leer en plena amenaza de bandas armadas.",
    badge: "Drama Social"
  },
  {
    id: "sobrevivientes",
    year: "1979",
    director: "Tomás Gutiérrez Alea",
    image: heroSobrevivientes,
    description: "Una familia burguesa decide encerrarse para sobrevivir a los cambios políticos. El aislamiento acabará transformándolo todo.",
    badge: "Sátira Social"
  },
  {
    id: "suite-habana-2003",
    year: "2003",
    director: "Fernando Pérez",
    image: heroSuiteHabana,
    focusX: 15,
    description: "Un día en La Habana contado a través de sus habitantes. Historias silenciosas, sueños y realidades de una ciudad llena de contrastes.",
    badge: "Documental Urbano"
  },
  {
    id: "viva-cuba",
    year: "2005",
    director: "Juan Carlos Cremata",
    image: heroVivaCuba,
    focusX: 42,
    description: "Malú y Jorgito, amigos inseparables, se escapan para impedir que la madre de Malú se la lleve de Cuba.",
    badge: "Aventura Familiar"
  },
  {
    id: "boleto-al-paraiso",
    year: "2010",
    director: "Gerardo Chijona",
    image: heroBoletoAlParaiso,
    focusX: 30,
    description: "Basada en hechos reales: en 1993, unos jóvenes rockeros buscan refugio en un sanatorio a un precio terrible.",
    badge: "Drama Juvenil"
  },
  {
    id: "inocencia",
    year: "2018",
    director: "Alejandro Gil",
    image: heroInocencia,
    description: "La historia de los ocho estudiantes de Medicina fusilados en 1871. Una película sobre la memoria, la injusticia y la dignidad.",
    badge: "Drama Histórico"
  },
  {
    id: "el-mundo-de-nelsito-2022",
    year: "2022",
    director: "Fernando Pérez",
    image: heroElMundoDeNelsito,
    description: "Nelsito, un adolescente con autismo, se escapa de casa y su imaginación transforma a cada persona que encuentra.",
    badge: "Comedia Dramática"
  },
];

/** Entradas aptas para el hero: con texto completo y con película o saga existente. */
export const HERO_ELIGIBLE: HeroEntry[] = HERO_POOL.filter(
  (e) =>
    e.description.trim() !== "" &&
    e.badge.trim() !== "" &&
    Boolean(getSagaById(e.id) || getMovieById(e.id))
);

/**
 * Lista del PRERENDER (y del primer render del cliente): las primeras `count` entradas aptas, en su orden.
 * Es determinista a propósito: servidor y cliente deben pintar exactamente lo mismo para no provocar
 * errores de hidratación, y el HTML de "/" conserva imagen y texto de una película (LCP, SEO y usuarios sin JS).
 */
export const HERO_INITIAL: HeroEntry[] = HERO_ELIGIBLE.slice(0, HERO_CONFIG.count);

/**
 * Elige `count` entradas al azar de `pool` (Fisher–Yates con Math.random). No modifica el original.
 * Solo debe llamarse en el cliente, tras hidratar (en un useEffect): usar Math.random durante el render
 * rompería la hidratación. Si el pool tiene menos de `count` entradas, las devuelve todas barajadas.
 */
export function shuffleHeroPool<T>(pool: readonly T[], count: number = HERO_CONFIG.count): T[] {
  const arr = pool.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, count);
}

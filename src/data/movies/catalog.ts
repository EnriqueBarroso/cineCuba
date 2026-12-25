/**
 * CATÁLOGO DE PELÍCULAS DEL CINE CUBANO
 * Archivo: src/data/movies/catalog.ts
 */

import type { Movie } from './types';

// === IMPORTACIÓN CENTRALIZADA DE POSTERS ===
// Gracias al archivo index.ts, ahora importamos todo de una sola vez.
import {
  // 60s
  posterLucia, posterBurocrata, poster12Sillas, posterJuanQuinQuin, posterMemoriasSub, posterSoyCuba, posterHistoriasRevolucion, posterPrimeraCargaMachete, posterElHuesped, posterPapelesSonPapeles, posterElJovenRebelde,
  // 70s
  posterMaisinicu, posterDeCiertaManera, posterUltimaCena, posterRetratoTeresa, posterNoHaySabadoSinSol, posterMaluala, posterAquellaLargaNoche, posterPattyCandela, posterRancheador, posterMella, posterPeleaCubanaDemonios, posterDiasDelAgua, posterLargaDistancia, posterKangamba, poster7DiasEnLaHabana, posterElSonador, posterSobrevivientes, posterBrigadista, posterElpidioValdes, posterLaTierraYElCielo,
  // 80s
  posterBajoPresion, posterCecilia, posterAmada, posterHombreExito, posterLosPajaros, posterSePermuta, posterVampirosHabana, posterMasVampiros, posterMadrigal, posterElSigloDeLasLuces, posterElRegreso, posterElTecho, posterPolvoRojo, posterPorQueLloranMisAmigas, posterAmorEnCampoMinado, posterTiempoDeAmar, posterDeTalPedroTalAstilla, posterPlacido, posterCabinda, posterBaragua, posterUnDiaEnElSolar, posterLaDecision, posterClubHabana, posterCuartetoDeLaHabana, posterLaNocheDeLosInocentes, posterOperacionFangio, posterVinci, posterCumbite, posterOmerta, posterElOtroFrancisco, posterAcorazado, posterManana, posterUnDiaDeNoviembre,posterLasNochesDeConstantinopla, posterEnTresYDos, posterNoviaDavid, posterClandestinos, posterPlaff, posterBellaAlhambra, posterPapelesSecundarios, posterPatakin, posterGallego, posterInutilMuerteSocioManolo, posterCartasDelParque, posterUnaCasaColonial, posterLaVidaEnRosa, posterHabanera, posterCapablanca, posterHastaCiertoPunto,
  // 90s
  posterDerechoDeAsilo, posterReinaYRey, posterMambi, posterAdorablesMentiras, posterMariaAntonia, posterCaravana, posterAlicia, posterFresa, posterMadagascar, posterElefanteBicicleta, posterGuantanamera, posterAzucarAmarga, posterBambola, posterAmorVertical, posterZafiros, posterLaVidaEsSilbar, posterAmanda, posterKleinesTropicana, posterHelloHemingway, posterParaisoEstrellas, posterQuieremeYVeras, posterGuardafronteras, posterElBautizo,
  // 2000s
  posterListaEspera, posterAntesAnochezca, posterPataNegra, posterNada, posterVideoDeFamilia, posterHacerseSueco, posterMielOshun, posterEntreCiclones, posterSuite, posterAunqueEstesLejos, posterVientosHabana, posterHabanaEva, posterTresVecesDos, posterPerfectoAmor, posterBailandoCha, posterVivaCuba, posterBarrioCuba, poster90Millas, posterFrutas, posterReyHabana, posterHabanaBlues, posterElBenny, posterPaginasMauricio, posterPersonalBelongings, posterElEdenPerdido, posterCaminoEden, posterCuernoAbundancia, posterCercania, posterChe, posterCheArgentino, posterDiosesRotos,
  // 2010s
  posterYuli, posterEsteban, posterMelaza, posterLaMirada, posterYaNoEsAntes, posterInsumisas, posterUltimosDias, posterVuelosProhibidos, posterMarti, posterMemoria, posterChala, posterJuanDeLosMuertos, posterHabanastation, posterSergioSerguei, posterInocencia,
  posterJuliette,
  posterRosaLaChina,
  posterEnfinElMar,
  posterHormigas,
  posterUnaRosaDeFrancia,
  posterCiudadEnRojo,
  posterElPremioFlaco,
  posterCuandoLaVerdadDespierta,
  posterLaAnunciacion,
  posterAfinidades,
  posterBoletoAlParaiso,
  posterCasaVieja,
  posterSeVende,
  posterChamaco,
  posterLisanka,
  posterMolinaFeroz,
  posterExtravios,
  posterFabula,
  posterPenumbras,
  posterPablo,
  posterSumbe,
  posterEsther,
  posterLaPeliculaDeAna,
  posterBoccacherias,
  posterVirgilio,
  posterContigoPanyCebolla,
  posterFatima,
  posterLaParedDeLasPalabras,
  posterOmega3,
  posterVestidoDeNovia,
  posterElAcompanante,
  posterRegresoAItaca,
  posterViva,
  posterCubaLibre,
  // 2020s
  posterElMundoDeNelsito,
  posterElMayor
} from '@/assets/posters';

// === IMPORTS HERO (Backdrops) ===
import {
  heroMemorias,
  heroElpidio,
  heroVampiros,
  heroFresa,
  heroHabana,
  heroJuan
} from '@/assets/hero';
import { shareDirector } from "@/lib/directors";

// ══════════════════════════════════════
// DÉCADA DE 1960s
// ══════════════════════════════════════

const movies1960s: Movie[] = [
  {
    id: "el-bautizo-1968",
    addedAt: "2026-11-03",
    title: "El bautizo",
    year: 1968,
    director: "Roberto Fandiño",
    poster: posterElBautizo,
    duration: "101 min",
    genre: ["Comedia"],
    synopsis: "Una familia de un pueblo cubano prepara el bautizo de un bebé e invita a parientes, amigos y vecinos. La celebración se convierte en el escenario de una serie de situaciones enredadas.",
    videoUrl: "https://archive.org/download/pelicula-cubana-el-bautizo/Pel%C3%ADcula%20cubana%20EL%20BAUTIZO.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Enrique Almirante", role: "" },
      { name: "Tete Blanco", role: "" },
      { name: "Manela Bustamante", role: "Cuca" },
      { name: "Asenet Rodríguez", role: "" }
    ],
    notes: "País: Cuba. Dirección de Roberto Fandiño. Año: 1968 según TMDB (estreno el 16 de agosto de 1968); datos de producción por verificar."
  },
  {
    id: "el-huesped",
    addedAt: "2026-10-31",
    title: "El huésped",
    year: 1966, // Wikipedia/ENDAC la sitúan en 1967
    director: "Eduardo Manet",
    poster: posterElHuesped,
    duration: "68 min",
    genre: ["Drama", "Romance"],
    synopsis: "Melodrama sobre una familia acomodada de provincias en los primeros años de la Revolución. La hija se enamora de un hombre que en realidad busca su dinero para poder salir de la isla. La película retrata, de paso, la incertidumbre de la aristocracia local en aquel momento.",
    videoUrl: "https://archive.org/download/el-huesped-pelicula-193-ano-1966.-raquel-revuelta-enrique-almirante-luisa-maria-guell/El%20hu%C3%A9sped%2C%20Pel%C3%ADcula%20%23193%20A%C3%B1o%201966.%20Raquel%20Revuelta%2C%20Enrique%20Almirante%2C%20Luisa%20Mar%C3%ADa%20G%C3%BCell.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Raquel Revuelta", role: "" },
      { name: "Enrique Almirante", role: "" },
      { name: "Luisa María Güell", role: "" }
    ],
    notes: "País: Cuba. Rodada en Gibara. Dirección de Eduardo Manet. Fue prohibida en Cuba por 'carecer de mensaje revolucionario'; se proyectó en Miami en 2015 y, según El Nuevo Herald, se emitió en la televisión cubana en 2013."
  },
  {
    id: "papeles-son-papeles-1966",
    addedAt: "2026-12-18",
    title: "Papeles son papeles",
    year: 1966,
    director: "Fausto Canel",
    poster: posterPapelesSonPapeles,
    duration: "90 min",
    genre: ["Comedia", "Sátira"],
    synopsis: "La Habana, 1960. Mientras el país cambia a toda velocidad, cuatro burgueses deciden sacar partido de la nueva situación con un negocio turbio: traficar con dólares y facilitar la salida a quienes quieren abandonar Cuba. Una comedia sobre el oportunismo en los primeros años de la Revolución.",
    videoUrl: "https://archive.org/download/papeles-son-papeles-pelicula-105-ano-1966.-reynaldo-miravalles-sergio-corrieri-rene-de-la-cruz/Papeles%20son%20papeles%20Pel%C3%ADcula%20%23105%20A%C3%B1o%201966.%20Reynaldo%20Miravalles%2C%20Sergio%20Corrieri%2C%20Ren%C3%A9%20de%20la%20Cruz.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Reinaldo Miravalles", role: "" },
      { name: "Sergio Corrieri", role: "" },
      { name: "Lillian Llerena", role: "" },
      { name: "Elio Martín", role: "" },
      { name: "Manuel Pereiro", role: "" },
      { name: "René de la Cruz", role: "" },
      { name: "Carlos Ruiz de la Tejera", role: "" },
      { name: "Olga Navarro", role: "" },
      { name: "Salvador Wood", role: "" },
      { name: "Ugo Ulive", role: "" }
    ],
    notes: "País: Cuba. Producción: ICAIC. Guion: Gloria Parrado y Fausto Canel, sobre una idea de Tomás Gutiérrez Alea. Fotografía: Jorge Haydú (blanco y negro). Música: Leo Brouwer. Edición: Carlos Menéndez. Cartel: Alfredo J. González Rostgaard."
  },
  {
    id: "historias-de-la-revolucion",
    addedAt: "2026-10-29",
    title: "Historias de la Revolución",
    year: 1960,
    director: "Tomás Gutiérrez Alea",
    poster: posterHistoriasRevolucion,
    duration: "81 min",
    genre: ["Drama", "Histórico", "Bélico"],
    synopsis: "Largometraje en tres episodios sobre la lucha contra la dictadura de Fulgencio Batista: la resistencia clandestina en La Habana («El herido»), la guerrilla en la Sierra Maestra («Rebeldes») y la toma de Santa Clara por el Ejército Rebelde («La batalla de Santa Clara»). Primer largometraje de ficción del ICAIC y primer largo de Tomás Gutiérrez Alea, retrata los episodios más recientes de la insurrección que precedió al triunfo de enero de 1959.",
    videoUrl: "https://archive.org/download/historias-de-la-revolucion-1960/Historias_de_la_Revolucion_1960.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de Moscú", year: 1961, category: "Premio de la Unión de Escritores de la URSS" },
      { name: "Festival de Melbourne", year: 1962, category: "Premio especial" }
    ],
    cast: [
      { name: "Lilian Llerena", role: "" },
      { name: "Miriam Gómez", role: "" },
      { name: "Calixto Marrero", role: "" },
      { name: "Pascual Zamora", role: "" },
      { name: "Tomás Rodríguez", role: "" },
      { name: "Encarnita Rojas", role: "" },
      { name: "Enrique Fong", role: "" },
      { name: "Blas Mora", role: "" },
      { name: "Francisco Lago", role: "" },
      { name: "Eduardo Moure", role: "" },
      { name: "Reinaldo Miravalles", role: "" },
      { name: "Bertina Acevedo", role: "" }
    ],
    notes: "Primer largometraje de ficción del ICAIC. Guion: Tomás Gutiérrez Alea, Humberto Arenal y José Hernández. Fotografía: Otello Martelli y Sergio Véjar. Música: Carlos Fariñas, Harold Gramatges y Leo Brouwer. Producción general: Saúl Yelín. Copia alojada en archive.org con autorización de los titulares de los derechos."
  },
  {
    id: "doce-sillas",
    addedAt: "2025-12-28",
    title: "Las doce sillas",
    year: 1962,
    director: "Tomás Gutiérrez Alea",
    poster: poster12Sillas,
    duration: "97 min",
    genre: ["Comedia", "Aventuras"],
    synopsis: "Cuba, comienzos de los sesenta. Antes de morir, una mujer de la antigua burguesía confiesa a su yerno, Hipólito Garrigó, que escondió las joyas de la familia en una de las doce sillas del comedor. El problema es que la Revolución confiscó el mobiliario y lo subastó por separado, y cada silla ha acabado en unas manos distintas. Hipólito, que apenas comprende el país que lo rodea, se alía con Óscar, antiguo chófer de la casa, y juntos recorren la isla tras el tesoro mientras compiten con un cura que también conoce el secreto. Adaptación de la novela de Ilf y Petrov, la comedia mezcla humor de cine mudo, slapstick, animación y retrato social.",
    videoUrl: 'https://archive.org/download/las-12-sillas/Las%2012%20Sillas.mp4',
    trailerUrl: 'https://www.youtube.com/embed/T3vdlz6Qfz8',
    awards: [
      { name: "Festival de Karlovy Vary", year: 1963, category: "Mención Especial" }
    ],
    cast: [
      { name: "Enrique Santiesteban", role: "Hipólito Garrigó" },
      { name: "Reinaldo Miravalles", role: "Óscar" },
      { name: "René Sánchez", role: "Padre Cirilo" },
      { name: "Pilín Vallejo", role: "La viuda" },
      { name: "Idalberto Delgado", role: "Ernesto" },
      { name: "Ana Viña", role: "" },
      { name: "Manuel Pereiro", role: "" },
      { name: "Max Beltrán", role: "" },
      { name: "María Pardo", role: "" },
      { name: "Raúl Xiqués", role: "" },
      { name: "Gilda Hernández", role: "" },
      { name: "Pedro Martín Planas", role: "" },
      { name: "Silvia Planas", role: "" }
    ],
    notes: "Adaptación de la novela Las doce sillas (1928) de Ilf y Petrov. Producción: ICAIC (Margarita Alexandre). Fotografía: Ramón F. Suárez. Música: Juan Blanco. Participó en el 3.º Festival Internacional de Cine de Moscú."
  },
  {
    id: 'soy-cuba',
    addedAt: "2025-12-28",
    title: 'Soy Cuba',
    year: 1964,
    director: 'Mijaíl Kalatózov',
    poster: posterSoyCuba,
    duration: '141 min',
    genre: ['Drama', 'Histórico'],
    synopsis:
      'Una coproducción cubano-soviética visualmente deslumbrante que narra cuatro historias sobre la vida en Cuba antes de la Revolución. Famosa por sus increíbles planos secuencia y su fotografía en blanco y negro, redescubierta décadas después.',
    videoUrl: 'https://www.youtube.com/embed/Y3HpI898dwg',
    trailerUrl: 'https://www.youtube.com/embed/XnynEcy_pus',
    awards: [
      { name: 'Cannes Classics', year: 2004, category: 'Selección Oficial (Restauración)' },
      { name: 'Independent Spirit Awards', year: 1996, category: 'Nominada Mejor Película Extranjera' }
    ],
    cast: [
      { name: 'Sergio Corrieri', role: 'Alberto' },
      { name: 'Salvador Wood', role: '' },
      { name: 'Alberto Morgan', role: '' },
      { name: 'Zilia Rodríguez', role: '' },
      { name: 'Fausto Mirabal', role: '' },
      { name: 'Roberto García York', role: '' },
      { name: 'María de las Mercedes Díez', role: '' },
      { name: 'Bárbara Domínguez', role: '' },
      { name: 'Raquel Revuelta', role: 'Voz de Cuba (narradora)' },
      { name: 'Luz María Collazo', role: '' },
      { name: 'José Gallardo', role: 'Pedro' },
      { name: 'Raúl García', role: '' },
      { name: 'Jean Bouise', role: '' },
    ],
  },
  {
    id: "muerte-burocrata",
    addedAt: "2025-12-28",
    title: "La muerte de un burócrata",
    year: 1966,
    director: "Tomás Gutiérrez Alea",
    poster: posterBurocrata,
    duration: "85 min",
    genre: ["Comedia", "Sátira"],
    synopsis: "Sátira genial donde un sobrino intenta exhumar el cadáver de su tío para recuperar su carnet laboral, enfrentándose a un laberinto de trámites absurdos.",
    videoUrl: 'https://archive.org/download/la-muerte-de-un-burocrata/La%20Muerte%20De%20Un%20Bur%C3%B3crata.mp4',
    trailerUrl: 'https://www.youtube.com/embed/ZqjeKGGE1Z4',
    awards: [
      { name: "Festival de Karlovy Vary", year: 1966, category: "Premio Especial del Jurado" },
      { name: "Festival de Moscú", year: 1967, category: "Mención Especial" }
    ],
    cast: [
      { name: "Salvador Wood", role: "El sobrino" },
      { name: "Silvia Planas", role: "La tía" },
      { name: "Manuel Estanillo", role: "El burócrata" },
      { name: "Gaspar de Santelices", role: "" },
      { name: "Pedro Pablo Astorga", role: "" },
      { name: "Carlos Gargallo", role: "" },
      { name: "Alicia Bustamante", role: "" },
      { name: "Carlos Ruiz de la Tejera", role: "" }
    ],
    notes: "Incluye homenajes visuales a Laurel y Hardy, Buñuel y otros maestros del cine."
  },
  {
    id: "aventuras-juan-quin-quin",
    addedAt: "2025-12-28",
    title: "Las aventuras de Juan Quin Quín",
    year: 1967,
    director: "Julio García Espinosa",
    poster: posterJuanQuinQuin,
    duration: "107 min",
    genre: ["Comedia", "Aventuras"],
    synopsis: "Juan Quin Quín es un guajiro que trabaja en diversos oficios mientras lucha contra la injusticia en la Cuba prerrevolucionaria. Una aventura picaresca con humor y crítica social.",
    videoUrl: 'https://archive.org/download/aventuras-de-juan-quin-quin-pelicula-cubana-1967/%EF%BC%82Aventuras%20de%20Juan%20Quin%20Quin%EF%BC%82%20Pel%C3%ADcula%20%23Cubana%201967.mp4',
    trailerUrl: 'https://www.youtube.com/embed/_HilxAW2dg4',
    awards: [
      { name: "Festival de Karlovy Vary", year: 1967, category: "Premio Especial del Jurado" }
    ],
    cast: [
      { name: "Julio Martínez", role: "Juan Quin Quín" },
      { name: "Erdwin Fernández", role: "Jachero" },
      { name: "Adelaida Raymat", role: "Teresa" },
      { name: "Agustín Campos", role: "" },
      { name: "Blanca Contreras", role: "" },
      { name: "Enrique Santiesteban", role: "" }
    ],
    notes: "Una de las películas cubanas más populares y divertidas de la década."
  },
  {
    id: "lucia-1968",
    addedAt: "2025-12-28",
    title: "Lucía",
    year: 1968,
    director: "Humberto Solás",
    poster: posterLucia,
    duration: "160 min",
    genre: ["Drama", "Histórico"],
    synopsis: "Una obra maestra del cine cubano que narra tres historias de mujeres llamadas Lucía en tres momentos cruciales de la historia de Cuba: la guerra de independencia de 1895, la lucha contra Machado en los años 30, y la Revolución de los años 60.",
    videoUrl: 'https://www.youtube.com/embed/HOgmtOQvuwY',
    trailerUrl: "https://www.youtube.com/embed/A_oD1MCtk5w",
    awards: [
      { name: "Festival de Moscú", year: 1969, category: "Gran Premio" },
      { name: "Festival de Karlovy Vary", year: 1969, category: "Mejor Película" }
    ],
    cast: [
      { name: "Raquel Revuelta", role: "Lucía (1895)" },
      { name: "Eslinda Núñez", role: "Lucía (1932)" },
      { name: "Adela Legrá", role: "Lucía (1960)" },
      { name: "Eduardo Moure", role: "Rafael" },
      { name: "Ramón Brito", role: "Aldo" },
      { name: "Adolfo Llauradó", role: "Tomás" },
      { name: "Idalia Anreus", role: "" },
      { name: "Silvia Planas", role: "" },
      { name: "Flora Lauten", role: "" },
      { name: "Rogelio Blaín", role: "" },
      { name: "Teté Vergara", role: "" }
    ],
    notes: "Considerada una de las obras maestras del cine latinoamericano."
  },
  {
    id: "memorias-subdesarrollo",
    addedAt: "2025-12-28",
    title: "Memorias del subdesarrollo",
    year: 1968,
    director: "Tomás Gutiérrez Alea",
    poster: posterMemoriasSub,
    duration: "97 min",
    genre: ["Drama"],
    synopsis: "La Habana, 1961-1962. Sergio, un intelectual burgués y aspirante a escritor que vive de las rentas de sus propiedades nacionalizadas, se queda en Cuba cuando su mujer y sus padres se marchan a Miami. Desde su ático, entre la desgana y la lucidez, observa cómo se derrumba el mundo en el que creció, intenta comprender un país que no se parece al suyo y se enreda con Elena, una joven que sueña con ser actriz, y con otras mujeres, mientras la ciudad se prepara para la Crisis de Octubre. La película, adaptación de la novela de Edmundo Desnoes, entrelaza la ficción con imágenes documentales de la época, discursos de Kennedy y de Fidel Castro, milicianos y baterías antiaéreas, en un montaje de collage que Gutiérrez Alea relacionó con Eisenstein, el neorrealismo italiano y el cinéma vérité. Está considerada por buena parte de la crítica como la película más importante del cine cubano.",
    videoUrl: "https://archive.org/download/memorias-del-subdesarrollo_202610/Memorias_del_Subdesarrollo.mp4",
    trailerUrl: "https://www.youtube.com/embed/yFXqq4KuJ3w",
    awards: [
      { name: "Festival de Karlovy Vary", year: 1968, category: "Premio FIPRESCI" },
      { name: "Revista Sight & Sound", year: 1999, category: "Una de las mejores películas del siglo XX" }
    ],
    cast: [
      { name: "Sergio Corrieri", role: "Sergio Carmona" },
      { name: "Daisy Granados", role: "Elena" },
      { name: "Eslinda Núñez", role: "Noemí" },
      { name: "Omar Valdés", role: "Pablo" },
      { name: "Beatriz Ponchova", role: "" },
      { name: "Gilda Hernández", role: "" },
      { name: "Yolanda Farr", role: "Laura" },
      { name: "René de la Cruz", role: "El hermano de Elena" },
      { name: "Ofelia González", role: "" }
    ],
    notes: "Basada en la novela homónima de Edmundo Desnoes (1965); guion de Tomás Gutiérrez Alea y Edmundo Desnoes. Producción: ICAIC (Miguel Mendoza). Fotografía: Ramón F. Suárez. Montaje: Nelson Rodríguez. Música: Leo Brouwer. El apartamento de Sergio se rodó en el edificio FOCSA. Copia restaurada presentada en Cannes Classics en 2016. Figura en la lista de mejores películas de la historia de Sight & Sound (2022). Considerada una de las obras maestras del cine latinoamericano. Copia alojada en archive.org con autorización de los titulares de los derechos.",
    backdrop: heroMemorias,
  },
  {
    id: "primera-carga-al-machete",
    addedAt: "2026-10-30",
    title: "La primera carga al machete",
    year: 1969,
    director: "Manuel Octavio Gómez",
    poster: posterPrimeraCargaMachete,
    duration: "84 min",
    genre: ["Drama", "Histórico", "Bélico"],
    synopsis: "1868, comienzo de la Guerra de los Diez Años. Como si un equipo de reporteros hubiera estado allí hace cien años, la cámara recorre la Cuba del levantamiento contra el dominio colonial español e interroga a soldados de los dos ejércitos y a gente corriente sobre si los cubanos pueden vencer con machetes a un ejército armado. Con un lenguaje de noticiario en blanco y negro de alto contraste y cámara en mano, y con diálogos tomados de documentos, discursos y cartas de la época, la película convierte en protagonista al machete, una herramienta de trabajo que se hizo arma de rebelión. Hecha con motivo del centenario de la guerra, es una de las películas más singulares del cine cubano de los sesenta.",
    videoUrl: "https://archive.org/download/la-primera-carga-al-machete-1969/La_primera_carga_al_machete_1969.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Adolfo Llauradó", role: "" },
      { name: "Idalia Anreus", role: "" },
      { name: "Eslinda Núñez", role: "" },
      { name: "Ana Viña", role: "" },
      { name: "Raúl Pomares", role: "" },
      { name: "Omar Valdés", role: "" },
      { name: "Eduardo Moure", role: "" },
      { name: "Pablo Milanés", role: "" }
    ],
    notes: "Producida por el ICAIC, en blanco y negro y 35 mm, con motivo del centenario de la Guerra de los Diez Años (1868). Guion: Manuel Octavio Gómez, Alfredo L. del Cueto, Jorge Herrera y Julio García Espinosa. Cámara en mano: Jorge Herrera. Música: Leo Brouwer; canciones de Pablo Milanés. Montaje: Nelson Rodríguez. Vestuario: María Elena Molinet. Su estilo, a medio camino entre el noticiario y la cámara en mano, se ha vinculado al Tercer Cine."
  },
  {
    id: "el-joven-rebelde-1961",
    addedAt: "2026-12-07",
    title: "El joven rebelde",
    year: 1961,
    director: "Julio García Espinosa",
    poster: posterElJovenRebelde,
    duration: "82 min",
    genre: ["Drama", "Bélico"],
    synopsis: "Pedro, un joven campesino impetuoso, deja su hogar para unirse al Ejército Rebelde en la Sierra Maestra. Allí choca con sus superiores y con la disciplina de la guerrilla, y entre compañeros de todas partes de la isla empieza a aprender lo que significa ser un combatiente.",
    videoUrl: "https://archive.org/download/el-joven-rebelde-1962/El%20joven%20rebelde%20(1962).mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival Internacional de Cine de Karlovy Vary", year: 1962, category: "Premio al Joven Creador" }
    ],
    cast: [
      { name: "Blas Mora", role: "Pedro" },
      { name: "Wember Bros", role: "Artemisa" },
      { name: "José Yedra", role: "Habana" },
      { name: "Carlos Sessano", role: "Guatemala" },
      { name: "Leonel Allegues", role: "Campuchuela" },
      { name: "Inocencio Téllez", role: "Manzanillo" },
      { name: "Rolando Menéndez", role: "Nuevitas" },
      { name: "Luis Oropesa", role: "Bayamo" },
      { name: "Reinaldo Miravalles", role: "" },
      { name: "Ángel Espasande", role: "" }
    ],
    notes: "País: Cuba. Producción: ICAIC (créditos de la copia, EcuRed y ENDAC); productor, José Fraga López. Argumento de Cesare Zavattini; guion de Cesare Zavattini, Julio García Espinosa, José Massip, Héctor García Mesa y José Hernández (créditos de la copia, EcuRed y ENDAC). Música: Leo Brouwer (EcuRed y ENDAC; la copia no muestra tarjeta de música). Fotografía: Juan Mariné. Montaje: Mario González. Operador de cámara: Ramón F. Suárez. Escenografía: Pedro G. Espinosa. Sonido: Eugenio Vesa. Año: 1961 según EcuRed, ENDAC e IMDb; MUBI y el título del item de archive.org dan 1962. Duración: 82 min en la copia de archive.org, completa con créditos y «fin»; IMDb y MUBI dan 82-83 min y ENDAC, 87 min. En los créditos, Reinaldo Miravalles y Ángel Espasande figuran como actuación especial, sin personaje. Contiene escenas de combate armado. Copia en blanco y negro a 472×360."
  },
  {
    id: "la-decision-1964",
    addedAt: "2026-12-07",
    title: "La decisión",
    year: 1964,
    director: "José Massip",
    poster: posterLaDecision,
    duration: "85 min",
    genre: ["Drama", "Romance"],
    synopsis: "Santiago de Cuba, 1956. Pablo, un joven mulato que estudia en la universidad, está enamorado de María, a quien, pese a la buena posición de su familia, los círculos sociales de la ciudad no aceptan por el color de su piel. En plena época de luchas obreras y conspiración contra la dictadura, la pareja se enfrenta a los prejuicios raciales y de clase, y Pablo tiene que decidir entre su amor y su compromiso.",
    videoUrl: "https://archive.org/download/la-decision-pelicula-94-ano-1964.-mario-limonta-daisy-granados-miguel-benavides/La%20decisi%C3%B3n%2C%20Pel%C3%ADcula%20%2394%20A%C3%B1o%201964.%20Mario%20Limonta%2C%20Daisy%20Granados%2C%20Miguel%20Benavides.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival Internacional de Cine de Karlovy Vary", year: 1964, category: "Premio a la dirección de actores" }
    ],
    cast: [
      { name: "Mario Limonta", role: "Pablo" },
      { name: "Daisy Granados", role: "María" },
      { name: "Miguel Benavides", role: "" },
      { name: "René de la Cruz", role: "" }
    ],
    notes: "País: Cuba. Producción: ICAIC; producción de Juan Vilar. Fotografía: Jorge Haydú. Edición: Mario González. Sonido: Eugenio Vesa y Adalberto Jiménez. Música: Leo Brouwer. Blanco y negro. Primer largometraje de ficción de José Massip y debut cinematográfico de Daisy Granados. Su título de producción fue «Pablo». Otras fuentes dan el año 1963 o 1965 y una duración de 86 minutos."
  },
  {
    id: "un-dia-en-el-solar-1965",
    addedAt: "2026-12-07",
    title: "Un día en el solar",
    year: 1965,
    director: "Eduardo Manet",
    poster: posterUnDiaEnElSolar,
    duration: "85 min",
    genre: ["Musical", "Comedia"],
    synopsis: "Película musical que traslada a la pantalla el ballet «El solar» de Alberto Alonso. Durante un día, el filme recorre la vida cotidiana, las costumbres y la música de una casa de vecindad de La Habana, con sus personajes, sus rivalidades y sus fiestas.",
    videoUrl: "https://archive.org/download/un-dia-en-el-solar/Un%20d%C3%ADa%20en%20el%20solar.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Sonia Calero", role: "" },
      { name: "Tomás Morales", role: "" },
      { name: "Asenet Rodríguez", role: "" },
      { name: "Alicia Bustamante", role: "" }
    ],
    notes: "País: Cuba. Producción: ICAIC; productor: Miguel Mendoza. Argumento: Lisandro Otero. Guion: Eduardo Manet y Julio García Espinosa, basado en una idea y en el ballet «El solar» de Alberto Alonso. Fotografía: Ramón F. Suárez. Edición: Nelson Rodríguez. Música: Tony Taño. Sonido: Eugenio Vesa y Germinal Hernández. Con la participación del Conjunto Experimental de Danza. En color. Según ENDAC fue el primer largometraje en color del ICAIC. Otras fuentes dan una duración de 86 a 90 minutos."
  },
  {
    id: "cumbite-1964",
    addedAt: "2026-12-08",
    title: "Cumbite",
    year: 1964,
    director: "Tomás Gutiérrez Alea",
    poster: posterCumbite,
    duration: "80 min",
    genre: ["Drama"],
    synopsis: "Manuel regresa a su aldea natal en Haití después de quince años trabajando en Cuba y se encuentra con una comunidad castigada por la sequía y dividida por viejas rencillas. Basada en la novela «Gobernadores del rocío», del escritor haitiano Jacques Roumain, la película retrata con un tono casi documental los rituales y la vida del campesinado haitiano.",
    videoUrl: "https://archive.org/download/cumbite-1964-aka-coumbite-subs-english-espanol_202612/Cumbite%20(1964)%20aka%20Coumbite%20%5BSubs%EF%BC%9A%20English%2C%20Espa%C3%B1ol%5D.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Teté Vergara", role: "" },
      { name: "Lorenzo Louiz", role: "" },
      { name: "Martha Evans", role: "" },
      { name: "Luis Varela", role: "" },
      { name: "Rafael Sosa", role: "" },
      { name: "Polinise Jean", role: "" },
      { name: "Ambroise Macombe", role: "" }
    ],
    notes: "País: Cuba. Ambientada en Haití. Basada en la novela «Gobernadores del rocío», de Jacques Roumain. Guion: Tomás Gutiérrez Alea y Onelio Jorge Cardoso. Producción: Margarita Alexandre. Fotografía: Ramón F. Suárez. Algunas fuentes dan una duración de 82 minutos; la copia disponible dura 80 minutos. El ítem indica subtítulos en inglés y español."
  },
];

// ══════════════════════════════════════
// DÉCADA DE 1970s
// ══════════════════════════════════════

const movies1970s: Movie[] = [
  {
    id: "dias-del-agua",
    addedAt: "2026-08-08",
    title: "Los días del agua",
    year: 1971,
    director: "Manuel Octavio Gómez",
    poster: posterDiasDelAgua,
    duration: "110 min",
    genre: ["Drama", "Histórico"],
    synopsis: "Basada en hechos reales ocurridos en 1936 en la provincia de Pinar del Río, relata la historia de Antoñica Izquierdo, una campesina que se atribuía poderes curativos por medio del agua. Seguida por una multitud de creyentes, es manipulada por los políticos y especuladores de la época, que explotan en beneficio propio el oscurantismo y los prejuicios de las masas. Termina finalmente en prisión. Un filme que reflexiona críticamente sobre la sociedad cubana durante la Seudorrepública.",
    videoUrl: "https://www.youtube.com/embed/hA10uMBSrno",
    trailerUrl: "",
    awards: [
      { name: "Festival Internacional de Cine de Moscú", year: 1971, category: "Premio Especial del Jurado, Mejor Actuación Femenina (ex-aequo, Idalia Anreus) y Premio FIPRESCI" },
      { name: "Festival de Londres", year: 1971, category: "Filme destacado del año" },
      { name: "Festival de Milán", year: 1972, category: "Tercero y Cuarto Premios" },
      { name: "Semana Internacional de Cine de Autor, Benalmádena, España", year: 1973, category: "Primer Premio Placa de Plata" }
    ],
    cast: [
      { name: "Idalia Anreus", role: "Antoñica" },
      { name: "Raúl Pomares", role: "" },
      { name: "Adolfo Llauradó", role: "" },
      { name: "Mario Balmaseda", role: "" },
      { name: "Omar Valdés", role: "" },
      { name: "Raúl Eguren", role: "" },
      { name: "Teté Vergara", role: "" }
    ],
    notes: "Guion de Manuel Octavio Gómez y Bernabé Hernández. Según EcuRed, fue el primer largometraje cubano de ficción en colores y con sonido directo, rodado en escenarios naturales (Valle de Viñales, Cayo San Felipe, Soroa, Santa María del Rosario, Remedios y Trinidad). Producción ICAIC."
  },
  {
    id: "pelea-cubana-contra-demonios",
    addedAt: "2026-08-08",
    title: "Una pelea cubana contra los demonios",
    year: 1971,
    director: "Tomás Gutiérrez Alea",
    poster: posterPeleaCubanaDemonios,
    duration: "119 min",
    genre: ["Drama", "Histórico"],
    synopsis: "Región de Remedios, siglo XVII. Los demonios se desatan cuando un cura, respondiendo a sus propios intereses, pretende que la comunidad se traslade de lugar. Ni el temor a los ataques piratas ni las bondades que el cura atribuye al nuevo asentamiento convencen a los habitantes. La cruzada oscurantista provoca la muerte y la destrucción.",
    videoUrl: "https://archive.org/download/una-pelea-cubana-contra-los-demonios-1972-subs-english-espanol/Una%20pelea%20cubana%20contra%20los%20demonios%20(1972)%20%5BSubs%EF%BC%9A%20English%2C%20Espa%C3%B1ol%5D.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival Internacional de Cine de Karlovy Vary, Checoslovaquia", year: 1972, category: "Premio CIDALC" }
    ],
    cast: [
      { name: "José Antonio Rodríguez", role: "" },
      { name: "Raúl Pomares", role: "" },
      { name: "Silvano Rey", role: "" },
      { name: "Marés González", role: "" },
      { name: "Reinaldo Miravalles", role: "" },
      { name: "Olivia Belizaire", role: "" },
      { name: "Verónica Lynn", role: "" },
      { name: "Armando Bianchi", role: "" },
      { name: "Pancho García", role: "" },
      { name: "Ada Nocetti", role: "" }
    ],
    notes: "Guion de Tomás Gutiérrez Alea, con la colaboración de José Triana, Vicente Revuelta y Miguel Barnet, inspirado en el libro 'Historia de una pelea cubana contra los demonios' del antropólogo Fernando Ortiz. En 2016 fue restaurada por la Academy Film Archive (Academia de Artes y Ciencias Cinematográficas de Hollywood) en colaboración con el ICAIC, bajo supervisión de Josef Lindner. Producción ICAIC, fotografía en blanco y negro. Algunas fuentes dan una duración de 130 minutos y otras de 120; la copia disponible dura 119 minutos. El ítem indica subtítulos en inglés y español."
  },
  {
    id: "hombre-maisinicu",
    addedAt: "2025-12-28",
    title: "El hombre de Maisinicú",
    year: 1973,
    director: "Manuel Pérez Paredes",
    poster: posterMaisinicu,
    duration: "100 min",
    genre: ["Drama", "Histórico", "Thriller"],
    synopsis: "Basada en hechos reales, narra la historia de Alberto Delgado, un agente de la Seguridad del Estado que se infiltra entre los bandidos del Escambray haciéndose pasar por contrarrevolucionario.",
    videoUrl: 'https://archive.org/download/el-hombre-de-maisinicu/El%20hombre%20de%20Maisinicu.mp4',
    trailerUrl: 'https://www.youtube.com/watch?v=PoKUHKXj3Co&list=RDPoKUHKXj3Co&start_radio=1',
    awards: [
      { name: "Festival de Karlovy Vary", year: 1974, category: "Premio Especial" }
    ],
    cast: [
      { name: "Sergio Corrieri", role: "Alberto Delgado" },
      { name: "Reinaldo Miravalles", role: "Maro" },
      { name: "Nelson Villagra", role: "El capitán" },
      { name: "Mario Balmaseda", role: "" },
      { name: "Rigoberto Águila", role: "" },
      { name: "Raúl Eguren", role: "" },
      { name: "Rogelio Blaín", role: "" },
      { name: "Miguel Benavides", role: "" },
      { name: "Iván Colas", role: "" },
      { name: "Josefina Enríquez", role: "" },
      { name: "Adolfo Llauradó", role: "" },
      { name: "Raúl Pomares", role: "" }
    ],
    notes: "Una de las películas cubanas más emblemáticas sobre la lucha contra bandidos."
  },
  {
    id: "de-cierta-manera",
    addedAt: "2025-12-28",
    title: "De cierta manera",
    year: 1974,
    director: "Sara Gómez",
    poster: posterDeCiertaManera,
    duration: "73 min",
    genre: ["Drama", "Documental"],
    synopsis: "Una maestra de origen burgués comienza a trabajar en un barrio marginal de La Habana y se enamora de un obrero. La película mezcla ficción y documental para explorar las tensiones de clase, género y los desafíos de la transformación social revolucionaria.",
    videoUrl: 'https://archive.org/download/de-cierta-manera/De%20cierta%20Manera.mp4',
    trailerUrl: 'https://www.youtube.com/embed/csNWvMxNVXo',
    awards: [
      { name: "Festival de Leipzig", year: 1977, category: "Mención Especial" }
    ],
    cast: [
      { name: "Yolanda Cuéllar", role: "Yolanda" },
      { name: "Mario Balmaseda", role: "Mario" },
      { name: "Mario Limonta", role: "Humberto" },
      { name: "Isaura Mendoza", role: "" },
      { name: "Bobby Carcasés", role: "" },
      { name: "Sarita Reyes", role: "" }
    ],
    notes: "Primera y única película de ficción de Sara Gómez, la primera directora afrocubana."
  },
  {
    id: "la-ultima-cena",
    addedAt: "2025-12-28",
    title: "La última cena",
    year: 1976,
    director: "Tomás Gutiérrez Alea",
    poster: posterUltimaCena,
    duration: "120 min",
    genre: ["Drama", "Histórico"],
    synopsis: "Un conde hacendado del siglo XVIII decide recrear la Última Cena con doce de sus esclavos, ofreciéndoles libertad. Sin embargo, cuando su promesa no se cumple, estalla una rebelión que tendrá consecuencias trágicas.",
    videoUrl: 'https://archive.org/download/a-ultima-ceia-1976/A%20%C3%9Altima%20Ceia%20(1976).mp4',
    trailerUrl: 'https://www.youtube.com/embed/lfluvDZsqms',
    awards: [
      { name: "Festival de Taormina", year: 1977, category: "Mejor Película" },
      { name: "Festival de La Habana", year: 1976, category: "Gran Premio" }
    ],
    cast: [
      { name: "Nelson Villagra", role: "El Conde" },
      { name: "Silvano Rey", role: "Sebastián" },
      { name: "Luis Alberto García", role: "Antonio" },
      { name: "José Antonio Rodríguez", role: "Don Manuel" },
      { name: "Mario Balmaseda", role: "" },
      { name: "Tito Junco", role: "" },
      { name: "Mirta Ibarra", role: "" },
      { name: "Idelfonso Tamayo", role: "" },
      { name: "Andrés Cortina", role: "" },
      { name: "Elio Mesa", role: "" },
      { name: "Samuel Claxton", role: "" }
    ],
    notes: "Alegoría poderosa sobre la esclavitud y la hipocresía religiosa en la Cuba colonial."
  },
  {
    id: "el-brigadista",
    addedAt: "2025-12-28",
    title: "El Brigadista",
    year: 1977,
    director: "Octavio Cortázar",
    poster: posterBrigadista,
    duration: "113 min",
    genre: ["Drama", "Histórico"],
    synopsis: "En 1961, durante la Campaña de Alfabetización, un joven brigadista de la ciudad viaja a una zona rural pobre para enseñar a leer y escribir a los campesinos. Debe ganarse la confianza de unos vecinos que desconfían de su juventud, adaptarse a un entorno desconocido y enfrentarse a bandas armadas que apoyan una invasión mercenaria.",
    videoUrl: "https://archive.org/download/el-brigadista-1977/EL%20BRIGADISTA%20%20(1977).mp4",
    trailerUrl: 'https://www.youtube.com/embed/sM9WoGomm_E',
    awards: [
      { name: "Festival de Berlín", year: 1978, category: "Oso de Plata a la contribución artística destacada" }
    ],
    cast: [
      { name: "René de la Cruz", role: "" },
      { name: "Salvador Wood", role: "" },
      { name: "Patricio Wood", role: "" },
      { name: "Mario Limonta", role: "" },
      { name: "Luis Rielo", role: "" },
      { name: "Javier González", role: "" },
      { name: "Adela Legrá", role: "" },
      { name: "Maribel Rodríguez", role: "" }
    ],
    notes: "País: Cuba. Producción: ICAIC. Guion de Luis Rogelio Nogueras y Octavio Cortázar. Fotografía de Pablo Martínez. Montaje de Roberto Bravo. 113 min. Año: 1977 según Wikipedia en inglés y el item de archive.org; las Wikipedias francesa e italiana la sitúan en 1978 (competición de la Berlinale, febrero de 1978)."
  },
  {
    id: "elpidio-valdes-film",
    addedAt: "2025-12-28",
    title: "Elpidio Valdés",
    year: 1979,
    director: "Juan Padrón",
    poster: posterElpidioValdes,
    duration: "70 min",
    genre: ["Animación", "Aventuras", "Infantil"],
    synopsis: "El largometraje que consolidó al personaje más icónico de la animación cubana. Elpidio, un coronel mambí, lucha por la independencia de Cuba contra el ejército español y el General Resoplez.",
    videoUrl: "https://www.youtube.com/embed/Ejq_lJVCqKU",
    trailerUrl: "https://www.youtube.com/embed/6vcGn6a-0ss",
    awards: [
      { name: "Festival de Gijón", year: 1979, category: "Mejor Película Infantil" },
      { name: "Festival de Moscú", year: 1981, category: "Tercer Premio" }
    ],
    cast: [
      { name: "Frank González", role: "Elpidio Valdés (voz)" },
      { name: "Eddy Vidal", role: "" },
      { name: "María Eugenia García", role: "" },
      { name: "Irela Bravo", role: "" },
      { name: "Juan Julio Alfonso", role: "" },
      { name: "Teresita Rúa", role: "" },
      { name: "Erdwin Fernández", role: "" }
    ],
    backdrop: heroElpidio,
  },
  {
    id: "sobrevivientes",
    addedAt: "2025-12-28",
    title: "Los sobrevivientes",
    year: 1979,
    director: "Tomás Gutiérrez Alea",
    poster: posterSobrevivientes,
    duration: "130 min",
    genre: ["Drama", "Sátira"],
    synopsis: "Una familia aristocrática decide encerrarse en su mansión creyendo que la Revolución será algo pasajero. Aislados del mundo, comienzan a involucionar hacia el salvajismo.",
    videoUrl: 'https://archive.org/download/los-sobrevivientes/Los%20Sobrevivientes.mp4',
    trailerUrl: 'https://www.youtube.com/embed/7qKSk9fpF8M',
    awards: [
      { name: "Festival de San Sebastián", year: 1979, category: "Premio Especial del Jurado" }
    ],
    cast: [
      { name: "Enrique Santiesteban", role: "Sebastián Orozco" },
      { name: "Reinaldo Miravalles", role: "Vicente Cuervo" },
      { name: "Germán Pinelli", role: "Pascual Orozco" },
      { name: "Ana Viña", role: "Fina Orozco" },
      { name: "Vicente Revuelta", role: "Julio Orozco" },
      { name: "Carlos Ruiz de la Tejera", role: "Manuel Orozco" },
      { name: "Leonor Borrero", role: "Cuca" },
      { name: "Juanita Caldevilla", role: "Doña Lola" },
      { name: "Patricio Wood", role: "Julito Orozco" },
      { name: "Lili Rentería", role: "Finita Orozco" }
    ],
    notes: "Alegoría sobre la resistencia al cambio y la decadencia de la clase burguesa."
  },
  {
    id: "retrato-de-teresa",
    addedAt: "2025-12-28",
    title: "Retrato de Teresa",
    year: 1979,
    director: "Pastor Vega",
    poster: posterRetratoTeresa,
    duration: "94 min",
    genre: ["Drama"],
    synopsis: "Teresa es una trabajadora textil, esposa y madre que participa activamente en actividades culturales. Cuando su marido exige que abandone sus actividades para dedicarse exclusivamente al hogar, ella se niega, desencadenando un conflicto sobre los roles de género en la Cuba revolucionaria.",
    trailerUrl: 'https://www.youtube.com/embed/ff5SpRmTrng',
    videoUrl: "https://archive.org/download/retrato-de-teresa-pelicula-140-ano-1979.-daisy-granados-adolfo-llaurado-idalia-anreus-elsa-gay/Retrato%20de%20Teresa%2C%20Pel%C3%ADcula%20%23140%20A%C3%B1o%201979.%20Daisy%20Granados%2C%20Adolfo%20Llaurad%C3%B3%2C%20Idalia%20Anreus%2C%20Elsa%20Gay.mp4",
    awards: [
      { name: "Festival de La Habana", year: 1979, category: "Gran Premio Coral" },
      { name: "Festival de Karlovy Vary", year: 1980, category: "Premio del Público" }
    ],
    cast: [
      { name: "Daisy Granados", role: "Teresa" },
      { name: "Adolfo Llauradó", role: "Ramón" },
      { name: "Alina Sánchez", role: "" },
      { name: "Raúl Pomares", role: "" },
      { name: "Miguel Benavides", role: "" },
      { name: "Samuel Claxton", role: "" },
      { name: "Elsa Gay", role: "" },
      { name: "Eloísa Álvarez Guedes", role: "" },
      { name: "Alejandro Lugo", role: "" },
      { name: "Mario Limonta", role: "" },
      { name: "Germán Pinelli", role: "" },
      { name: "Idalia Anreus", role: "" }
    ],
    notes: "Película emblemática del feminismo cubano."
  },
  {
    id: "no-hay-sabado-sin-sol",
    addedAt: "2026-08-07",
    title: "No hay sábado sin sol",
    year: 1979,
    director: "Manuel Herrera",
    poster: posterNoHaySabadoSinSol,
    duration: "92 min",
    genre: ["Comedia"],
    synopsis: "María, una joven trabajadora comunal, lucha contra los hábitos y creencias arraigados en familias campesinas para que abandonen sus bohíos y se trasladen a un nuevo pueblo construido por la Revolución. Aunque el conflicto de la película nació de una idea dramática, el propio Manuel Herrera la definió finalmente como comedia ligera.",
    videoUrl: "https://www.youtube.com/embed/kmHdkkBT6oM",
    trailerUrl: "",
    awards: [
      { name: "Unión de Escritores y Artistas de Uzbekistán, VI Festival Internacional de Cine de Tashkent, URSS", year: 1980, category: "Premio" }
    ],
    cast: [
      { name: "Eslinda Núñez", role: "María" },
      { name: "Mario Balmaseda", role: "" },
      { name: "Alejandro Lugo", role: "" },
      { name: "Salvador Wood", role: "" },
      { name: "René de la Cruz", role: "" },
      { name: "Idalia Anreus", role: "" },
      { name: "Julio Hernández", role: "" },
      { name: "Humberto García Espinosa", role: "" },
      { name: "Carmen Pallas", role: "" },
      { name: "Yolanda Pujols", role: "" },
      { name: "Elio Mesa", role: "" },
      { name: "Jorge Losada", role: "" }
    ],
    notes: "Guion de Onelio Jorge Cardoso y Manuel Herrera, inspirado en la obra teatral 'San Cleto' de Julio Medina y el Grupo Teatro Escambray. Producción ICAIC en 35 mm."
  },
  {
    id: "maluala",
    addedAt: "2026-08-08",
    title: "Maluala",
    year: 1979,
    director: "Sergio Giral",
    poster: posterMaluala,
    duration: "95 min",
    genre: ["Drama", "Histórico"],
    synopsis: "En la época colonial, los negros esclavos que huían —cimarrones— fundaban comunidades conocidas como palenques. Maluala fue el principal palenque de la región oriental de Cuba. Ante la imposibilidad de vencer a los sublevados, los representantes de la metrópoli optan por pactar y sembrar la división entre los rebeldes. Al comprender que han sido engañados, los cimarrones tienden una emboscada al Ejército Libertador.",
    videoUrl: "https://www.youtube.com/embed/v6vGqACEP8A",
    trailerUrl: "",
    awards: [
      { name: "I Festival Internacional del Nuevo Cine Latinoamericano, La Habana", year: 1979, category: "Gran Coral a Mejor Película (ex-aequo)" },
      { name: "Festival de Karlovy Vary", year: 1980, category: "Premio C.I.D.A.L.C." },
      { name: "UNEAC", year: 1979, category: "Premio de Edición" }
    ],
    cast: [
      { name: "Samuel Claxton", role: "Gallo" },
      { name: "Miguel Gutiérrez", role: "Coba" },
      { name: "Adolfo Llauradó", role: "" },
      { name: "Jorge Losada", role: "" },
      { name: "Miguel Navarro", role: "" },
      { name: "Hilda Oates", role: "" },
      { name: "Raúl Pomares", role: "" }
    ],
    notes: "Guion de Sergio Giral y Jorge Sotolongo. Tercera y última entrega de la trilogía de Sergio Giral sobre la esclavitud en Cuba, precedida por 'El otro Francisco' (1974) y 'Rancheador' (1976). Producción ICAIC."
  },
  {
    id: "patty-candela",
    addedAt: "2026-08-08",
    title: "Patty Candela",
    year: 1976,
    director: "Rogelio París",
    poster: posterPattyCandela,
    duration: "91 min",
    genre: ["Drama", "Histórico", "Thriller"],
    synopsis: "Basada en hechos reales: reconstruye una fallida operación de magnicidio contra Fidel y Raúl Castro, abortada por la Seguridad del Estado cubana en 1962. Es uno de los primeros títulos del llamado 'cine de espionaje' del ICAIC, junto con obras posteriores del mismo director como Kangamba (2008).",
    videoUrl: "https://www.youtube.com/embed/zTgcMQK5kOs",
    trailerUrl: "",
    cast: [
      { name: "Rogelio Blaín", role: "" },
      { name: "Noel García", role: "" },
      { name: "Carlos Gili", role: "" },
      { name: "Raúl Pomares", role: "" },
      { name: "Luis Alberto Ramírez", role: "" }
    ],
    notes: "También referenciada como 'Operación Patty Candela'. Producción ICAIC."
  },
  {
    id: "rancheador",
    addedAt: "2026-08-08",
    title: "Rancheador",
    year: 1976,
    director: "Sergio Giral",
    poster: posterRancheador,
    duration: "95 min",
    genre: ["Drama", "Histórico"],
    synopsis: "El rancheador Francisco Estévez era un mercenario al servicio de los esclavistas para capturar a los negros esclavos en fuga y devolverlos a sus amos. No se detiene ante nada y reprime incluso a los campesinos blancos; su meta es Melchora, la incapturable líder de los negros fugados.",
    videoUrl: "https://www.youtube.com/embed/dOvR6XDEfSo",
    trailerUrl: "",
    awards: [
      { name: "Festival Internacional de Cine de Jamaica", year: 1977, category: "Mejor Director y Mejor Filme de Ficción" },
      { name: "Festival Internacional de Cine de Panamá", year: 1977, category: "Mejor Actor de Reparto (Adolfo Llauradó) y Premio Derechos Humanos" },
      { name: "Festival de Checoslovaquia", year: 1978, category: "Mención especial" },
      { name: "Festival de Tashkent", year: 1978, category: "Distinción del Comité Organizador" }
    ],
    cast: [
      { name: "Reinaldo Miravalles", role: "" },
      { name: "Adolfo Llauradó", role: "" },
      { name: "Samuel Claxton", role: "" },
      { name: "Omar Valdés", role: "" },
      { name: "Salvador Wood", role: "" },
      { name: "Carlos Bermúdez", role: "" },
      { name: "Adela Legrá", role: "" }
    ],
    notes: "Guion de Sergio Giral y Jorge Sotolongo, basado en el 'Diario del Rancheador' de Cirilo Villaverde. Segunda entrega de la trilogía de Sergio Giral sobre la esclavitud en Cuba, entre 'El otro Francisco' (1974) y 'Maluala' (1979). Producción ICAIC."
  },
  {
    id: "mella",
    addedAt: "2026-08-08",
    title: "Mella",
    year: 1975,
    director: "Enrique Pineda Barnet",
    poster: posterMella,
    duration: "110 min",
    genre: ["Biopic", "Histórico", "Experimental"],
    synopsis: "Filme histórico experimental, con elementos de documental. Un estudio del desarrollo conceptual del joven héroe Julio Antonio Mella, fundador del Partido Comunista de Cuba, desde el proceso de las Reformas Estudiantiles hasta su asesinato en México a los 25 años, en brazos de la fotógrafa italiana Tina Modotti.",
    videoUrl: "https://www.youtube.com/embed/DfHyZQNhRQE",
    trailerUrl: "",
    awards: [
      { name: "Selección Anual de la Crítica, La Habana", year: 1975, category: "Filme más significativo del año" },
      { name: "Festival de Tashkent, URSS", year: 1976, category: "Premio del Comité de Lucha por la Paz y la Soberanía Nacional y Diploma de la Unión de Sindicatos" }
    ],
    cast: [
      { name: "Sergio Corrieri", role: "" },
      { name: "Ramón Brito", role: "" },
      { name: "Norma Martínez", role: "" },
      { name: "Armando Soler", role: "" },
      { name: "Ángel Espasande", role: "" },
      { name: "Alejandro Lugo", role: "" },
      { name: "Omar Valdés", role: "" },
      { name: "René de la Cruz", role: "" }
    ],
    notes: "Guion de Enrique Pineda Barnet, con la colaboración de Julio García Espinosa, Eduardo Rodríguez, Manuel Octavio Gómez y José Massip. Asistente de dirección: Daniel Díaz Torres. Según ENDAC, fue la primera película cubana en colores revelada e impresa en Cuba. Durante el rodaje falleció trágicamente el director de fotografía original, José Tabío. Producción ICAIC."
  },
  {
    id: "aquella-larga-noche-1979",
    addedAt: "2026-12-07",
    title: "Aquella larga noche",
    year: 1979,
    director: "Enrique Pineda Barnet",
    poster: posterAquellaLargaNoche,
    duration: "100 min",
    genre: ["Drama", "Histórico"],
    synopsis: "Lidia Doce y Clodomira Acosta, dos combatientes clandestinas, son mensajeras y abastecedoras de la guerrilla de la Sierra Maestra: llevan mensajes y recursos entre las montañas y la ciudad. Con una estructura que va y viene en la memoria, la película reconstruye su historia y la de quienes las rodearon, hasta la larga noche en que son capturadas.",
    videoUrl: "https://archive.org/download/aquella-larga-noche/Aquella%20larga%20noche.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Raquel Revuelta", role: "Lidia" },
      { name: "María Eugenia García", role: "Clodomira" },
      { name: "Patricio Wood", role: "Efraín" },
      { name: "Salvador Wood", role: "Carlos" },
      { name: "René de la Cruz", role: "Gustavo" },
      { name: "Enrique Almirante", role: "Ramón" },
      { name: "Adela Legrá", role: "Adela" }
    ],
    notes: "País: Cuba. Producción: ICAIC (EcuRed y ENDAC). Guion: Ambrosio Fornet y Enrique Pineda Barnet según EcuRed y ENDAC; la web del Festival de San Sebastián acredita en cambio a Antonio Benítez Rojo, Constante Diego y Tomás Gutiérrez Alea (la tarjeta de guion no se ha visto en la copia). Según los créditos de la copia: fotografía de Raúl Rodríguez Cabrera; música de Carlos Fariñas; edición de Gloria Argüelles; jefe de producción, Humberto Hernández; dramaturgia de Gloria Parrado; asistentes de dirección: Mario Crespo, Guillermo Torres y Tania Carvajal; escenografía de Luis Lacosta; vestuario de Jimy Torres; sonido de Ricardo Istueta (grafía que también dan EcuRed y ENDAC). Seleccionada en la sección oficial del Festival de San Sebastián 1979 (solo la web del festival). Duración: 100 min en la copia de archive.org; EcuRed y ENDAC dan 102 min, y San Sebastián y TV Guide, 110 min. Roberto Bertrand (Reinaldo), que figura en los créditos de la copia pero no en el reparto de esta ficha, aparece como Roberto en los créditos finales, el cartel y ENDAC, y como Norberto Bertrand en las tarjetas de apertura, San Sebastián, EcuRed y TV Guide. Contiene escenas de captura, tortura y muerte. Resolución de la copia: 320×240, con rótulos publicitarios de terceros incrustados. Reparto: los créditos finales de la copia listan unos 60 intérpretes con personaje; la ficha recoge solo a los principales."
  },
  {
    id: "el-otro-francisco-1975",
    addedAt: "2026-12-08",
    title: "El otro Francisco",
    year: 1975,
    director: "Sergio Giral",
    poster: posterElOtroFrancisco,
    duration: "97 min",
    genre: ["Drama", "Histórico"],
    synopsis: "Basada en la novela «Francisco», de Anselmo Suárez y Romero, la película parte del destino del esclavo Francisco para contar su amor por una esclava doméstica, deseada también por el amo. A la vez, revisa críticamente el texto original y muestra cómo la esclavitud en la Cuba del siglo XIX estaba sostenida por una estructura de clases que el relato romántico dejaba en segundo plano.",
    videoUrl: "https://archive.org/download/el-otro-francisco-pelicula-126-ano-1975-miguel-benavides-susana-perez-armando-bianchi-ramon-veloz/El%20otro%20Francisco%2C%20Pel%C3%ADcula%20%23126%20A%C3%B1o%201975%20Miguel%20Benavides%20Susana%20P%C3%A9rez%20Armando%20Bianchi%20Ram%C3%B3n%20Veloz.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Miguel Benavides", role: "Francisco" },
      { name: "Alina Sánchez", role: "" },
      { name: "Ramón Veloz", role: "" },
      { name: "Adolfo Llauradó", role: "" },
      { name: "Margarita Balboa", role: "" },
      { name: "Susana Pérez", role: "" },
      { name: "Armando Bianchi", role: "" },
      { name: "Alden Knight", role: "" }
    ],
    notes: "País: Cuba. Producción: ICAIC. Guion: Sergio Giral, con la colaboración de Julio García Espinosa y Tomás Gutiérrez Alea, a partir de la novela «Francisco» (1839) de Anselmo Suárez y Romero. Fotografía: Livio Delgado (blanco y negro). Alguna fuente la fecha en 1974. La copia disponible tiene resolución baja (320×224)."
  },
  {
    id: "un-dia-de-noviembre-1972",
    addedAt: "2026-12-08",
    title: "Un día de noviembre",
    year: 1972,
    director: "Humberto Solás",
    poster: posterUnDiaDeNoviembre,
    duration: "93 min",
    genre: ["Drama"],
    synopsis: "Esteban, un revolucionario que participó en la lucha clandestina, recibe un diagnóstico que parece mortal y se ve empujado a repasar su vida militante y sus relaciones personales. Ni el reencuentro con antiguos compañeros ni el nuevo vínculo amoroso que inicia le dan las respuestas que busca, hasta que una conversación con un combatiente herido le devuelve cierta claridad.",
    videoUrl: "https://archive.org/download/un-dia-de-noviembre-pelicula-121-ano-1972.-raquel-revuelta-gildo-torres-eslinda-nunez-omar-valdes/Un%20d%C3%ADa%20de%20noviembre%2C%20Pel%C3%ADcula%20%23121%20A%C3%B1o%201972.%20Raquel%20Revuelta%2C%20Gildo%20Torres%20Eslinda%20Nu%C3%B1ez%20Omar%20Vald%C3%A9s.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Gildo Torres", role: "Esteban" },
      { name: "Eslinda Núñez", role: "" },
      { name: "Raquel Revuelta", role: "" },
      { name: "Silvia Planas", role: "" },
      { name: "Alicia Bustamante", role: "" },
      { name: "Miguel Benavides", role: "" },
      { name: "Omar Valdés", role: "" },
      { name: "Miriam Learra", role: "" },
      { name: "Luis Otaño", role: "" },
      { name: "Jorge Fraga", role: "" }
    ],
    notes: "País: Cuba. Producción: ICAIC. Guion: Humberto Solás y Nelson Rodríguez. Fotografía: Pablo Martínez (blanco y negro). Música: Leo Brouwer. Montaje: Nelson Rodríguez. Sonido: Jerónimo Labrada. Otras fuentes dan una duración de 110 minutos; la copia disponible dura 93 minutos."
  },
  {
    id: "la-tierra-y-el-cielo-1976",
    addedAt: "2026-12-24",
    title: "La tierra y el cielo",
    year: 1976,
    director: "Manuel Octavio Gómez",
    poster: posterLaTierraYElCielo,
    duration: "84 min",
    genre: ["Drama", "Histórico"],
    synopsis: "Pedro Limón, nacido en Cuba de padres haitianos, vuelve a su pueblo después de muchos años y lo encuentra cambiado. Recuerda la dura vida de los braceros haitianos, la repatriación forzosa que lo separó de sus padres, su paso por la guerrilla de la Sierra Maestra y su amistad con Aristón, heredero de las tradiciones mágicas de su religión. Al final tendrá que elegir entre el mundo mágico y el mundo real.",
    videoUrl: "https://archive.org/download/la-tierra-y-el-cielo-pelicula-130-ano-1976.-samuel-claxton-tito-junco-martha-jean-claude/La%20Tierra%20y%20el%20Cielo%2C%20Pel%C3%ADcula%20%23130%20A%C3%B1o%201976.%20Samuel%20Claxton%2C%20Tito%20Junco%2C%20Martha%20Jean%20Claude.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Samuel Claxton", role: "" },
      { name: "Tito Junco", role: "" },
      { name: "José Díaz Diosnier", role: "" },
      { name: "Idelfonso Tamayo", role: "" },
      { name: "Martha Jean Claude", role: "" },
      { name: "Manuel Porto", role: "" }
    ],
    notes: "País: Cuba. Producción: ICAIC; productor, Humberto Hernández (ENDAC). Guion de Antonio Benítez Rojo y Manuel Octavio Gómez, a partir de un relato de Benítez Rojo (ENDAC y Festival de San Sebastián). Fotografía: Livio Delgado. Música: Sergio Vitier. Montaje: Nelson Rodríguez (ENDAC y Festival de San Sebastián). Sonido: Ricardo Istuera. Dirección artística: Luis Lacosta (ENDAC). En color. Hablada en español y en criollo haitiano; gran parte del reparto eran miembros no profesionales de la comunidad haitiana de Cuba (entrevista al director en Jump Cut). Sección Oficial del Festival de San Sebastián de 1977. Año: 1976 según ENDAC y el título del ítem de archive.org; San Sebastián y TMDB dan 1977. Duración: 84 min en la copia de archive.org; ENDAC y San Sebastián dan 87 min. No se ha encontrado qué personaje hace cada actor."
  },
];

// ══════════════════════════════════════
// DÉCADA DE 1980s
// ══════════════════════════════════════

const movies1980s: Movie[] = [
  {
    id: "guardafronteras-1980",
    addedAt: "2026-11-02",
    title: "Guardafronteras",
    year: 1980, // provisional: TMDB, IMDb y la Filmoteca checa dan 1980; Wikipedia y AllMovie dan 1981
    director: "Octavio Cortázar",
    poster: posterGuardafronteras,
    duration: "120 min",
    genre: ["Drama", "Bélico"],
    synopsis: "Un grupo de jóvenes reclutas de las fuerzas armadas cubanas es destinado a defender una posición estratégica en el norte de la isla. Su relación tensa con el sargento cambia cuando descubren su lado humano durante el entrenamiento y aprenden la disciplina en las duras condiciones del puesto.",
    videoUrl: "https://archive.org/download/guardafronteras-1980-pelicula-cubana/GUARDAFRONTERAS%20(1980)%20%E2%A7%B8%20PELICULA%20CUBANA.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Tito Junco", role: "" },
      { name: "Javier González", role: "" },
      { name: "Idalia Anreus", role: "" }
    ],
    notes: "País: Cuba. Dirección de Octavio Cortázar. Tito Junco obtuvo el premio al mejor actor en el 12.º Festival Internacional de Cine de Moscú (1981). Año provisional: 1980 según TMDB, IMDb y la Filmoteca checa; 1981 según Wikipedia y AllMovie."
  },
  {
    id: "la-vida-en-rosa",
    addedAt: "2026-11-01",
    title: "La vida en rosa",
    year: 1989,
    director: "Rolando Díaz",
    poster: posterLaVidaEnRosa,
    duration: "80 min",
    genre: ["Drama"], // género por verificar
    synopsis: "Película cubana dirigida por Rolando Díaz y estrenada en 1989, protagonizada por Tony Cortés, María de los Ángeles Santana y Lavinia Castro.",
    videoUrl: "https://archive.org/download/pelicula-cubana-la-vida-en-rosa/Pelicula%20Cubana%20La%20Vida%20En%20Rosa.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Tony Cortés", role: "" },
      { name: "María de los Ángeles Santana", role: "" },
      { name: "Lavinia Castro", role: "" },
      { name: "Manuel Porto", role: "" }
    ],
    notes: "País: Cuba (coproducción cubano-francesa, según la copia). Título en francés: La Vie en rose. Dirección de Rolando Díaz."
  },
  {
    id: "una-casa-colonial",
    addedAt: "2026-11-01",
    title: "Una casa colonial",
    year: 1984,
    director: "Miguel Torres",
    poster: posterUnaCasaColonial,
    duration: "82 min",
    genre: ["Comedia", "Romance"],
    synopsis: "Versión cinematográfica de la obra teatral homónima de Nicolás Dorr, concebida por su director como una comedia sentimental que busca más la sonrisa que la risa.",
    videoUrl: "https://archive.org/download/pelicula-cubana-una-casa-colonial/Peli%CC%81cula%20Cubana%20Una%20Casa%20Colonial.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "María de los Ángeles Santana", role: "" },
      { name: "Parmenia Silva", role: "" },
      { name: "Juan Carlos Romero", role: "" },
      { name: "Alberto Pujol", role: "" },
      { name: "Lili Rentería", role: "" },
      { name: "Annia Linares", role: "" }
    ],
    notes: "País: Cuba. Dirección de Miguel Torres, versión de la obra teatral de Nicolás Dorr. Producción de los Estudios Cinematográficos del Instituto Cubano de Radio y Televisión, filmada en 16 mm."
  },
  {
    id: "cartas-del-parque",
    addedAt: "2026-11-01",
    title: "Cartas del parque",
    year: 1988,
    director: "Tomás Gutiérrez Alea",
    poster: posterCartasDelParque,
    duration: "92 min",
    genre: ["Drama", "Romance", "Histórico"],
    synopsis: "Cuba, 1913. Dos jóvenes tímidos que se gustan contratan a un poeta para que escriba las cartas de amor que ellos no se atreven a escribir. El poeta, como Cyrano, acaba atrapado en un triángulo amoroso. Basada en un relato original de Gabriel García Márquez.",
    videoUrl: "https://archive.org/download/pelicula-cubana-cartas-del-parque/Peli%CC%81cula%20Cubana%20Cartas%20del%20parque.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Víctor Laplace", role: "" },
      { name: "Ivonne López Arenal", role: "" },
      { name: "Miguel Paneque", role: "" },
      { name: "Mirta Ibarra", role: "" },
      { name: "Adolfo Llauradó", role: "" },
      { name: "Elio Mesa", role: "" },
      { name: "Paula Alí", role: "" },
      { name: "Raúl Eguren", role: "" }
    ],
    notes: "País: Cuba. Dirección de Tomás Gutiérrez Alea; guion de Gutiérrez Alea y Gabriel García Márquez. Fotografía: Mario García Joya. Candidata de Cuba al Óscar a mejor película de habla no inglesa (61.ª edición), sin llegar a ser nominada."
  },
  {
    id: "inutil-muerte-socio-manolo",
    addedAt: "2026-10-31",
    title: "La inútil muerte de mi socio Manolo",
    year: 1989,
    director: "Julio García Espinosa",
    poster: posterInutilMuerteSocioManolo,
    duration: "80 min",
    genre: ["Drama"],
    synopsis: "Cheo se reencuentra con Manolo, un viejo amigo al que hacía mucho que no veía. Entre copas lo celebran, recuerdan su pasado juntos y repasan lo que ha sido la Revolución, mientras ambos hacen balance de sus vidas.",
    videoUrl: "https://archive.org/download/pelicula-cubana-la-inutil-muerte-de-mi-socio-manolo/Peli%CC%81cula%20Cubana%20La%20inu%CC%81til%20muerte%20de%20mi%20socio%20Manolo.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Mario Balmaseda", role: "Manolo" },
      { name: "Pedro Rentería", role: "Cheo Malanga" },
      { name: "Ikay Romay", role: "El Sueño" }
    ],
    notes: "País: Cuba. Dirección y guion de Julio García Espinosa. Estreno: 5 de diciembre de 1989."
  },
  {
    id: "gallego",
    addedAt: "2026-10-30",
    title: "Gallego",
    year: 1988,
    director: "Manuel Octavio Gómez",
    poster: posterGallego,
    duration: "129 min",
    genre: ["Drama", "Histórico"],
    synopsis: "En 1916, Manuel, un adolescente gallego, emigra de su aldea a Cuba en busca de una vida mejor. La película sigue su trayectoria hasta los años sesenta y, a través de él, retrata a los miles de españoles que cruzaron el Atlántico y contribuyeron a dar forma a la isla, que acaba convirtiéndose en su segunda patria.",
    videoUrl: "https://archive.org/download/pelicula-cubana-gallego/Peli%CC%81cula%20Cubana%20Gallego.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Sancho Gracia", role: "" },
      { name: "Jorge Sanz", role: "" },
      { name: "Francisco Rabal", role: "" },
      { name: "Manuel Galiana", role: "" },
      { name: "Fiorella Faltoyano", role: "" },
      { name: "Linda Mirabal", role: "" },
      { name: "Alberto Pedro", role: "" },
      { name: "Leticia Herrera", role: "" },
      { name: "Antonio Ferrandis", role: "" },
      { name: "Álvaro de Luna", role: "" },
      { name: "Rosalía Dans", role: "" },
      { name: "César Diéguez", role: "" },
      { name: "Lorenzo Castillo", role: "" },
      { name: "Raúl Eguren", role: "" }
    ],
    notes: "País: coproducción Cuba–España. También conocida como El Gallego. Último largometraje de Manuel Octavio Gómez."
  },
  {
    id: "patakin",
    addedAt: "2026-10-30",
    title: "¡Patakín! quiere decir ¡fábula!",
    year: 1982, // año por verificar: fuentes dan 1981-1985
    director: "Manuel Octavio Gómez",
    poster: posterPatakin,
    duration: "94 min",
    genre: ["Comedia", "Musical", "Fantasía"],
    synopsis: "Fábula musical que traslada a la Cuba socialista contemporánea a los dioses del panteón yoruba. Shangó, seductor y holgazán encantador, vive con Candelaria pero desea a Caridad, la novia de Oggún, un tractorista ejemplar de una granja colectiva. Basada en los patakines —las fábulas de la tradición yoruba—, la película mezcla el musical hollywoodense de los años cincuenta, la herencia del teatro bufo cubano y una música de aire cercano a la bossa nova, con una mirada crítica y humorística sobre el machismo cubano.",
    videoUrl: "https://archive.org/download/pelicula-cubana-patakin_202611/Peli%CC%81cula%20Cubana%20Patakin.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Miguel Benavides", role: "" },
      { name: "Asenet Rodríguez", role: "" },
      { name: "Enrique Arredondo", role: "" }
    ],
    notes: "País: Cuba. Producción: ICAIC. Guion de Manuel Octavio Gómez, a partir de la obra teatral de Eugenio Hernández Espinosa. Considerada por la crítica como el primer musical cubano (J. Hoberman, Village Voice)."
  },
  {
    id: "cecilia",
    addedAt: "2025-12-28",
    title: "Cecilia",
    year: 1982,
    director: "Humberto Solás",
    poster: posterCecilia,
    duration: "127 min",
    genre: ["Drama", "Romance", "Histórico"],
    synopsis: "En la Cuba colonial del siglo XIX, Cecilia Valdés, una bella mulata, se enamora de Leonardo, un joven criollo blanco, sin saber que son medio hermanos. Una historia de pasión, tragedia y desigualdad social.",
    awards: [
      { name: "Festival de La Habana", year: 1982, category: "Gran Premio Coral" },
      { name: "Festival de Cartagena", year: 1983, category: "Mejor Película" }
    ],
    trailerUrl: 'https://www.youtube.com/embed/xg8Fbj4nA1I',
    videoUrl: 'https://archive.org/download/cecilia_202601/Cecilia.mp4',
    cast: [
      { name: "Daisy Granados", role: "Cecilia Valdés" },
      { name: "Imanol Arias", role: "Leonardo Gamboa" },
      { name: "Raquel Revuelta", role: "Doña Rosa" },
      { name: "Gerardo Riverón", role: "" },
      { name: "Miguel Benavides", role: "" },
      { name: "Eslinda Núñez", role: "" },
      { name: "Nelson Villagra", role: "Don Cándido Gamboa" },
      { name: "José Antonio Rodríguez", role: "" },
      { name: "Linda Mirabal", role: "" },
      { name: "Antonia Valdés", role: "" },
      { name: "Alicia Bustamante", role: "" },
      { name: "César Évora", role: "" },
      { name: "Omara Portuondo", role: "Mercedes (cameo musical)" },
      { name: "María Regla Gutiérrez", role: "" },
      { name: "Elio Mesa", role: "" },
      { name: "Miriam Socarrás", role: "" },
      { name: "Alejandro Lugo", role: "" },
      { name: "Enrique Almirante", role: "" },
      { name: "Mayda Limonta", role: "" },
      { name: "Ángel Toraño", role: "" },
      { name: "Hilda Oates", role: "" },
      { name: "Alfredo Mayo", role: "General Vives" },
      { name: "Adolfo Llauradó", role: "" }
    ],
    notes: "Basada en la novela clásica de Cirilo Villaverde."
  },
  {
    id: "amada",
    addedAt: "2026-10-21",
    title: "Amada",
    year: 1983,
    director: "Humberto Solás",
    poster: posterAmada,
    duration: "105 min",
    genre: ["Drama", "Romance", "Histórico"],
    synopsis: "La Habana, 1914, cuando estalla la Primera Guerra Mundial. Amada, una joven burguesa casada y de costumbres conservadoras, vive atrapada en un mundo decadente que ha perdido su sentido. Su primo Marcial, inquieto e inconformista, intenta sacarla de él, y entre ambos surge una pasión que desafía las normas de su clase. Adaptación de la novela La esfinge, de Miguel de Carrión, con música de Leo Brouwer.",
    awards: [
      { name: "Festival de Cine Iberoamericano de Huelva", year: 1983, category: "Premio de Actuación — Eslinda Núñez" },
      { name: "UNEAC", year: 1983, category: "Premio de Actuación — Eslinda Núñez" },
    ],
    videoUrl: "https://archive.org/download/amada_202601/Amada.mp4",
    trailerUrl: "",
    cast: [
      { name: "Eslinda Núñez", role: "Amada" },
      { name: "César Évora", role: "" },
      { name: "Silvia Planas", role: "" },
      { name: "Andrés Hernández", role: "" },
      { name: "Oneida Hernández", role: "" },
      { name: "Gerardo Riverón", role: "" },
      { name: "Mónica Guffanti", role: "" },
      { name: "Georgina Almanza", role: "" },
      { name: "Elio Mesa", role: "" },
      { name: "Fela Jar", role: "" },
    ],
  },
  {
    id: "pajaros-escopeta",
    addedAt: "2025-12-28",
    title: "Los pájaros tirándole a la escopeta",
    year: 1984,
    director: "Rolando Díaz",
    poster: posterLosPajaros,
    duration: "90 min",
    genre: ["Comedia", "Romance"],
    synopsis: "Emilito y Magdalena, una pareja de jóvenes, deciden presentarse a sus familias. Pronto descubren que la madre de él, divorciada, y el padre de ella, viudo, también han empezado una relación, y los celos y los prejuicios de cada casa ponen a prueba a las dos parejas.",
    videoUrl: 'https://archive.org/download/los-pajaros-tirandole-a-la-escopeta/Los%20pajaros%20tirandole%20a%20la%20escopeta.mp4',
    trailerUrl: 'https://www.youtube.com/embed/yUUzGFLx7jY',
    awards: [
      { name: "Festival Internacional del Nuevo Cine Latinoamericano de La Habana", year: 1984, category: "Tercer premio Coral (compartido con Se permuta)" }
    ],
    cast: [
      { name: "Reinaldo Miravalles", role: "" },
      { name: "Consuelo Vidal", role: "" },
      { name: "Alberto Pujol", role: "" },
      { name: "Beatriz Valdés", role: "" },
      { name: "Silvia Planas", role: "" },
      { name: "Néstor Jiménez", role: "" },
      { name: "Filiberto Romero", role: "" },
      { name: "Carlos Gómez", role: "" },
      { name: "José Blanco", role: "" },
      { name: "Ana Domínguez", role: "" },
      { name: "Pedro Fernández", role: "" },
      { name: "Roberto Viña", role: "" }
    ],
    notes: "País: Cuba (producción ICAIC). Guion de Rolando Díaz. Reparto según ENDAC, confirmado en lo principal por FilmAffinity y TheTVDB. Según ENDAC, recibió además en el Festival de Cine de Cartagena (1984) la Catalina de Oro a la mejor película, al mejor guion, al mejor actor (Alberto Pujol) y a la mejor actriz de reparto (Silvia Planas); el premio a la mejor actriz (Consuelo Vidal) en la I Bienal de Cine de Bogotá (1984), y el de mejor película de habla hispana en la Semana de Cine de Autor de Benalmádena (1986). Una de las comedias cubanas más populares de la década."
  },
  {
    id: "se-permuta",
    addedAt: "2025-12-28",
    title: "Se permuta",
    year: 1984,
    director: "Juan Carlos Tabío",
    poster: posterSePermuta,
    duration: "100 min",
    genre: ["Comedia", "Sátira"],
    synopsis: "Gloria vive en un apartamento pequeño en Centro Habana y sueña con mudarse a un lugar mejor. A través de una cadena de permutas de viviendas, la película satiriza la burocracia y las aspiraciones de la clase media cubana.",
    trailerUrl: 'https://www.youtube.com/embed/2-0en0M6YCA',
    videoUrl: 'https://archive.org/download/1983-se-permuta/1983_Se%20Permuta.mp4',
    awards: [
      { name: "Festival de La Habana", year: 1984, category: "Premio del Público" }
    ],
    cast: [
      { name: "Rosita Fornés", role: "Gloria" },
      { name: "Isabel Santos", role: "Yolanda" },
      { name: "Mario Balmaseda", role: "" },
      { name: "Ramón Veloz", role: "" },
      { name: "Silvia Planas", role: "" },
      { name: "Reynaldo Cruz", role: "" },
      { name: "Mirta Ibarra", role: "" },
      { name: "Manuel Porto", role: "" },
      { name: "Maritza Rodríguez", role: "" }
    ],
    notes: "Una de las comedias cubanas más populares y queridas de los 80s."
  },
  {
    id: "en-tres-y-dos",
    addedAt: "2025-12-28",
    title: "En tres y dos",
    year: 1985,
    director: "Rolando Díaz",
    poster: posterEnTresYDos,
    duration: "100 min",
    genre: ["Comedia", "Drama", "Deportivo"],
    synopsis: "Una comedia deportiva que sigue las peripecias de un equipo de béisbol cubano y su entrenador. La película captura con humor y sensibilidad el mundo del deporte nacional cubano.",
    videoUrl: 'https://archive.org/download/en.-tres.-y.-dos/En.Tres.Y.Dos.mp4',
    awards: [
      { name: "Festival de La Habana", year: 1985, category: "Premio del Público" }
    ],
    cast: [
      { name: "Samuel Claxton", role: "El entrenador" },
      { name: "Mario Balmaseda", role: "" },
      { name: "Luis Alberto García", role: "" },
      { name: "Luis Alberto García (hijo)", role: "" },
      { name: "Elvira Cervera", role: "" },
      { name: "Enrique Molina", role: "" },
      { name: "Frank González", role: "" }
    ],
    notes: "Una de las películas de béisbol más queridas del cine cubano."
  },
  {
    id: "una-novia-para-david",
    addedAt: "2025-12-29",
    title: "Una novia para David",
    year: 1985,
    director: "Orlando Rojas",
    poster: posterNoviaDavid,
    duration: "103 min",
    genre: ["Comedia", "Romance"],
    synopsis: "David busca novia y se debate entre Olga, espectacular pero superficial, y Ofelia, su compañera intelectual con quien tiene una conexión profunda.",
    videoUrl: "https://archive.org/download/una-novia-para-david/Una%20Novia%20Para%20David.mp4",
    trailerUrl: "https://www.youtube.com/embed/-G-2kTjx25M",
    awards: [
      { name: "Festival de La Habana", year: 1985, category: "Premio de la Popularidad" }
    ],
    cast: [
      { name: "Jorge Luis Álvarez", role: "David" },
      { name: "María Isabel Díaz", role: "Ofelia" },
      { name: "Edith Massola", role: "Olga" },
      { name: "Rolando Tarajano", role: "" },
      { name: "Ana Viña", role: "" },
      { name: "Thais Valdés", role: "" }
    ]
  },
  {
    id: "vampiros-habana",
    addedAt: "2025-12-28",
    title: "¡Vampiros en La Habana!",
    year: 1985,
    director: "Juan Padrón",
    poster: posterVampirosHabana,
    duration: "69 min",
    genre: ["Animación", "Comedia"],
    synopsis: "Cuba, años treinta. Joseph Amadeus von Drácula, «Pepito», vive en La Habana junto a su tío Werner, un científico que ha creado una fórmula que protege a los vampiros de la luz del sol. Las dos grandes organizaciones vampíricas del mundo, la mafia de Chicago de Johnny Terrori y el Grupo Vampiro europeo, se lanzan a por ella: unos quieren comercializarla como «Vampisol», otros destruirla para proteger su negocio. Con el tío asesinado, Pepito huye de gánsteres, vampiros europeos y policías del régimen de Machado hasta que encuentra la forma de que la fórmula deje de ser negocio de nadie. Es una comedia de animación para adultos con carga política.",
    videoUrl: "https://archive.org/download/vampiros-en-la-habana-4-k-high-definition-j-8iq-ucmp-dko/Vampiros%20En%20La%20Habana%204K%20High%20Definition%20%5Bj8iqUcmpDKo%5D.mp4",
    trailerUrl: 'https://www.youtube.com/embed/g5AQB02LdVw',
    awards: [
      { name: "Encuesta Noticine.com", year: 2009, category: "Top 100 Mejores Películas Iberoamericanas" },
      { name: "Festival de La Habana", year: 1985, category: "Tercer Premio Coral" },
      { name: "IX Festival Internacional de Cine de Quito", year: 1986, category: "Diploma de Honor" },
      { name: "Festival Cinematográfico de la Casa de la Cultura de Laognan (Francia)", year: 1986, category: "Medalla George Brassans" }
    ],
    cast: [
      { name: "Manuel Marín", role: "Pepito (voz)" },
      { name: "Frank González", role: "Drácula (voz)" },
      { name: "Margarita Agüero", role: "Lola (voz)" },
      { name: "Mirella Guillot", role: "" },
      { name: "Carmen Solar", role: "" },
      { name: "Juan Padrón", role: "voz (cameo del director)" },
      { name: "Irela Bravo", role: "" },
      { name: "Carlos González", role: "" },
      { name: "Krikor Melikyan", role: "" },
      { name: "Christine Schnell", role: "" }
    ],
    notes: "Segundo largometraje animado de Juan Padrón, creador de Elpidio Valdés. Guion: Juan Padrón y Ernesto Padrón. Música: Arturo Sandoval (trompeta). Fotografía: Julio Simoneau. Montaje: Rosa María Carreras. Coproducción del ICAIC, Radio Televisión Española y Durniock. En 2009, Noticine la situó en el puesto 50 de su lista de los 100 mejores títulos del cine iberoamericano, única película animada de la lista. Tuvo una secuela: Más vampiros en La Habana (2003). Copia alojada en archive.org con autorización de los titulares de los derechos.",
    backdrop: heroVampiros,
  },
  {
    id: "un-hombre-de-exito",
    addedAt: "2025-12-28",
    title: "Un hombre de éxito",
    year: 1986,
    director: "Humberto Solás",
    poster: posterHombreExito,
    duration: "120 min",
    genre: ["Drama", "Histórico"],
    synopsis: "Javier es un joven ambicioso que traiciona sus ideales revolucionarios para escalar posiciones durante las décadas del 30 al 50 en Cuba. Un retrato mordaz del oportunismo político.",
    awards: [
      { name: "Festival de La Habana", year: 1986, category: "Premio Coral" },
      { name: "Festival de Biarritz", year: 1987, category: "Premio del Público" }
    ],
    videoUrl: "https://archive.org/download/un-hombre-de-exito/Un%20Hombre%20De%20%C3%89xito.mp4",
    cast: [
      { name: "César Évora", role: "Javier" },
      { name: "Raquel Revuelta", role: "" },
      { name: "Daisy Granados", role: "" },
      { name: "Jorge Trinchet", role: "Darío" },
      { name: "Rubens de Falco", role: "" },
      { name: "Mabel Roch", role: "" },
      { name: "Miguel Navarro", role: "" },
      { name: "Omar Valdés", role: "" },
      { name: "Carlos Cruz", role: "" },
      { name: "Isabel Moreno", role: "" }
    ],
    notes: "Una de las películas cubanas más críticas con el oportunismo político."
  },
  {
    id: "clandestinos",
    addedAt: "2025-12-28",
    title: "Clandestinos",
    year: 1987,
    director: "Fernando Pérez",
    poster: posterClandestinos,
    duration: "100 min",
    genre: ["Drama", "Histórico", "Romance"],
    synopsis: "La Habana, finales de los años cincuenta. Ernesto, joven miembro de la resistencia urbana contra la dictadura de Batista, sale de la cárcel tras ser encarcelado por su militancia. Poco después conoce a Nereida, una muchacha a la que al principio mira con desconfianza y que acaba integrándose en el grupo clandestino que él dirige. Entre los riesgos de cada acción, entre ambos nace una historia de amor que el peligro vuelve a la vez más intensa y más frágil. Inspirada en hechos reales de la lucha clandestina entre 1956 y 1958, pero contada como ficción, la ópera prima de Fernando Pérez, con guion de Jesús Díaz, prefiere la dimensión humana a la crónica histórica: una pareja, una causa y el precio de la lealtad.",
    awards: [
      { name: "Festival del Nuevo Cine Latinoamericano de La Habana", year: 1987, category: "Premio Coral a la mejor ópera prima" },
      { name: "Festival del Nuevo Cine Latinoamericano de La Habana", year: 1987, category: "Mejor actriz — Isabel Santos" },
      { name: "Festival de Cartagena", year: 1988, category: "India Catalina a la mejor película" },
      { name: "Festival de Cartagena", year: 1988, category: "Mejor actor — Luis Alberto García" },
      { name: "Festival de Tashkent", year: 1988, category: "Mejor primera película" },
      { name: "Festival de San Juan (Puerto Rico)", year: 1988, category: "Mejor guion" }
    ],
    videoUrl: "https://archive.org/download/clandestinos-01/Clandestinos01.mp4",
    trailerUrl: "https://www.youtube.com/embed/E5UI-pav-Xo",
    cast: [
      { name: "Luis Alberto García (hijo)", role: "Ernesto" },
      { name: "Isabel Santos", role: "Nereida" },
      { name: "Susana Pérez", role: "" },
      { name: "Amado del Pino", role: "" },
      { name: "Rolando Tarajano", role: "" },
      { name: "René Losada", role: "" },
      { name: "Miguel Gutiérrez", role: "" },
      { name: "Miguel Navarro", role: "" }
    ],
    notes: "Ópera prima de Fernando Pérez. Guion de Jesús Díaz. Producción ICAIC."
  },
  {
    id: "plaff",
    addedAt: "2025-12-28",
    title: "Plaff o Demasiado miedo a la vida",
    year: 1988,
    director: "Juan Carlos Tabío",
    poster: posterPlaff,
    duration: "87 min",
    genre: ["Comedia", "Sátira"],
    synopsis: "Concha, una viuda hipocondríaca y supersticiosa, vive atormentada por misteriosos huevos que caen sobre ella. Una comedia negra que satiriza los miedos irracionales.",
    awards: [
      { name: "Festival de La Habana", year: 1988, category: "Premio Coral a la Comedia" },
      { name: "Festival de Bogotá", year: 1989, category: "Mejor Película" }
    ],
    videoUrl: "https://archive.org/download/plaff-pelicula-cubana./Plaff%20-%20Pel%C3%ADcula%20cubana..mp4",
    trailerUrl: "https://www.youtube.com/embed/7toSR5w4YEE",
    cast: [
      { name: "Daisy Granados", role: "Concha" },
      { name: "Thais Valdés", role: "Clarita" },
      { name: "Raúl Pomares", role: "" },
      { name: "Luis Alberto García (hijo)", role: "José Ramón" },
      { name: "Jorge Cao", role: "" },
      { name: "Alicia Bustamante", role: "" },
      { name: "Ana Vivian Mora", role: "" },
      { name: "Rolando Núñez", role: "" },
      { name: "Natasha Díaz", role: "" },
      { name: "Blanquita Contreras", role: "" },
      { name: "Miriam Socarrás", role: "" },
      { name: "Néstor Jiménez", role: "" },
      { name: "Jacqueline Arenal", role: "" }
    ],
    notes: "Título onomatopéyico que representa el sonido de los huevos al caer. Las fuentes dan duraciones de entre 90 y 110 minutos; la copia disponible dura 87 minutos."
  },
  {
    id: "bella-alhambra",
    addedAt: "2025-12-28",
    title: "La bella del Alhambra",
    year: 1989,
    director: "Enrique Pineda Barnet",
    poster: posterBellaAlhambra,
    duration: "108 min",
    genre: ["Drama", "Musical", "Histórico"],
    synopsis: "La historia de Rachel, una joven mulata que sueña con convertirse en vedette del famoso teatro Alhambra de La Habana a principios del siglo XX.",
    awards: [
      { name: "Premio Goya", year: 1990, category: "Mejor Película Extranjera de Habla Hispana" },
      { name: "Festival de La Habana", year: 1989, category: "Gran Premio Coral" }
    ],
    videoUrl: "https://archive.org/download/la-bella-del-alhambra-vcd/La%20Bella%20del%20Alhambra%20VCD.mp4",
    trailerUrl: "https://www.youtube.com/embed/xWEimAgTGic",
    cast: [
      { name: "Beatriz Valdés", role: "Rachel" },
      { name: "César Évora", role: "" },
      { name: "Omar Valdés", role: "Federico" },
      { name: "Isabel Moreno", role: "" },
      { name: "Jorge Martínez", role: "" },
      { name: "Miguel Gutiérrez", role: "" },
      { name: "Miguel Navarro", role: "" },
      { name: "Carlos Cruz", role: "Adolfito" }
    ],
    notes: "Ganadora del primer Goya a Mejor Película Extranjera de Habla Hispana."
  },
  {
    id: "papeles-secundarios",
    addedAt: "2025-12-28",
    title: "Papeles secundarios",
    year: 1989,
    director: "Orlando Rojas",
    poster: posterPapelesSecundarios,
    duration: "95 min",
    genre: ["Drama"],
    synopsis: "Un grupo de actores de teatro enfrenta las dificultades de ensayar una obra mientras lidian con sus propios dramas personales.",
    awards: [
      { name: "Festival de La Habana", year: 1989, category: "Premio Coral" }
    ],
    videoUrl: "https://archive.org/download/papeles-secundarios/Papeles%20Secundarios.mp4",
    trailerUrl: "",
    cast: [
      { name: "Luisa Pérez Nieto", role: "Mirtha" },
      { name: "Ernesto Tapia", role: "Pablo" },
      { name: "Juan Luis Galiardo", role: "Alejandro" },
      { name: "Rosita Fornés", role: "Rosa" },
      { name: "Leonor Arocha", role: "María" },
      { name: "Carlos Cruz", role: "López Treto" },
      { name: "Cristóbal González", role: "Bebo" },
      { name: "Miriam Socarrás", role: "Mulatonga" },
      { name: "Micheline Calvert", role: "Arpía" },
      { name: "María Isabel Díaz", role: "Beba" },
      { name: "Francisco Gattorno", role: "Ángel" },
      { name: "Elio Mesa", role: "Dilettante" },
      { name: "Leonor Borrero", role: "Loquita" },
      { name: "Paula Alí", role: "Comecandela" },
      { name: "Dolores Pedro", role: "Mery" },
      { name: "Susana Marrero", role: "Frustrada" },
      { name: "Fernando Bermúdez", role: "Filósofo" },
      { name: "Pedro Fernández", role: "Cheo" },
      { name: "Antonio Puelma", role: "Galán" },
      { name: "Hilda Rabilero", role: "Locutora" },
      { name: "Mario Balmaseda", role: "" }
    ],
    notes: "Una de las películas cubanas más importantes sobre el mundo teatral."
  },
  {
    id: "habanera-1984",
    addedAt: "2026-11-17",
    title: "Habanera",
    year: 1984,
    director: "Pastor Vega",
    poster: posterHabanera,
    duration: "103 min",
    genre: ["Drama"],
    synopsis: "Laura Durán es psiquiatra y confía en su trabajo y en sus papeles de esposa y madre. Su estabilidad se resquebraja cuando descubre que una joven paciente mantiene una relación con su marido, lo que afecta a su vida personal y profesional: su trato con colegas, pacientes y familia.",
    videoUrl: "https://archive.org/download/habanera-pelicula-cubana-1984-c-daisy-granados-y-dirigida-p-pastor-vega/%EF%BC%82HABANERA%EF%BC%82%20Pel%C3%ADcula%20Cubana%201984%20c%E2%A7%B8Daisy%20Granados%20y%20dirigida%20p%E2%A7%B8Pastor%20Vega.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Daisy Granados", role: "Laura Durán" },
      { name: "Adolfo Llauradó", role: "Carlos" },
      { name: "Marcia Barreto", role: "Leonor" },
      { name: "Ely Menz", role: "profesora" },
      { name: "César Évora", role: "José Luis" },
      { name: "Miguel Benavides", role: "el doctor" } // TODO: crear ficha de Miguel Benavides en actors.ts (y confirmar la grafía con los créditos)
    ],
    notes: "País: Cuba. Dirección de Pastor Vega. Año: 1984 según AllMovie y TV Guide y el título del item de archive.org."
  },
  {
    id: "capablanca-1986",
    addedAt: "2026-11-17",
    title: "Capablanca",
    year: 1986, // provisional: AllMovie y el item de archive.org dan 1986; TMDB y Liberfilm dan 1987 (probablemente el estreno)
    director: "Manuel Herrera",
    poster: posterCapablanca,
    duration: "85 min",
    genre: ["Biopic", "Drama", "Romance"],
    synopsis: "En 1925, el campeón cubano de ajedrez José Raúl Capablanca viaja a Moscú para disputar un torneo, en plena dictadura de Machado. La película sigue sus rivalidades con Lasker, Tartakower y Bogoliúbov, su amor imposible con la bailarina del Bolshói Sasha Mozhaeva y su derrota ante un jovencísimo Mijaíl Botvinnik en una partida simultánea.",
    videoUrl: "https://archive.org/download/capablanca-pelicula-cubana-1986/Capablanca%20Pelicula%20cubana%201986.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "César Évora", role: "Capablanca" },
      { name: "Galina Belyayeva", role: "Sasha Mozhaeva" },
      { name: "Eslinda Núñez", role: "" },
      { name: "Adolfo Llauradó", role: "" },
      { name: "Boris Nevzorov", role: "" },
      { name: "Javier Ávila", role: "" },
      { name: "Marina Yakovleva", role: "" },
      { name: "Beatriz Valdés", role: "" }
    ],
    notes: "País: Cuba (coproducción cubano-soviética). Dirección de Manuel Herrera. Año provisional: 1986 según AllMovie y el item de archive.org; 1987 según TMDB y Liberfilm."
  },
  {
    id: "hasta-cierto-punto-1983",
    addedAt: "2026-11-17",
    title: "Hasta cierto punto",
    year: 1983,
    director: "Tomás Gutiérrez Alea",
    poster: posterHastaCiertoPunto,
    duration: "112 min",
    genre: ["Drama", "Romance"],
    synopsis: "Un director de teatro comienza una relación con una trabajadora del puerto, pero su machismo complica la historia. La película explora los roles de género en Cuba y el choque entre el machismo y la imagen idealizada de la mujer liberada por la Revolución.",
    videoUrl: "https://archive.org/download/pelicula-cubana-completa-hasta-cierto-punto/PELICULA%20CUBANA%20(%20COMPLETA%20)%20Hasta%20Cierto%20Punto.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Óscar Álvarez", role: "" },
      { name: "Mirta Ibarra", role: "" },
      { name: "Omar Valdés", role: "" },
      { name: "Coralia Veloz", role: "" },
      { name: "Rogelio Blaín", role: "" },
      { name: "Ana Viña", role: "" }
    ],
    notes: "País: Cuba. Dirección de Tomás Gutiérrez Alea. Guion de Tomás Gutiérrez Alea, Serafín Quiñones y Juan Carlos Tabío. Estreno en EE. UU.: 13 de marzo de 1985."
  },
  {
    id: "polvo-rojo-1982",
    addedAt: "2026-11-27",
    title: "Polvo rojo",
    year: 1982,
    director: "Jesús Díaz",
    poster: posterPolvoRojo,
    duration: "107 min",
    genre: ["Drama"],
    synopsis: "En los primeros años de la Revolución, en el pueblo minero de Moa, en el oriente de Cuba, la planta de níquel levantada por los estadounidenses queda inactiva tras su nacionalización y muchos técnicos cubanos abandonan el país. Un ingeniero logra ponerla en marcha. Entre trabajadores e ingenieros, la película retrata los conflictos individuales y la lucha de clases de aquellos años.",
    videoUrl: "https://archive.org/download/pelicula-cubana-polvo-rojo-revolucion-y-conflicto-en-moa/Pel%C3%ADcula%20cubana%20-%20Polvo%20Rojo%20%EF%BD%9C%20Revoluci%C3%B3n%20y%20Conflicto%20en%20Moa.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Adolfo Llauradó", role: "" },
      { name: "René de la Cruz", role: "" },
      { name: "José Antonio Rodríguez", role: "" },
      { name: "Cristina Obín", role: "" },
      { name: "Tito Junco", role: "" },
      { name: "Rogelio Blaín", role: "" },
      { name: "Miguel Gutiérrez", role: "" },
      { name: "Carlos Moctezuma", role: "" }
    ],
    notes: "País: Cuba. Producción del ICAIC; producción general de Ricardo Ávila. Guion y dirección de Jesús Díaz; fotografía de Raúl Rodríguez; montaje de Justo Vega; música de José María Vitier. Presentada en la sección Nuevos Directores (fuera de competencia) del Festival de San Sebastián de 1982. Año: 1982 según San Sebastián, IMDb, WatchWhatWhere y el cartel (A/82), y estreno en Cuba en marzo de 1982; EcuRed y el Archivo Nacional del Cine checo la fechan en 1981. Duración: 107 min según el archivo de archive.org; 112 min según EcuRed y San Sebastián; 105 min según WatchWhatWhere. La copia de archive.org tiene una resolución de 1280×720 (imagen en 4:3 con bandas negras laterales). El reparto procede de EcuRed, San Sebastián, el cartel, IMDb y WatchWhatWhere; no se asocian actores a personajes."
  },
  {
    id: "amor-en-campo-minado-1987",
    addedAt: "2026-11-27",
    title: "Amor en campo minado",
    year: 1987,
    director: "Pastor Vega",
    poster: posterAmorEnCampoMinado,
    duration: "90 min",
    genre: ["Drama"],
    synopsis: "Brasil, 1964. Un intelectual de izquierda ve cerca su detención durante el golpe de Estado contra el presidente João Goulart. Mientras su mundo se derrumba, un enfrentamiento con su esposa lo deja al descubierto.",
    videoUrl: "https://archive.org/download/pelicula-cubana-amor-en-campo-minado-la-historia-de-amor/Pel%C3%ADcula%20cubana%20-%20Amor%20en%20Campo%20Minado%20%EF%BD%9C%20La%20historia%20de%20amor.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Daisy Granados", role: "" },
      { name: "Adolfo Llauradó", role: "" },
      { name: "Omar Valdés", role: "" },
      { name: "Lili Rentería", role: "" }
    ],
    notes: "País: Cuba. Dirección de Pastor Vega (EcuRed, IMDb, Rotten Tomatoes y criticsir). Producción del ICAIC según EcuRed, que es la única fuente consultada. Año: 1987 según TV Guide, IMDb, EcuRed y criticsir; la ficha de EcuRed también da 1964 como estreno, que es el año en que se ambienta la historia. Duración: 90 min según el archivo de archive.org; 100 min según EcuRed y criticsir, por lo que la copia podría estar recortada. La copia de archive.org tiene una resolución de 640×480 (4:3, con la imagen panorámica y bandas negras) y no muestra créditos de apertura. El reparto procede de TV Guide y EcuRed (que da Ana Lilia Rentería); no se asocian actores a personajes."
  },
  {
    id: "tiempo-de-amar-1983",
    addedAt: "2026-11-30",
    title: "Tiempo de amar",
    year: 1983,
    director: "Enrique Pineda Barnet",
    poster: posterTiempoDeAmar,
    duration: "85 min",
    genre: ["Drama", "Romance"],
    synopsis: "Octubre de 1962. El amor de Darío y Elena queda interrumpido cuando la Crisis de los Misiles obliga a la pareja a separarse y él es movilizado. Su historia avanza en paralelo a la de un grupo de milicianos, en un país que se prepara para lo peor.",
    videoUrl: "https://archive.org/download/pelicula-cubana-tiempo-de-amar/Pel%C3%ADcula%20cubana%20-%20Tiempo%20de%20amar.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Roberto Bertrand", role: "Darío" },
      { name: "Lili Rentería", role: "Elena" },
      { name: "Sergio González", role: "Tiburón" },
      { name: "Orlando Casín", role: "Tapia" },
      { name: "Javier González Gavilán", role: "Tony" },
      { name: "Carlos Cruz", role: "Gilberto" },
      { name: "Héctor Noas", role: "Sergio" },
      { name: "Alberto Pedro", role: "Chano" },
      { name: "Sirio Soto", role: "Chucho" },
      { name: "Mauricio Rentería", role: "Mayito" },
      { name: "Larisa Vega", role: "Charito" },
      { name: "Roberto Blanco", role: "Tío Jorge" },
      { name: "Pedro Rentería", role: "Pancho" },
      { name: "Raúl Pomares", role: "Julián" },
      { name: "Pedro Álvarez", role: "Padre" }
    ],
    notes: "País: Cuba. Producción del ICAIC (créditos de la copia y ENDAC); productor: Ricardo Ávila. La ficha de EcuRed añade a Antena 3 como productora, dato que no figura en los créditos y no se incluye. Guion: Miguel Cossío Woodward y Enrique Pineda Barnet, inspirado en la novela Brumario de Cossío Woodward. Dramaturgia: Gloria Parrado. Música: Leo Brouwer, con la Orquesta Sinfónica Nacional dirigida por Manuel Duchesne Cuzán. Fotografía: Raúl Rodríguez Cabrera. Edición: Justo Vega (créditos de la copia). Año: 1983 según EcuRed (ficha de la película), ENDAC, Cubacine y La Jiribilla; la biografía del director en EcuRed y Wikipedia dan 1981 y 90 min. Duración: 85 min en el archivo de archive.org, EcuRed y ENDAC. La copia de archive.org tiene una resolución de 704×480. El reparto y los personajes son los de los créditos de la copia, que acreditan como Ana Lilian Rentería a la protagonista (Lili Rentería) y como Héctor Suárez Noas a Héctor Noas."
  },
  {
    id: "de-tal-pedro-tal-astilla-1985",
    addedAt: "2026-12-02",
    title: "De tal Pedro, tal astilla",
    year: 1985,
    director: "Luis Felipe Bernaza",
    poster: posterDeTalPedroTalAstilla,
    duration: "85 min",
    genre: ["Comedia", "Romance"],
    synopsis: "En las montañas del Escambray, el ganadero Pedro Quijano compite con otro criador por los mejores resultados de su rebaño. La rivalidad desemboca en una comedia de enredos cuando los hijos de ambos se enamoran.",
    videoUrl: "https://archive.org/download/de-tal-pedro-tal-astilla/De%20tal%20Pedro%2C%20tal%20astilla.mp4",
    trailerUrl: "",
    awards: [
      { name: "Premios Caracol (UNEAC)", year: 1986, category: "Mejor Dirección" },
      { name: "Premios Caracol (UNEAC)", year: 1986, category: "Mejor Fotografía" },
      { name: "Revista Opina", year: 1986, category: "Premio Girasol de la Popularidad" },
      { name: "Festival de Cine de Cádiz", year: 1987, category: "Mejor Banda Sonora (Tony y Aneiro Taño)" }
    ],
    cast: [
      { name: "Reinaldo Miravalles", role: "Pedro Quijano" },
      { name: "Ana Viña", role: "" },
      { name: "Nancy González", role: "" },
      { name: "Gilberto Reyes", role: "" },
      { name: "Thais Valdés", role: "" },
      { name: "Néstor Rivero", role: "" },
      { name: "Hilario Peña", role: "" },
      { name: "Orlando Casín", role: "" },
      { name: "Tito Junco", role: "" }
    ],
    notes: "País: Cuba. Producción del ICAIC; productor: Ricardo Ávila. Según la comedia musical de Luis F. Bernaza, que parte de su documental Pedro Cero por ciento (1980). Argumento y guion: Luis F. Bernaza y Nelson Dorr, con la colaboración de Ana Viña y Raúl Rivero. Música: Toni Taño y Aneiro Taño; canciones de Alejandro García (Virulo) y Ángel Quintero. Fotografía: Jorge Haydú. Sonido: Ricardo Istueta. Edición: Mirita Lores (todo según los créditos de la copia). Año: 1985 según los créditos (MCMLXXXV), el cartel y ENDAC; EcuRed da 1986 como estreno, y FilmAffinity, TV Guide y Vértigo dan 1987. Duración: 85 min en la copia de archive.org; 90 min según EcuRed y ENDAC y 82 min según FilmAffinity, TV Guide y Vértigo. La copia de archive.org tiene una resolución de 640×480. Los créditos escriben Reynaldo Miravalles."
  },
  {
    id: "placido-1986",
    addedAt: "2026-12-04",
    title: "Plácido",
    year: 1986,
    director: "Sergio Giral",
    poster: posterPlacido,
    duration: "91 min",
    genre: ["Drama", "Histórico"],
    synopsis: "Matanzas, 1844. Gabriel de la Concepción Valdés, Plácido, poeta mulato de origen humilde, se debate entre las contradicciones raciales, políticas y humanas de su tiempo mientras las autoridades coloniales reprimen la llamada Conspiración de la Escalera, una supuesta conspiración de esclavos y libertos contra el gobierno español.",
    videoUrl: "https://archive.org/download/placido-pelicula-180-ano-1986.-jorge-villazon-mirtha-ibarra-rosita-fornes-miguel-benavides/Pl%C3%A1cido%2C%20Pel%C3%ADcula%20%23180%20A%C3%B1o%201986.%20Jorge%20Villaz%C3%B3n%2C%20Mirtha%20Ibarra%2C%20Rosita%20Forn%C3%A9s%2C%20Miguel%20Benavides.mp4",
    trailerUrl: "",
    awards: [
      { name: "Premios Caracol (UNEAC)", year: 1987, category: "Mejor Actuación Masculina (Jorge Villazón)" }
    ],
    cast: [
      { name: "Jorge Villazón", role: "" },
      { name: "Mirta Ibarra", role: "" },
      { name: "Rosita Fornés", role: "" },
      { name: "Miguel Benavides", role: "" },
      { name: "Ramoncito Veloz", role: "" },
      { name: "Miguel Gutiérrez", role: "" },
      { name: "Orlando Casín", role: "" },
      { name: "Ana Viña", role: "" },
      { name: "Alina Sánchez", role: "" },
      { name: "Miriam Socarrás", role: "" },
      { name: "Jorge Cao", role: "" },
      { name: "Alicia Bustamante", role: "" }
    ],
    notes: "País: Cuba. Producción: ICAIC (los créditos de la copia abren con «El Instituto Cubano del Arte e Industria Cinematográficos presenta» y cierran con Laboratorio icaic-color y © MCMLXXXVI). Productor: Evelio Delgado. Guion: Sergio Giral (Cubacine añade a Gerardo Fulleda); inspirada en la obra teatral Plácido, de Gerardo Fulleda León (créditos de la copia y EcuRed). Música: Sergio Vitier. Fotografía: Raúl Rodríguez. Montaje: Nelson Rodríguez. Año: 1986 según los créditos (MCMLXXXVI) y todas las fuentes. Duración: 91 min en la copia de archive.org, con créditos iniciales y finales completos; EcuRed, Cubacine y TV Guide dan 96 min. La copia tiene una resolución de 640×480 (4:3). Los créditos finales añaden como reparto a Miriam Socarrás, Jorge Cao y Alicia Bustamante, entre otros, sin indicar personajes. Premio Caracol de actuación masculina a Jorge Villazón (Cubacine y EcuRed)."
  },
  {
    id: "cabinda-1988",
    addedAt: "2026-12-05",
    title: "Cabinda",
    year: 1988,
    director: "Jorge Fuentes",
    poster: posterCabinda,
    duration: "82 min",
    genre: ["Bélico", "Drama"],
    synopsis: "Angola, finales de 1975. Mientras una directora de cine busca el argumento de su próxima película, la CIA prepara una invasión en gran escala contra Cabinda y las tropas cubanas se preparan para enfrentarla. La película reconstruye, con personajes de ficción, aquellos hechos históricos desde los dos lados del conflicto.",
    videoUrl: "https://archive.org/download/cabinda-pelicula-190-ano-1987.-carlos-cruz-oscar-de-los-reyes-oneida-hernandez-rene-de-la-cruz/Cabinda%2C%20Pel%C3%ADcula%20%23190%20A%C3%B1o%201987.%20Carlos%20Cruz%2C%20Oscar%20de%20los%20Reyes%2C%20Oneida%20Hern%C3%A1ndez%2C%20Ren%C3%A9%20de%20la%20Cruz.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Carlos Cruz", role: "" },
      { name: "Óscar de los Reyes", role: "" },
      { name: "Oneida Hernández", role: "Mónica" },
      { name: "René de la Cruz", role: "" },
      { name: "Samuel Claxton", role: "" },
      { name: "Daniel Jano", role: "" },
      { name: "Francisca Mande", role: "" },
      { name: "Max Álvarez", role: "Teniente Gómez" },
      { name: "Emilio Marino", role: "" },
      { name: "Tito Junco", role: "" },
      { name: "Mauricio Rentería", role: "Teniente Alfaro" },
      { name: "Pablo Menéndez", role: "" },
      { name: "Víctor Luyundula", role: "" },
      { name: "Rubén Breña", role: "Comandante Vázquez" },
      { name: "Nicolás Reynoso", role: "Sergio" }
    ],
    notes: "País: Cuba. Producciones Granma (Estudios Cinematográficos de las FAR); la copia abre con «Una producción Granma». Dirección y guion: Jorge Fuentes (ENDAC y tarjetas de la copia). Música: Silvio Rodríguez. Fotografía: Julio César Rodríguez. Edición: Nelson Ávila. Escenografía: Guillermo Mediavilla y Calixto Manzanares. Dirección de producción: Ramiro Araoz. Sonido: Candelario Montalvo. Asesor militar: Cor. Rafael Vásquez. Asesora dramatúrgica: Miriam Lezcano. Los rótulos iniciales de la copia dicen que los hechos ocurrieron a finales de 1975 en la República Popular de Angola y que se basan en el libro «Misión internacionalista»; los personajes norteamericanos y zairenses son producto de la imaginación. Versión cinematográfica de la serie de televisión homónima (1987). Año: 1988 según ENDAC; 1987 en IMDb, WatchWhatWhere y en el título del item de archive.org, que corresponden a la serie. Duración: 82 min en la copia de archive.org; ENDAC da 90 min (16 mm, color). Resolución de la copia: 320×218, con diálogos en otro idioma subtitulados en español incrustados. Reparto: ENDAC y créditos de la copia; Francisca Mande figura solo en los créditos de la copia."
  },
  {
    id: "baragua-1986",
    addedAt: "2026-12-07",
    title: "Baraguá",
    year: 1986,
    director: "José Massip",
    poster: posterBaragua,
    duration: "106 min",
    genre: ["Drama", "Histórico"],
    synopsis: "Reconstruye la Protesta de Baraguá del 15 de marzo de 1878, cuando el general Antonio Maceo se entrevista con el general español Arsenio Martínez Campos y rechaza el Pacto del Zanjón porque no reconoce la independencia de Cuba ni la abolición de la esclavitud. Aquel gesto mantuvo viva la lucha cubana por la independencia.",
    videoUrl: "https://archive.org/download/baragua-pelicula-176-ano-1986.-mario-balmaseda-nelson-villagra-sergio-corrieri-rene-de-la-cruz/Baragu%C3%A1%2C%20Pel%C3%ADcula%20%23176%20A%C3%B1o%201986.%20Mario%20Balmaseda%2C%20Nelson%20Villagra%2C%20Sergio%20Corrieri%2C%20Ren%C3%A9%20de%20la%20Cruz.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Mario Balmaseda", role: "Antonio Maceo" },
      { name: "José Antonio Rodríguez", role: "Máximo Gómez" },
      { name: "Nelson Villagra", role: "Arsenio Martínez Campos" },
      { name: "Sergio Corrieri", role: "Vicente García" },
      { name: "René de la Cruz", role: "Evaristo Encarnación" }
    ],
    notes: "País: Cuba. Producción: ICAIC en colaboración con los Estudios Cinematográficos y de Televisión de las FAR. Producción ejecutiva: Santiago Llapur. Fotografía: Julio Simoneau. Montaje: Roberto Bravo. Sonido: Germinal Hernández. Asesoramiento histórico: Eusebio Leal (Comisión de Historia de las FAR). Otras fuentes dan una duración de 105 y 111 minutos."
  },
  {
    id: "bajo-presion-1989",
    addedAt: "2026-12-20",
    title: "Bajo presión",
    year: 1989,
    director: "Víctor Casaus",
    poster: posterBajoPresion,
    duration: "102 min",
    genre: ["Drama"],
    synopsis: "Marcelino, un obrero veterano, resulta herido en un accidente laboral en el que muere un compañero. Durante la recuperación empieza a preguntarse cuánto de su vida familiar ha sacrificado por el trabajo y si debe seguir en la fábrica.",
    videoUrl: "https://archive.org/download/bajo-presion-pelicula-210-ano-1989.-rene-de-la-cruz-isabel-moreno-jose-antonio-rodriguez/Bajo%20Presi%C3%B3n%2C%20Pel%C3%ADcula%20%23210%20A%C3%B1o%201989.%20Ren%C3%A9%20de%20la%20Cruz%2C%20Isabel%20Moreno%2C%20Jos%C3%A9%20Antonio%20Rodr%C3%ADguez.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de Cine de Cartagena", year: 1990, category: "Catalina de Oro a la mejor actuación masculina (René de la Cruz)" },
      { name: "Festival de Cine de los Países No Alineados y en Vías de Desarrollo (Pionyang)", year: 1990, category: "Tercer premio" }
    ],
    cast: [
      { name: "René de la Cruz", role: "Marcelino" },
      { name: "Isabel Moreno", role: "" },
      { name: "José Antonio Rodríguez", role: "" },
      { name: "Broselianda Hernández", role: "Vivian" },
      { name: "Orlando Casín", role: "" },
      { name: "Alberto Pujol", role: "" }
    ],
    notes: "País: Cuba (producción ICAIC). Guion de Reinaldo Montero a partir de la obra teatral «Accidente», de Roberto Orihuela. Fotografía de Adriano Moreno, edición de Gladys Cambre, sonido de Ricardo Istueta, producción de José Ramón Pérez. Las fuentes (ENDAC, FilmAffinity) dan 100 min; la copia de archive.org dura unos 102 min. Datos de ENDAC y FilmAffinity."
  },
];

// ══════════════════════════════════════
// DÉCADA DE 1990s
// ══════════════════════════════════════

const movies1990s: Movie[] = [
  {
    id: "quiereme-y-veras-1994",
    addedAt: "2026-11-02",
    title: "Quiéreme y verás",
    year: 1994,
    director: "Daniel Díaz Torres",
    poster: posterQuieremeYVeras,
    duration: "53 min",
    genre: ["Comedia", "Fantasía", "Drama"],
    synopsis: "Juventino y dos amigos están atracando un banco cuando estalla la Revolución. Treinta y cinco años después recibe un bolso de una mujer que se parece a su primer amor. Dentro hay dinero, y él la busca sin descanso hasta acabar consultando a una vidente. Una historia que mezcla fantasía y realidad.",
    videoUrl: "https://archive.org/download/quiereme-y-veras-pelicula-258-ano-1995.-reynaldo-miravalles-rosita-fornes-raul-pomares/Qui%C3%A9reme%20y%20Ver%C3%A1s%2C%20Pel%C3%ADcula%20%23258%20A%C3%B1o%201995.%20Reynaldo%20Miravalles%2C%20Rosita%20Forn%C3%A9s%2C%20Ra%C3%BAl%20Pomares.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Reinaldo Miravalles", role: "Juventino" },
      { name: "Rosita Fornés", role: "Dora" },
      { name: "Raúl Pomares", role: "Nato" },
      { name: "José Manuel (Lítico) Rodríguez", role: "Berto" },
      { name: "Marta Farré", role: "Dulce Azucena / María" },
      { name: "Sally Ramos", role: "Lérida" }
    ],
    notes: "País: Cuba. Título internacional: Love Me and You'll See. Proyectada en el Festival de Sundance de 1996. Mediometraje. Año: 1994 según Trigon-Film y Sundance; el item de archive.org indica 1995."
  },
  {
    id: "derecho-de-asilo",
    addedAt: "2026-10-31",
    title: "Derecho de asilo",
    year: 1993, // Wikipedia da 1994; IMDb/FilmAffinity/TheTVDB dan 1993
    director: "Octavio Cortázar",
    poster: posterDerechoDeAsilo,
    duration: "102 min",
    genre: ["Drama", "Histórico"],
    synopsis: "Un hombre se refugia en la embajada de un país latinoamericano imaginario para pedir asilo. Dentro de ese espacio cerrado, entre la astucia, la pasión y la intriga, sus actos van marcando su destino.",
    videoUrl: "https://archive.org/download/pelicula-cubana-derecho-de-asilo/Peli%CC%81cula%20Cubana%20%20Derecho%20de%20asilo.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Jorge Perugorría", role: "Felipe" },
      { name: "Luis Alarcón", role: "" },
      { name: "Jorge Cao", role: "" },
      { name: "Sonia Caridad", role: "" },
      { name: "Reina Cueto", role: "" },
      { name: "Raúl Eguren", role: "" },
      { name: "Pedro Fernández", role: "" },
      { name: "Serafín García", role: "" },
      { name: "Adela Legrá", role: "" },
      { name: "Xavier Meli", role: "" }
    ],
    notes: "País: coproducción Cuba–México. Guion de Walter Rojas. Dirección de Octavio Cortázar. Inspirada en un relato de Alejo Carpentier (por verificar en los créditos)."
  },
  {
    id: "reina-y-rey",
    addedAt: "2026-10-31",
    title: "Reina y Rey",
    year: 1994,
    director: "Julio García Espinosa",
    poster: posterReinaYRey,
    duration: "95 min",
    genre: ["Drama", "Comedia"],
    synopsis: "Reina es una viuda anciana que vive sola con su único compañero, un perrito negro llamado Rey. Cuando el perro desaparece, empieza a cuestionarse su propia existencia. Sus antiguos patrones, que dejaron Cuba veinte años atrás, vuelven una semana a Miami y tratan de convencerla de irse con ellos. Tras pasar un tiempo a su lado, Reina concluye que su vida tranquila y más solitaria es mejor y decide quedarse en Cuba.",
    videoUrl: "https://archive.org/download/pelicula-cubana-reina-y-rey/Peli%CC%81cula%20Cubana%20Reina%20y%20Rey.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Consuelo Vidal", role: "Reina" },
      { name: "Coralia Veloz", role: "" },
      { name: "Rogelio Blaín", role: "" },
      { name: "Miriam Socarrás", role: "" },
      { name: "Celia García", role: "" },
      { name: "Orlando Fundichely", role: "" },
      { name: "Amarilis Pumeda", role: "" },
      { name: "Tony Salup", role: "" }
    ],
    notes: "País: Cuba (coproducción con México y España). Guion y dirección de Julio García Espinosa. Estreno: 1 de noviembre de 1994."
  },
  {
    id: "mambi",
    addedAt: "2026-10-30",
    title: "Mambí",
    year: 1998,
    director: "Hermanos Ríos",
    poster: posterMambi,
    duration: "102 min",
    genre: ["Bélico", "Drama", "Histórico"],
    synopsis: "Cuba, Guerra de Independencia (1895-1898). Goyo, un joven canario, es reclutado por el ejército español para combatir a los mambises. En la isla visita a sus tíos, que en secreto apoyan a la insurgencia, y se enamora de Ofelia, quien sin que él lo sepa lo utiliza para hacer llegar mensajes a los rebeldes. Goyo deserta y se une a los guerrilleros cubanos, que aprovechan su oficio de cabuquero.",
    videoUrl: "https://archive.org/download/mambi-cine-cubano/Mamb%C3%AD%20(Cine%20cubano).mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Carlos Fuentes", role: "" },
      { name: "Gretel Pequeño", role: "" },
      { name: "Álvaro de Luna", role: "" },
      { name: "Rubén Breña", role: "" },
      { name: "José Raúl Cruz", role: "" },
      { name: "Luis Alberto García (hijo)", role: "" },
      { name: "Aramis Delgado", role: "" },
      { name: "René de la Cruz", role: "" },
      { name: "Miriam Learra", role: "" }
    ],
    notes: "País: coproducción España–Cuba. Estreno: 22 de mayo de 1998. Guion: Rolando Díaz, Ambrosio Fornet, Víctor Mato y Pedro Molina. Fotografía: Adriano Moreno. Música: Mario de Benito."
  },
  {
    id: "caravana",
    addedAt: "2025-12-31",
    title: "Caravana",
    year: 1990,
    director: "Rogelio París",
    poster: posterCaravana,
    duration: "100 min",
    genre: ["Bélico", "Aventuras"],
    synopsis: "Durante la guerra de Angola, una caravana militar cubana debe abastecer un puente aislado, enfrentándose a emboscadas y tensiones internas.",
    videoUrl: 'https://archive.org/download/caravana-1990/Caravana_1990.mp4',
    trailerUrl: 'https://www.youtube.com/embed/L8xKX7DaJYQ',
    awards: [],
    cast: [
      { name: "Manuel Porto", role: "El Jefe" },
      { name: "Patricio Wood", role: "Soldado" },
      { name: "Omar Moynello", role: "" },
      { name: "Enrique Molina", role: "" },
      { name: "Salvador Wood", role: "" },
      { name: "Nancy González", role: "" },
      { name: "Samuel Claxton", role: "" }
    ],
  },
  {
    id: "hello-hemingway",
    addedAt: "2025-12-28",
    title: "Hello Hemingway",
    year: 1990,
    director: "Fernando Pérez",
    poster: posterHelloHemingway,
    duration: "90 min",
    genre: ["Drama"],
    synopsis: "Larita sueña con una beca para estudiar en EE.UU. Es vecina de Hemingway y establece un paralelismo entre su vida y la del viejo pescador.",
    awards: [
      { name: "Festival de La Habana", year: 1990, category: "Primer Premio Coral" }
    ],
    videoUrl:"https://archive.org/download/hello-hemingway/Hello%20Hemingway.mp4",
    cast: [
      { name: "Laura de la Uz", role: "Larita" },
      { name: "Raúl Paz", role: "Víctor" },
      { name: "José Antonio Rodríguez", role: "Tomás" },
      { name: "Herminia Sánchez", role: "Josefa" },
      { name: "Micheline Calvert", role: "Miss Amalia" },
      { name: "Marta del Río", role: "Doctora Martínez" },
      { name: "Wendy Guerra", role: "Estela" }
    ],
  },
  {
    id: "maria-antonia",
    addedAt: "2025-12-31",
    title: "María Antonia",
    year: 1990,
    director: "Sergio Giral",
    poster: posterMariaAntonia,
    duration: "111 min",
    genre: ["Drama", "Romance"],
    synopsis: "Ambientada en los años 50. María Antonia es una mujer indomable cuya vida está marcada por la religión afrocubana y una pasión destructiva por un boxeador.",
    videoUrl: 'https://archive.org/download/maria-antonia-1990/Maria%20Antonia%201990.mp4',
    trailerUrl: '',
    awards: [
      { name: "Festival de La Habana", year: 1990, category: "Premio Coral a la Mejor Fotografía" }
    ],
    cast: [
      { name: "Alina Rodríguez", role: "María Antonia" },
      { name: "Alexis Valdés", role: "Julián" },
      { name: "Asenet Rodríguez", role: "" },
      { name: "Elena Huerta", role: "" },
      { name: "Tito Junco", role: "" },
      { name: "Daisy Granados", role: "Nena Capitolio (aparición especial)" },
      { name: "Miriam Socarrás", role: "" }
    ],
  },
  {
    id: "adorables-mentiras",
    addedAt: "2025-12-28",
    title: "Adorables mentiras",
    year: 1991,
    director: "Gerardo Chijona",
    poster: posterAdorablesMentiras,
    duration: "108 min",
    genre: ["Comedia", "Romance"],
    synopsis: "Nancy es una aspirante a actriz que sobrevive en La Habana del Período Especial. Cuando conoce a un extranjero que la confunde con una actriz famosa, decide seguir el juego.",
    videoUrl: "https://archive.org/download/adorables-mentiras-cubana_202608/Adorables%20Mentiras%20%20Cubana.mp4",
    awards: [
      { name: "Festival de La Habana", year: 1991, category: "Premio del Público" }
    ],
    cast: [
      { name: "Isabel Santos", role: "Nancy" },
      { name: "Luis Alberto García (hijo)", role: "Lombardi" },
      { name: "Mirta Ibarra", role: "" },
      { name: "Miguel Gutiérrez", role: "" },
      { name: "Alicia Bustamante", role: "" },
      { name: "Ernesto Tapia", role: "" },
      { name: "Carlos Cruz", role: "" },
      { name: "Rogelio Meneses", role: "" },
      { name: "Silvia Planas", role: "" }
    ],
    notes: "Guion coescrito con Senel Paz."
  },
  {
    id: "alicia-en-el-pueblo-de-maravillas",
    addedAt: "2025-12-31",
    title: "Alicia en el pueblo de Maravillas",
    year: 1991,
    director: "Daniel Díaz Torres",
    poster: posterAlicia,
    duration: "93 min",
    genre: ["Sátira", "Comedia"],
    synopsis: "Una instructora de teatro llega a un pueblo donde ocurren sucesos absurdos y burocráticos. Una sátira mordaz sobre la sociedad cubana.",
    videoUrl: 'https://archive.org/download/alicia-en-el-pueblo-de-maravillas/Alicia%20en%20el%20pueblo%20de%20Maravillas.mp4',
    trailerUrl: 'https://www.youtube.com/embed/DYtGWXBJEU0',
    awards: [{ name: "Festival de Berlín", year: 1991, category: "Premio Caligari" }],
    cast: [
      { name: "Thais Valdés", role: "Alicia" },
      { name: "Reinaldo Miravalles", role: "El Director" },
      { name: "Raúl Pomares", role: "" },
      { name: "Jorge Martínez", role: "" },
      { name: "Enrique Molina", role: "" }
    ],
  },
  {
    id: "fresa-chocolate-1993",
    addedAt: "2025-12-28",
    title: "Fresa y Chocolate",
    year: 1993,
    director: ["Tomás Gutiérrez Alea", "Juan Carlos Tabío"],
    poster: posterFresa,
    duration: "110 min",
    genre: ["Drama", "Comedia", "LGBT"],
    synopsis: "En La Habana de los años 90, Diego, un artista homosexual y culto, entabla una amistad inesperada con David, un joven militante comunista heterosexual. La película explora temas de tolerancia y libertad.",
    trailerUrl: "https://www.youtube.com/embed/ygR1OTyVr7I",
    videoUrl: "https://archive.org/download/fresa-y-chocolate-1993/Fresa-y-chocolate-1993.mp4",
    awards: [
      { name: "Oso de Plata - Festival de Berlín", year: 1994, category: "Gran Premio del Jurado" },
      { name: "Premio Goya", year: 1995, category: "Mejor Película Extranjera de Habla Hispana" },
      { name: "Nominación al Oscar", year: 1995, category: "Mejor Película Extranjera" }
    ],
    cast: [
      { name: "Jorge Perugorría", role: "Diego" },
      { name: "Vladimir Cruz", role: "David" },
      { name: "Mirta Ibarra", role: "Nancy" },
      { name: "Joel Angelino", role: "Germán" },
      { name: "Marilyn Solaya", role: "Vivian" }
    ],
    notes: "Primera película cubana nominada al Oscar.",
    backdrop: heroFresa,
  },
  {
    id: "elefante-bicicleta",
    addedAt: "2025-12-28",
    title: "El elefante y la bicicleta",
    year: 1994,
    director: "Juan Carlos Tabío",
    poster: posterElefanteBicicleta,
    duration: "85 min",
    genre: ["Comedia", "Drama"],
    synopsis: "En un pueblo costero aislado de Cuba, la llegada del cine ambulante genera un conflicto entre el cura del pueblo y los habitantes que quieren disfrutar del séptimo arte.",
    awards: [
      { name: "Festival de La Habana", year: 1994, category: "Premio del Público" }
    ],
    videoUrl: "https://archive.org/download/el-elefante-y-la-bicicleta/El%20Elefante%20y%20la%20Bicicleta.mp4",
    cast: [
      { name: "Luis Alberto García (hijo)", role: "" },
      { name: "Lilliam Vega", role: "" }
    ],
    notes: "Una celebración poética del cine."
  },
  {
    id: "madagascar",
    addedAt: "2025-12-28",
    title: "Madagascar",
    year: 1994,
    director: "Fernando Pérez",
    poster: posterMadagascar,
    duration: "52 min",
    genre: ["Drama"],
    synopsis: "En el Período Especial, una madre profesora y su hija adolescente enfrentan la crisis económica de los años 90 en Cuba. El título hace referencia al sueño de escape.",
    awards: [
      { name: "Festival de La Habana", year: 1994, category: "Premio Coral" },
      { name: "Festival de Gramado", year: 1994, category: "Mejor Película" }
    ],
    videoUrl: 'https://archive.org/download/madagascar_202601/Madagascar.mp4',
    cast: [
      { name: "Zaida Castellanos", role: "" },
      { name: "Laura de la Uz", role: "" },
      { name: "Elena Bolaños", role: "" },
      { name: "Jorge Molina", role: "" },
      { name: "Roberto Delgado", role: "" },
      { name: "Nancy Rodríguez", role: "" }
    ],
    notes: "Retrato intimista del Período Especial."
  },
  {
    id: "guantanamera",
    addedAt: "2025-12-28",
    title: "Guantanamera",
    year: 1995,
    director: ["Tomás Gutiérrez Alea", "Juan Carlos Tabío"],
    poster: posterGuantanamera,
    duration: "101 min",
    genre: ["Comedia", "Road Movie", "Sátira"],
    synopsis: "Un cortejo fúnebre atraviesa Cuba de punta a punta para trasladar el cadáver de la tía Yoyita, enfrentando los absurdos de la burocracia cubana.",
    videoUrl: "https://archive.org/download/guantanamera-1995_202601/Guantanamera%20(1995).mp4",
    trailerUrl: "https://www.youtube.com/embed/RueAO8A7rdw",
    awards: [
      { name: "Festival de Berlín", year: 1995, category: "Nominación al Oso de Oro" },
      { name: "Festival de La Habana", year: 1995, category: "Premio del Público" }
    ],
    cast: [
      { name: "Carlos Cruz", role: "Adolfo" },
      { name: "Mirta Ibarra", role: "Gina" },
      { name: "Jorge Perugorría", role: "Mariano" },
      { name: "Raúl Eguren", role: "Cándido" },
      { name: "Pedro Fernández", role: "Ramón" },
      { name: "Luis Alberto García (hijo)", role: "Tony" },
      { name: "Conchita Brando", role: "Yoyita" },
      { name: "Suset Pérez Malberti", role: "Ikú" },
      { name: "Asenet Rodríguez", role: "Mujer de luto" },
      { name: "Luisa Pérez Nieto", role: "Marilis" },
      { name: "Idalmis del Risco", role: "Hilda" },
      { name: "Ikay Romay", role: "Wina" },
      { name: "Mercedes Arnáez", role: "Vivian" },
      { name: "José Antonio Espinosa", role: "Justo" },
      { name: "Alfredo Ávila", role: "Tirso" },
      { name: "José Manuel (Lítico) Rodríguez", role: "Benito" },
      { name: "Jorge Losada", role: "Leonel" },
      { name: "Rubén Breña", role: "Rivero" },
      { name: "Hilario Peña", role: "Mario" },
      { name: "Paula Alí", role: "Paula" },
      { name: "Jesús Terry", role: "Luis" },
      { name: "Natalia Herrera", role: "Regla" },
      { name: "Verónica Díaz", role: "Yamilé" },
      { name: "Eduardo Lawrence", role: "Orlando" }
    ],
    notes: "Última película de Tomás Gutiérrez Alea."
  },
  {
    id: "azucar-amarga",
    addedAt: "2026-01-04",
    title: "Azúcar amarga",
    year: 1996,
    director: "Leon Ichaso",
    poster: posterAzucarAmarga,
    duration: "102 min",
    genre: ["Drama"],
    synopsis: "Filmada en blanco y negro, cuenta la historia de Gustavo, un joven comunista devoto que comienza a cuestionar sus ideales al enfrentarse a las duras realidades de la vida en La Habana.",
    videoUrl: "https://archive.org/download/azucar-amarga-bitter-sugar-1996-ichaso-spanish-eng-sub-dvd/Az%C3%BAcar%20Amarga%20%5BBitter%20Sugar%5D%20(1996%2C%20Ichaso%2C%20Spanish%2C%20Eng%20sub%2C%20DVD).mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "René Lavan", role: "Gustavo" },
      { name: "Mayte Vilán", role: "Yolanda" },
      { name: "Miguel Gutiérrez", role: "" }
    ]
  },
  {
    id: "bambola",
    addedAt: "2026-01-04",
    title: "Bámbola",
    year: 1996,
    director: "Bigas Luna",
    poster: posterBambola,
    duration: "95 min",
    genre: ["Drama", "Romance"],
    synopsis: "Un drama erótico y pasional donde Jorge Perugorría interpreta a Furio. Aunque es una producción europea, marcó la expansión internacional de los actores cubanos tras el éxito de Fresa y Chocolate.",
    videoUrl: "https://archive.org/download/bambola_202601/Bambola.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Valeria Marini", role: "Mina" },
      { name: "Jorge Perugorría", role: "Furio" }
    ]
  },
  {
    id: "amor-vertical",
    addedAt: "2025-12-29",
    title: "Amor vertical",
    year: 1997,
    director: "Arturo Sotto",
    poster: posterAmorVertical,
    duration: "100 min",
    genre: ["Comedia", "Romance"],
    synopsis: "Estela y Ernesto intentan consumar su amor, pero no tienen dónde hacerlo. Una comedia sobre la falta de vivienda y la intimidad.",
    videoUrl: "https://archive.org/download/amor-vertical/Amor%20vertical.mp4",
    trailerUrl: "https://www.youtube.com/embed/9oO-5y0fldc",
    awards: [
      { name: "Premios Goya", year: 1998, category: "Nominada a Mejor Película Extranjera" }
    ],
    cast: [
      { name: "Jorge Perugorría", role: "Ernesto" },
      { name: "Silvia Águila", role: "Estela" },
      { name: "Susana Pérez", role: "Lucía" },
      { name: "Manuel Porto", role: "Faustino" },
      { name: "Aramís Delgado", role: "Tío Carlos" },
      { name: "Vicente Revuelta", role: "Abuelo" },
      { name: "Paula Alí", role: "Madre de Ernesto" },
      { name: "Ileana Wilson", role: "Gertrudis" },
      { name: "Rolando Brito", role: "Felipe" },
      { name: "Adriana Sánchez Estupiñán", role: "Mary y Mariana" },
      { name: "Ariana Sánchez Estupiñán", role: "Mary y Mariana" },
      { name: "Raúl Pomares", role: "Funcionario urbano" },
      { name: "Miriam Socarrás", role: "Mujer urbana" },
      { name: "Idelfonso Tamayo", role: "Francisco" },
      { name: "Osvaldo Doimeadiós", role: "Sargento Garrido" },
      { name: "Héctor Echemendía", role: "Médico jefe" },
      { name: "Fernando Hechavarría", role: "Jesús" },
      { name: "Pablo René Castillo", role: "Leonardo (burócrata)" },
      { name: "Jorge García Porrúa", role: "Ángelo (burócrata)" }
    ]
  },
  {
  id: "quien-diablos-es-juliette",
  addedAt: "2026-01-10",
  title: "¿Quién diablos es Juliette?",
  director: "Carlos Marcovich",
  year: 1997,
  genre: ["Documental", "Drama"],
  duration: "91 min",
  synopsis: "Yuliet, una adolescente cubana, y Fabiola, una modelo mexicana, se cruzan en La Habana. El director Carlos Marcovich las sigue en un vibrante collage visual que explora sus vidas, sueños y las realidades contrastantes de sus mundos.",
  poster: posterJuliette,
  videoUrl: "https://archive.org/download/quien-diablos-es-juliette-marcovich-1997/Quien%20Diablos%20Es%20Juliette-Marcovich%201997.mp4",
  awards: [{ name: "Premio Ariel", year: 1998, category: "Mejor Ópera Prima" }],
  cast: [
    { name: "Yuliet Ortega", role: "Ella misma" },
    { name: "Fabiola Quiroz", role: "Ella misma" }
  ]
},
  {
    id: "zafiros-locura-azul",
    addedAt: "2025-12-29",
    title: "Zafiros, locura azul",
    year: 1997,
    director: "Manuel Herrera",
    poster: posterZafiros,
    duration: "115 min",
    genre: ["Drama", "Musical", "Biopic"],
    synopsis: "La historia real del cuarteto vocal 'Los Zafiros', su ascenso meteórico en los 60 y su trágica caída, envuelta en su inolvidable música.",
    videoUrl: "https://archive.org/download/zafiros-locura-azul/Zafiros%20Locura%20Azul.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de La Habana", year: 1997, category: "Premio del Público" }
    ],
    cast: [
      { name: "Luis Alberto García (hijo)", role: "Miguelito" },
      { name: "Sirio Soto", role: "" },
      { name: "Bárbaro Marín", role: "" },
      { name: "Néstor Jiménez", role: "El Chino" },
      { name: "Nancy González", role: "" },
      { name: "Miriam Socarrás", role: "" }
    ]
  },
  {
    id: "la-vida-es-silbar",
    addedAt: "2025-12-28",
    title: "La vida es silbar",
    year: 1998,
    director: "Fernando Pérez",
    poster: posterLaVidaEsSilbar,
    duration: "106 min",
    genre: ["Drama", "Fantasía"],
    synopsis: "Tres personajes buscan la felicidad en una Habana surrealista, cruzándose con la misteriosa figura de Santa Bárbara.",
    videoUrl: "https://archive.org/download/la-vida-es-silvar/La%20Vida%20es%20Silvar.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de Sundance", year: 1999, category: "Premio a la Libertad de Expresión" },
      { name: "Premios Goya", year: 2000, category: "Mejor Película Extranjera de Habla Hispana" }
    ],
    cast: [
      { name: "Luis Alberto García (hijo)", role: "Elpidio" },
      { name: "Coralia Veloz", role: "Julia" },
      { name: "Isabel Santos", role: "" },
      { name: "Claudia Rojas", role: "Mariana" },
      { name: "Rolando Brito", role: "Dr. Fernando" },
      { name: "Joan Manuel Reyes", role: "Ismael" },
      { name: "Bebé Pérez", role: "Bebé" },
      { name: "Jorge Molina", role: "" },
      { name: "Mónica Guffanti", role: "" },
      { name: "Luis Ubaldo Benítez", role: "Settimio" },
      { name: "Miguel A. Daranas", role: "" }
    ]
  },
  {
    id: "kleines-tropicana",
    addedAt: "2025-12-29",
    title: "Kleines Tropicana",
    year: 1999,
    director: "Daniel Díaz Torres",
    poster: posterKleinesTropicana,
    duration: "115 min",
    genre: ["Comedia", "Crimen", "Sátira"],
    synopsis: "Un turista alemán aparece muerto vestido con plumas de cabaret. Una sátira policiaca llena de humor negro y choques culturales.",
    videoUrl: "https://archive.org/download/kleines-tropikana/Kleines%20Tropikana.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Peter Lohmeyer", role: "Hermann" },
      { name: "Vladimir Cruz", role: "Lorenzo" },
      { name: "Corina Mestre", role: "" },
      { name: "Thais Valdés", role: "" },
      { name: "Enrique Molina", role: "" },
      { name: "Carlos Cruz", role: "" }
    ]
  },
  {
    id: "las-profecias-de-amanda",
    addedAt: "2025-12-31",
    title: "Las profecías de Amanda",
    year: 1999,
    director: "Pastor Vega",
    poster: posterAmanda,
    duration: "90 min",
    genre: ["Drama", "Fantasía"],
    synopsis: "Amanda tiene el don de ver el futuro, pero esto no le sirve para resolver los conflictos de su propia vida y familia.",
    videoUrl: "https://archive.org/download/las-profecias-de-amanda/Las%20Profecias%20De%20Amanda.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de Huelva", year: 1999, category: "Colón de Plata a la Mejor Actriz (Daisy Granados)" }
    ],
    cast: [
      { name: "Daisy Granados", role: "Amanda" },
      { name: "Laura Ramos", role: "Amanda joven" },
      { name: "Doren Granados", role: "Amanda niña" },
      { name: "Luis Alberto García (hijo)", role: "Fernando" },
      { name: "Luisa Pérez Nieto", role: "Madre de Amanda" },
      { name: "Rogelio Blaín", role: "Padre de Amanda" },
      { name: "Consuelo Vidal", role: "" },
      { name: "Adolfo Llauradó", role: "" }
    ],
  },
  {
    id: "un-paraiso-bajo-estrellas",
    addedAt: "2025-12-28",
    title: "Un paraíso bajo las estrellas",
    year: 1999,
    director: "Gerardo Chijona",
    poster: posterParaisoEstrellas,
    duration: "90 min",
    genre: ["Comedia", "Romance", "Musical"],
    synopsis: "En el cabaret Tropicana de La Habana, Sissy sueña con bailar en el mismo escenario donde brilló su madre, pero su padre, Cándido, un antiguo cantante que ahora conduce un camión, se lo prohíbe por una vieja rivalidad con Armando, el empresario y coreógrafo del cabaret. Todo se enreda cuando Cándido y su amigo Promedio conocen a Sergito, un joven con una marca de nacimiento en forma de estrella idéntica a la de Cándido. Entre Sissy y Sergito nace un romance que amenaza con convertirse en un lío familiar. Comedia de equívocos, música, baile y color, que retrata la vida cotidiana en la Cuba de los noventa.",
    awards: [],
    videoUrl: "https://archive.org/download/un-paraiso-bajo-las-estrellas/Un%20Paraiso%20Bajo%20Las%20Estrellas.mp4",
    trailerUrl: "",
    cast: [
      { name: "Thais Valdés", role: "Sissy" },
      { name: "Vladimir Cruz", role: "Sergito" },
      { name: "Enrique Molina", role: "Cándido" },
      { name: "Daisy Granados", role: "Mabel" },
      { name: "Amparo Muñoz", role: "Olivia" },
      { name: "Santiago Alfonso", role: "Armando" },
      { name: "Jacqueline Arenal", role: "Sonia" },
      { name: "José Manuel (Lítico) Rodríguez", role: "Promedio" },
      { name: "Alicia Bustamante", role: "Josefa" },
      { name: "Luis Alberto García (hijo)", role: "Maestro de ceremonias / policía" },
    ]
  },
  {
    id: "el-siglo-de-las-luces-1992",
    addedAt: "2026-11-26",
    title: "El siglo de las luces",
    year: 1992,
    director: "Humberto Solás",
    poster: posterElSigloDeLasLuces,
    duration: "135 min",
    genre: ["Drama", "Histórico"],
    synopsis: "Adaptación de la novela homónima de Alejo Carpentier. A finales del siglo XVIII, tres jóvenes de una familia criolla de La Habana (Sofía, Carlos y Esteban) conocen al francés Víctor Hugues, que los acerca a las ideas de la Ilustración y a la Revolución francesa. La película sigue cómo los arrastra el torbellino revolucionario que sacude Europa y el Caribe.",
    videoUrl: "https://archive.org/download/pelicula-cubana-el-siglo-de-las-luces_202611/Pelicula%20cubana%20EL%20SIGLO%20DE%20LAS%20LUCES.mp4",
    trailerUrl: "",
    awards: [
      { name: "Cinemafest (San Juan, Puerto Rico)", year: 1993, category: "Premio Pitirre a la mejor película" }
    ],
    cast: [
      { name: "Jacqueline Arenal", role: "Sofía" },
      { name: "François Dunoyer", role: "Víctor Hugues" },
      { name: "Rustam Urazaev", role: "Esteban" },
      { name: "Frédéric Pierrot", role: "Carlos" },
      { name: "Alexis Valdés", role: "Doctor Ogé" },
      { name: "Miguel Gutiérrez", role: "" },
      { name: "Mireya Chapman", role: "" }
    ],
    notes: "País: Cuba, Francia y España (coproducción de ICAIC, SFP, Televisión Española y Yalta Films, según EcuRed y los créditos de la copia, que llevan el © MCMXCII de ICAIC, TV Española y Yalta Film). EcuRed añade Rusia (en la ficha de la película) o Ucrania (en la de Solás); Wikipedia solo cita Cuba y TheTVDB solo Francia. Adaptación, guion y diálogos de Alba de Céspedes, Jean Cassies y Humberto Solás, a partir de la novela de Alejo Carpentier (1962). Fotografía de Livio Delgado; montaje de Nicole Dedieu y Jean Pierre Rogues. Concebida como serie de televisión y con versión para cine. Año: 1992 según las fichas de la película en Wikipedia y EcuRed y el © de la copia; 1991 según la filmografía de Solás en ambas; estreno en Francia en marzo de 1993 según TheTVDB. Duración: 135 min según el archivo de archive.org; 120 min según Wikipedia y EcuRed (versión de cine); 130 min según FilmAffinity; 247 min según TheTVDB (versión francesa). La copia de archive.org tiene una resolución de 490×360 (contenedor 4:3, con la imagen panorámica y bandas negras), con créditos en español; en ellos figuran voces de doblaje para Sofía (Anne Alvaro) y Esteban (Redjep Mitrovitsa). Los actores y sus personajes proceden de Wikipedia, EcuRed y TheTVDB; el premio Pitirre, de Wikipedia y EcuRed. Según Wikipedia y EcuRed, sin confirmar con una tercera fuente independiente: Festival de Gramado 1993, mejor fotografía (Livio Delgado) y mejor dirección artística."
  },
  {
    id: "cuarteto-de-la-habana-1999",
    addedAt: "2026-12-07",
    title: "Cuarteto de La Habana",
    year: 1999,
    director: "Fernando Colomo",
    poster: posterCuartetoDeLaHabana,
    duration: "101 min",
    genre: ["Comedia", "Romance"],
    synopsis: "Walter, un joven músico madrileño, acaba de saber que su novia espera un hijo suyo cuando recibe un vídeo en el que una mujer cubana asegura ser su madre. Decide viajar a La Habana, donde conoce a Lita y a su familia, y allí se desata una cadena de enredos y equívocos sentimentales.",
    videoUrl: "https://archive.org/download/cuarteto-de-la-habana/Cuarteto%20de%20la%20Habana.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Ernesto Alterio", role: "Walter" },
      { name: "Mirta Ibarra", role: "Lita" },
      { name: "Javier Cámara", role: "" },
      { name: "Laura Ramos", role: "" },
      { name: "Daisy Granados", role: "Nereida" },
      { name: "María Esteve", role: "" },
      { name: "Mónica Cano", role: "" }
    ],
    notes: "País: España (rodada en La Habana). Producción: Aurum Producciones, con El Paso Producciones Cinematográficas y StudioCanal; productor: Francisco Ramos. Guion: Julio Carrillo y Fernando Colomo. Fotografía: Livio Delgado. Incluida en el catálogo como excepción por su rodaje en La Habana y su reparto cubano. Otras fuentes dan una duración de 105 y 113 minutos; la copia dura 101."
  },
  {
    id: "operacion-fangio-1999",
    addedAt: "2026-12-08",
    title: "Operación Fangio",
    year: 1999,
    director: "Alberto Lecchi",
    poster: posterOperacionFangio,
    duration: "93 min",
    genre: ["Histórico", "Thriller"],
    synopsis: "La Habana, febrero de 1958. El piloto argentino Juan Manuel Fangio, cinco veces campeón del mundo, llega a Cuba para correr el II Gran Premio Automovilístico Internacional de la ciudad, con el apoyo entusiasta del gobierno de Batista. Pero el Movimiento 26 de Julio tiene otros planes para él: la película reconstruye la operación con la que se quiso llamar la atención del mundo sobre la situación del país.",
    videoUrl: "https://archive.org/download/operacion-fangio-alberto-lecchi-1999_202612/Operaci%C3%B3n%20Fangio%20(Alberto%20Lecchi%2C%201999).mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Darío Grandinetti", role: "Juan Manuel Fangio" },
      { name: "Laura Ramos", role: "Pilar" },
      { name: "Ernesto Tapia", role: "Julián" },
      { name: "Fernando Guillén", role: "Giambini" },
      { name: "Gustavo Salmerón", role: "Sánchez Plaza" },
      { name: "Néstor Jiménez", role: "" },
      { name: "Arturo Maly", role: "Embajador Quintana" },
      { name: "Susana Pérez", role: "Ana" }
    ],
    notes: "País: Argentina, España y Cuba (coproducción). Producción: ICAIC (Cuba); Hasta la Victoria S.A., El Puente Producciones y Aleph Producciones (Argentina); El Paso Producciones y Televisión Española (España). Guion: Claudia Furiati, Claudio Pustelnik y Manuel Pérez Paredes. Rodada en La Habana. Basada en el secuestro del piloto Juan Manuel Fangio en febrero de 1958. Incluida en el catálogo como excepción por su producción conjunta con el ICAIC, su rodaje en La Habana y su reparto cubano. La copia dura 93 minutos; otras fuentes dan 105."
  },
];

// ============================================================================
// DÉCADA DE 2000
// ============================================================================

const movies2000s: Movie[] = [
  {
    id: "el-sonador",
    addedAt: "2026-08-10",
    title: "El soñador",
    year: 2004,
    director: "Angelo Rizzi",
    poster: posterElSonador,
    duration: "101 min",
    genre: ["Drama", "Deportivo"],
    synopsis: "Héctor es un joven campesino cubano que sueña con ser campeón de béisbol. En la búsqueda de su destino, se enfrenta a obstáculos aparentemente imposibles de superar, como la enfermedad, la envidia, el odio y el más intenso amor, que harán de su vida un verdadero desafío, tanto dentro como fuera del campo de béisbol. Es la historia de un hombre que, en lugar de aceptar la realidad, transforma su vida para lograr su anhelado sueño. Ambientada en Cuba, donde el béisbol es más que un deporte — es un elemento fundamental que se combina con las escenas de la vida cotidiana.",
    videoUrl: "https://archive.org/download/el-sonador_202608/el%20sonador.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Pablo Montero", role: "Héctor" },
      { name: "Elizabeth Rivero Ruiz", role: "" },
      { name: "Armando Tomey", role: "" },
      { name: "Liudmila Alonso", role: "" },
      { name: "Enrique Almirante", role: "" },
      { name: "Hilario Peña", role: "" },
      { name: "Diana Rosa Suárez", role: "" },
      { name: "Mario Guerra", role: "" }
    ],
    notes: "Clasificación de duración ambigua entre fuentes: IMDb la lista como cortometraje, mientras FilmAffinity y ENDAC la tratan como largometraje sin especificar duración exacta. Incluida como largometraje en este catálogo."
  },
  {
    id: "kangamba",
    addedAt: "2026-08-09",
    title: "Kangamba",
    year: 2008,
    director: "Rogelio París",
    poster: posterKangamba,
    duration: "97 min",
    genre: ["Bélico", "Drama", "Histórico"],
    synopsis: "África, República Popular de Angola, agosto de 1983. Miles de efectivos de la UNITA —entrenados y armados por el régimen sudafricano del apartheid— lanzan una violenta ofensiva contra fuerzas de las FAPLA, leales al gobierno angolano, y un grupo de asesores cubanos, combatientes de las FAR, estacionados en Cangamba, un pequeño poblado situado al sur del país. Durante más de una semana se desarrolla una desigual batalla que también golpea a la población civil inocente. Basada en hechos reales de la Batalla de Cangamba (1983), en la provincia de Moxico.",
    videoUrl: "https://archive.org/download/kangamba_202608/Kangamba.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Armando Tomey", role: "" },
      { name: "Rafael Lahera", role: "" },
      { name: "Linnett Hernández", role: "" },
      { name: "Samuel Claxton", role: "" },
      { name: "Alexis Díaz de Villegas", role: "" },
      { name: "Herón Vega Granados", role: "" },
      { name: "Julio Quesada", role: "" },
      { name: "Renny Arozarena", role: "" }
    ],
    notes: "Guion de Jorge Fuentes y Rogelio París. Producción ICAIC con apoyo del MINFAR. Rodada en el polígono general de las FAR de El Paso de Lesca, en Camagüey, donde se excavaron varios kilómetros de trincheras sobre terreno rocoso para simular el paisaje angoleño."
  },
  {
    id: "lista-espera",
    addedAt: "2025-12-28",
    title: "Lista de espera",
    year: 2000,
    director: "Juan Carlos Tabío",
    poster: posterListaEspera,
    duration: "112 min",
    genre: ["Comedia", "Drama"],
    synopsis: "Un grupo de pasajeros queda varado en una terminal de ómnibus. Mientras esperan, deciden transformar la estación en una comunidad ideal.",
    awards: [
      { name: "Festival de La Habana", year: 2000, category: "Gran Premio Coral" },
      { name: "Festival de Gramado", year: 2000, category: "Mejor Película" }
    ],
     videoUrl: "https://archive.org/download/lista-de-espera/Lista%20De%20Espera.mp4",
    trailerUrl: "https://www.youtube.com/embed/AvhSlIs0ABE",
    cast: [
      { name: "Vladimir Cruz", role: "Emilio" },
      { name: "Tahimí Alvariño", role: "Jacqueline" },
      { name: "Jorge Perugorría", role: "Rolando" },
      { name: "Noel García", role: "Fernández" },
      { name: "Alina Rodríguez", role: "Regla" },
      { name: "Saturnino García", role: "Avelino" },
      { name: "Antonio Valero", role: "Antonio" },
      { name: "Jorge Alí", role: "Cristóbal" },
      { name: "Hirán Vega", role: "Pedro Luis" },
      { name: "Mijail Mulkay", role: "Manolo" },
      { name: "Leandro Sen", role: "Erick" },
      { name: "Saskia Guanche", role: "Katia" },
      { name: "Serafín García", role: "Santiago" },
      { name: "Amelita Pita", role: "Angelina" },
      { name: "Ernán Hernández", role: "Gustavo" },
      { name: "Gabriel López", role: "Joel" },
      { name: "Doren Granados", role: "Claudia" },
      { name: "Camila García", role: "Wendy" },
      { name: "Coralia Veloz", role: "Alicia" },
      { name: "Rubén Breña", role: "Julio César" },
      { name: "Paula Alí", role: "Cristina" }
    ],
    notes: "Una de las comedias cubanas más queridas del nuevo milenio."
  },
  {
    id: "antes-que-anochezca",
    addedAt: "2026-01-04",
    title: "Antes de que anochezca",
    year: 2000,
    director: "Julian Schnabel",
    poster: posterAntesAnochezca,
    duration: "133 min",
    genre: ["Biopic", "Drama", "LGBT"],
    synopsis: "Biografía del escritor cubano Reinaldo Arenas, desde su infancia en el campo, su participación en la Revolución y su posterior persecución por ser homosexual y escritor disidente.",
    videoUrl: "https://archive.org/download/antes-de-que-anochezca-cuba-javier-bardem-divx/Antes%20De%20Que%20Anochezca%20-Cuba%20-%20Javier%20Bardem%20(Divx).mp4",
    trailerUrl: "https://www.youtube.com/embed/-yAfOGi8Jx4",
    awards: [
      { name: "Festival de Venecia", year: 2000, category: "Gran Premio del Jurado" },
      { name: "Premios Oscar", year: 2001, category: "Nominación Mejor Actor (Javier Bardem)" }
    ],
    cast: [
      { name: "Javier Bardem", role: "Reinaldo Arenas" },
      { name: "Johnny Depp", role: "Bon Bon / Teniente Víctor" },
      { name: "Olivier Martinez", role: "Lázaro Gómez Carriles" },
      { name: "Sean Penn", role: "Cuco Sánchez" },
      { name: "Michael Wincott", role: "Herberto Zorilla Ochoa" },
      { name: "Andrea Di Stefano", role: "Pepe Malas" },
      { name: "Maurice Compte", role: "Nicolás Abreu" },
      { name: "Olatz López Garmendia", role: "La madre de Reinaldo" },
      { name: "Francisco Gattorno", role: "Jorge Camacho" },
      { name: "Diego Luna", role: "Carlos" },
      { name: "Najwa Nimri", role: "Fina Zorilla Ochoa" },
      { name: "Héctor Babenco", role: "Virgilio Piñera" },
      { name: "Santiago Magill", role: "Tomás Diego" },
      { name: "John Ortiz", role: "Juan Abreu" },
      { name: "Manuel González", role: "José Lezama Lima" },
      { name: "Marisol Padilla Sánchez", role: "Margarita Camacho" },
      { name: "Pedro Armendáriz Jr.", role: "El abuelo de Reinaldo" }
    ]
  },
  {
    id: "pata-negra",
    addedAt: "2026-01-04",
    title: "Pata Negra",
    year: 2001,
    director: "Luis Oliveros",
    poster: posterPataNegra,
    duration: "112 min",
    genre: ["Comedia", "Thriller"],
    synopsis: "Un joven español, enviado por una multinacional al Caribe para montar una granja de cerdos de pata negra, se ve arrastrado a un mundo de violencia en el que se cruzan narcotraficantes, guerrilleros y militares.",
    videoUrl: "https://archive.org/download/pata-negra/Pata%20negra.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Gabino Diego", role: "José" },
      { name: "Yamilé Blanco", role: "" },
      { name: "Santiago Ramos", role: "" },
      { name: "Manuel Manquiña", role: "" },
      { name: "Javier Gurruchaga", role: "" },
      { name: "Carlos Lozano", role: "" },
      { name: "Enrique Almirante", role: "" },
      { name: "Irela Bravo", role: "" },
      { name: "Jorge Losada", role: "" },
      { name: "Néstor Jiménez", role: "" },
      { name: "Ulises Toirac", role: "" },
      { name: "Carlos Treto", role: "" },
      { name: "Zenia Marabal", role: "" },
      { name: "Carlos Massola", role: "" },
      { name: "Fernando Hechavarría", role: "" }
    ]
  },
  {
    id: "nada",
    addedAt: "2025-12-31",
    title: "Nada",
    year: 2001,
    director: "Juan Carlos Cremata",
    poster: posterNada,
    duration: "92 min",
    genre: ["Drama", "Comedia"],
    synopsis: "Carla reescribe cartas tristes en la oficina de correos para alegrar a los destinatarios mientras espera irse a vivir a Miami.",
    videoUrl: "https://archive.org/download/nada_20260103/Nada.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de La Habana", year: 2001, category: "Premio Coral a la Ópera Prima" },
      { name: "Premios Goya", year: 2002, category: "Nominada Mejor Película Extranjera" },
    ],
    cast: [
      { name: "Thais Valdés", role: "Carla Pérez" },
      { name: "Nacho Lugo", role: "César" },
      { name: "Daisy Granados", role: "Cunda (la administradora)" },
      { name: "Paula Alí", role: "Cuca" },
      { name: "Verónica López", role: "Concha" },
      { name: "Luis Manuel Iglesias", role: "Calzado" },
      { name: "Raúl Eguren", role: "El de la Empresa" },
      { name: "Edith Massola", role: "La secretaria" },
      { name: "Raúl Pomares", role: "" }
    ],
  },
  {
    id: "video-de-familia",
    addedAt: "2025-12-28",
    title: "Video de familia",
    year: 2001,
    director: "Humberto Padrón",
    poster: posterVideoDeFamilia,
    duration: "45 min",
    genre: ["Drama"],
    synopsis: "Una familia se graba en video para su hijo emigrado. Lo que empieza alegre va revelando secretos y dolores familiares.",
    videoUrl: "https://archive.org/download/video-de-familia/Video%20De%20Familia.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de La Habana", year: 2001, category: "Premio Coral al Mejor Cortometraje" }
    ],
    cast: [
      { name: "Enrique Molina", role: "Padre" },
      { name: "Verónica Lynn", role: "Madre" },
      { name: "Elsa Camp", role: "" },
      { name: "Herón Vega", role: "" },
      { name: "Yipsia Torres", role: "" }
    ],
  },
  {
    id: "hacerse-el-sueco",
    addedAt: "2025-12-28",
    title: "Hacerse el sueco",
    year: 2001,
    director: "Daniel Díaz Torres",
    poster: posterHacerseSueco,
    duration: "105 min",
    genre: ["Comedia", "Crimen"],
    synopsis: "Un ladrón se hace pasar por profesor sueco en La Habana, alojándose con una familia cubana peculiar.",
    awards: [],
    videoUrl: "https://archive.org/download/hacerse-el-sueco-cuba-icaic/Hacerse%20El%20Sueco%20(Cuba%20Icaic).mp4",
    trailerUrl: "", 
    cast: [
      { name: "Enrique Molina", role: "Amancio" },
      { name: "Peter Lohmeyer", role: "Bjorn (El Sueco)" },
      { name: "Mijail Mulkay", role: "" },
      { name: "Coralia Veloz", role: "" },
      { name: "Raúl Pomares", role: "" },
      { name: "Rogelio Blaín", role: "" }
    ],
  },
  {
    id: "miel-para-oshun",
    addedAt: "2025-12-28",
    title: "Miel para Oshún",
    year: 2001,
    director: "Humberto Solás",
    poster: posterMielOshun,
    duration: "110 min",
    genre: ["Drama", "Road Movie"],
    synopsis: "Un joven cubano-americano regresa para buscar a su madre. Un viaje de redescubrimiento de identidad por toda la isla.",
    awards: [
      { name: "Festival de Sevilla", year: 2001, category: "Premio del Público" },
      { name: "Festival de La Habana", year: 2001, category: "Premio Especial del Jurado" }
    ],
    videoUrl: "https://archive.org/download/miel-para-oshun/Miel%20Para%20Oshun.mp4",
    trailerUrl: "",
    cast: [
      { name: "Jorge Perugorría", role: "Roberto" },
      { name: "Isabel Santos", role: "Pilar" },
      { name: "Mario Limonta", role: "Antonio" },
      { name: "Saturnino García", role: "Armando Regalado" },
      { name: "Adela Legrá", role: "Madre" },
      { name: "Elvira Cervera", role: "Anciana de Gibara" },
      { name: "José Antonio Espinosa", role: "Guajiro" },
      { name: "Claudia Rojas", role: "Jinetera" },
      { name: "Paula Alí", role: "Carpetera de Baracoa" },
      { name: "María Esther Monteluz", role: "Santera" },
      { name: "Susana Alonso", role: "Amiga de Carmen" },
      { name: "Jean Michel Fernández", role: "Oficial" },
      { name: "Ernesto Infante", role: "Director de la orquesta de Gibara" },
      { name: "Miguel Ángel Banguela", role: "Suboficial" },
      { name: "David Rami", role: "Vecino de Armando Regalado" }
    ],
  },
  {
    id: "las-noches-de-constantinopla-2001",
    addedAt: "2026-12-04",
    title: "Las noches de Constantinopla",
    year: 2001,
    director: "Orlando Rojas",
    poster: posterLasNochesDeConstantinopla,
    duration: "111 min",
    genre: ["Comedia"],
    synopsis: "Hernán, un joven escritor, oculta a su culta y conservadora abuela su afición a la literatura erótica. Cuando ella descubre su secreto, lo castiga dejándolo al frente de la mansión familiar de Villa Florida, que pronto se llena de los personajes de sus novelas.",
    videoUrl: "https://archive.org/download/las-noches-de-constantinopla..cine-cubano..-2001_202612/LAS%20NOCHES%20DE%20CONSTANTINOPLA..cine%20cubano..2001.mp4",
    trailerUrl: "",
    awards: [
      { name: "Premios Caracol (UNEAC)", year: 2002, category: "Mejor Escenografía" },
      { name: "Premios Caracol (UNEAC)", year: 2002, category: "Mejor Diseño de Vestuario" },
      { name: "Havana Film Festival New York", year: 2003, category: "Premio del Público" }
    ],
    cast: [
      { name: "Liberto Rabal", role: "" },
      { name: "Verónica Lynn", role: "" },
      { name: "María Isabel Díaz", role: "" },
      { name: "Francisco Rabal", role: "" },
      { name: "Zulema Clares", role: "" },
      { name: "Vladimir Villar", role: "" },
      { name: "Rosita Fornés", role: "" },
      { name: "Verónica López", role: "" },
      { name: "Natasha Díaz", role: "" },
      { name: "Jorge Alí", role: "" },
      { name: "Hilario Peña", role: "" },
      { name: "Rubén Breña", role: "" },
      { name: "Paul Menéndez", role: "" },
      { name: "Omar Irigoyen", role: "" }
    ],
    notes: "País: Cuba y España. Producción: ICAIC y El Paso Producciones (ENDAC y créditos de la copia); Cineuropa añade RTVE y Canal+ España. Productores: Camilo Vives y Félix Rodríguez; producción general: Mayra Segura. Argumento de Orlando Rojas; guion: Manuel Rodríguez y Orlando Rojas. Música: Pável Urkiza. Fotografía: Ángel Alderete. Montaje: Lina Baniela (ENDAC y EcuRed; Cineuropa cita a Miguel Ángel Santamaría). Escenografía: Carlos Urdanivia; consultor de arte: Flavio Garciandía. Año: 2001 según ENDAC, EcuRed e IMDb; Cineuropa y el catálogo del ICAA dan 2002. Duración: 111 min en la copia de archive.org; 114 min según ENDAC, EcuRed y Cineuropa y 119 min según IMDb. La copia tiene una resolución de 320×240 (4:3), con un logotipo amarillo de canal en la esquina superior izquierda al inicio. Los créditos finales escriben Rosa Fornés; ENDAC la acredita como actuación especial. Premios Caracol: ENDAC los sitúa en 2002 (escenografía y vestuario); IMDb los fecha en 2001."
  },
  {
    id: "entre-ciclones",
    addedAt: "2025-12-31",
    title: "Entre ciclones",
    year: 2003,
    director: "Enrique Colina",
    poster: posterEntreCiclones,
    duration: "112 min",
    genre: ["Comedia"],
    synopsis: "Tomás intenta sobrevivir en La Habana, pero un ciclón, su novia y su hermano delincuente convierten su vida en un torbellino cómico.",
    videoUrl: "https://archive.org/download/entre-ciclones/Entre%20Ciclones.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Mijail Mulkay", role: "Tomás" },
      { name: "Indira Valdés", role: "La novia" },
      { name: "Tito Junco", role: "" },
      { name: "Klara Badiola", role: "" },
      { name: "Renny Arozarena", role: "" },
      { name: "Raúl Pomares", role: "" },
      { name: "Mario Balmaseda", role: "" },
      { name: "Amelita Pita", role: "" },
      { name: "Yaima Torres", role: "" }
    ],
  },
  {
    id: "suite-habana-2003",
    addedAt: "2025-12-28",
    title: "Suite Habana",
    year: 2003,
    director: "Fernando Pérez",
    poster: posterSuite,
    duration: "84 min",
    genre: ["Documental"],
    synopsis: "Un retrato poético y silencioso de La Habana a través de las vidas cotidianas de sus habitantes. Sin diálogos, una sinfonía visual sobre la realidad cubana.",
    videoUrl: "https://archive.org/download/suite-havana/Suite%20Havana.mp4",
    awards: [
      { name: "Festival de San Sebastián", year: 2003, category: "Premio SIGNIS" },
      { name: "Festival de La Habana", year: 2003, category: "Gran Premio Coral" },
      { name: "Premios Goya", year: 2004, category: "Nominación Mejor Documental" }
    ],
    cast: [
      { name: "Francisquito Cardet", role: "Él mismo" },
      { name: "Amanda Gautier", role: "Ella misma" },
      { name: "Norma Pérez", role: "" },
      { name: "Waldo Morales", role: "" },
      { name: "Iván Carbonell", role: "" },
      { name: "Raquel Nodal", role: "" },
      { name: "Heriberto Boroto", role: "" },
      { name: "Juan Carlos Roque", role: "" },
      { name: "Jorge Luis Roque", role: "" },
      { name: "Julio Castro", role: "" },
      { name: "Ernesto Díaz", role: "" }
    ],
    notes: "Sin diálogos, solo música e imágenes."
  },
  {
    id: "aunque-estes-lejos",
    addedAt: "2026-01-04",
    title: "Aunque estés lejos",
    year: 2003,
    director: "Juan Carlos Tabío",
    poster: posterAunqueEstesLejos,
    duration: "100 min",
    genre: ["Drama"],
    synopsis: "Una coproducción que narra la historia de una guionista cubana y un productor español que intentan hacer una película sobre la emigración y los lazos rotos.",
    videoUrl: "https://archive.org/download/aunque-estes-lejos/Aunque%20est%C3%A9s%20lejos.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Mirta Ibarra", role: "Mercedes" },
      { name: "Antonio Valero", role: "Alberto" },
      { name: "Laura Ramos", role: "" },
      { name: "Bárbaro Marín", role: "" },
      { name: "Roberto Enríquez", role: "" },
      { name: "Mijail Mulkay", role: "" },
      { name: "Susana Pérez", role: "" }
    ]
  },
  {
    id: "tres-veces-dos",
    addedAt: "2026-01-04",
    title: "3 veces 2",
    year: 2004,
    director: ["Pavel Giroud", "Lester Hamlet", "Esteban Insausti"],
    poster: posterTresVecesDos,
    duration: "90 min",
    genre: ["Drama", "Romance"],
    synopsis: "Tres historias sobre el amor y las relaciones humanas en la Cuba contemporánea, dirigidas por tres jóvenes realizadores que renovaron el cine cubano.",
    videoUrl: "https://archive.org/download/3-veces-2/3%20veces%202.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de Montreal", year: 2004, category: "Mejor Ópera Prima" }
    ],
    cast: [
      { name: "Georbis Martínez", role: "" },
      { name: "Verónica Lynn", role: "" }
    ]
  },
  {
    id: "perfecto-amor-equivocado",
    addedAt: "2026-01-04",
    title: "Perfecto amor equivocado",
    year: 2004,
    director: "Gerardo Chijona",
    poster: posterPerfectoAmor,
    duration: "100 min",
    genre: ["Comedia", "Romance"],
    synopsis: "Julio es un escritor exitoso que ve cómo su mundo se desmorona cuando su hija, su amante y su esposa coinciden en un enredo amoroso.",
    videoUrl: "https://archive.org/download/perfecto-amor-equivocado/Perfecto%20Amor%20Equivocado.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de La Habana", year: 2004, category: "Premio de la Popularidad" }
    ],
    cast: [
      { name: "Luis Alberto García (hijo)", role: "Julio" },
      { name: "Beatriz Valdés", role: "" },
      { name: "Susana Pérez", role: "" },
      { name: "Sancho Gracia", role: "" },
      { name: "Sheila Roche", role: "" },
      { name: "Mónica Alonso", role: "" }
    ]
  },
  {
    id: "bailando-chachacha",
    addedAt: "2026-01-04",
    title: "Bailando Cha Cha Cha",
    year: 2005,
    director: "Manuel Herrera",
    poster: posterBailandoCha,
    duration: "98 min",
    genre: ["Musical", "Drama"],
    synopsis: "Un homenaje a la música cubana de los años 50, centrado en una familia de músicos que intenta triunfar en medio de un ambiente competitivo y festivo.",
    videoUrl: "https://archive.org/download/bailando-chachacha/bailando%20chachacha.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Eslinda Núñez", role: "" },
      { name: "Goya Toledo", role: "" },
      { name: "Teherán Aguilar", role: "" },
      { name: "Manolín Álvarez", role: "" }
    ]
  },
  {
    id: "viva-cuba",
    addedAt: "2026-01-04",
    title: "Viva Cuba",
    year: 2005,
    director: "Juan Carlos Cremata",
    poster: posterVivaCuba,
    duration: "80 min",
    genre: ["Drama", "Infantil"],
    synopsis: "Malu y Jorgito son dos niños amigos inseparables, aunque sus familias se odian. Cuando la madre de Malu decide irse de Cuba, ambos escapan para evitar la separación.",
    videoUrl: "https://archive.org/download/viva-cuba_202601/Viva%20Cuba.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de Cannes", year: 2005, category: "Grand Prix Écrans Juniors" }
    ],
    cast: [
      { name: "Malú Tarrau", role: "Malú" },
      { name: "Jorgito Miló", role: "Jorgito" }
    ]
  },
  {
    id: "barrio-cuba",
    addedAt: "2026-01-04",
    title: "Barrio Cuba",
    year: 2005,
    director: "Humberto Solás",
    poster: posterBarrioCuba,
    duration: "105 min",
    genre: ["Drama"],
    synopsis: "Magalis, Ignacio, Vivian, Miguelito y Santo son algunos de los personajes que pueblan Barrio Cuba, seres que buscan su pedazo de felicidad en La Habana, que apuran la vida y se rebelan contra un destino incierto. Es una historia de luchadores, hombres y mujeres, jóvenes y viejos, cuyas vidas se cruzan tejiendo un mosaico de emociones, a veces contradictorias, siempre honestas.",
    videoUrl: "https://archive.org/download/barrio-cuba/Barrio%20Cuba.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de Huelva, España", year: 2005, category: "Premio del Público Colón de Plata y Mención Especial al realizador" },
      { name: "27º Festival Internacional del Nuevo Cine Latinoamericano de La Habana", year: 2005, category: "Premio Especial del Jurado, Mejor Actuación Femenina ex aequo (Luisa María Jiménez), Tercer Premio del Público, Mejor Cartel y Premio El Mégano" }
    ],
    cast: [
      { name: "Jorge Perugorría", role: "El Chino" },
      { name: "Isabel Santos", role: "Vivian" },
      { name: "Mario Limonta", role: "Ignacio" },
      { name: "Adela Legrá", role: "" },
      { name: "Luisa María Jiménez", role: "Magalis" },
      { name: "Rafael Lahera", role: "" },
      { name: "Enrique Molina", role: "Padre de Magalis" },
      { name: "Manuel Porto", role: "" }
    ],
    notes: "Guion de Humberto Solás, Sergio Benvenuto y Elia Solás. Coproducción Cuba/España, ICAIC."
  },
  {
    id: "90-millas",
    addedAt: "2026-01-04",
    title: "90 millas",
    year: 2005,
    director: "Francisco Rodríguez",
    poster: poster90Millas,
    duration: "100 min",
    genre: ["Drama"],
    synopsis: "Una familia cubana decide emprender un peligroso viaje en balsa hacia Estados Unidos, enfrentándose al mar y a sus propios demonios.",
    videoUrl: "https://archive.org/download/el-mani-es-asi/90%20Millas.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de Cine Latino de Nueva York", year: 2005, category: "Mejor Película" }
    ],
    cast: [
      { name: "Alexis Valdés", role: "" },
      { name: "Claudia Rojas", role: "" },
      { name: "Jorge Herrera", role: "" },
      { name: "Sergio Lucas", role: "" },
      { name: "Enrique Molina", role: "" },
      { name: "Daisy Granados", role: "" },
      { name: "Joel Guillén", role: "" }
    ]
  },
  {
    id: "frutas-en-el-cafe",
    addedAt: "2025-12-31",
    title: "Frutas en el café",
    year: 2005,
    director: "Humberto Padrón",
    poster: posterFrutas,
    duration: "95 min",
    genre: ["Drama", "Thriller"],
    synopsis: "Tres historias se entrelazan en La Habana: una prostituta, un pintor y un político. Un thriller sobre decisiones límite.",
    videoUrl: "https://archive.org/download/frutas-en-el-cafe/Frutas%20En%20El%20Caf%C3%A9.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Yailene Sierra", role: "Faria" },
      { name: "Jorge Perugorría", role: "Avelino" },
      { name: "Gilda Bello", role: "Miro" },
      { name: "Eman Xor Oña", role: "Yimi" },
      { name: "Mario Guerra", role: "Chulo" },
      { name: "María Isabel Díaz", role: "Teresa" },
    ],
  },
  {
    id: "rey-habana",
    addedAt: "2025-12-28",
    title: "Un rey en La Habana",
    year: 2005,
    director: "Alexis Valdés",
    poster: posterReyHabana,
    duration: "97 min",
    genre: ["Comedia"],
    synopsis: "Papito es un joven actor criado en un barrio marginal que sueña con salir adelante. Una comedia sobre supervivencia, amor y sueños en La Habana.",
    awards: [
      { name: "Festival de Comedia de Peñíscola", year: 2005, category: "Premio del Público" }
    ],
    videoUrl: "https://archive.org/download/un-rey-en-la-habana-dvdrip-spanish-xvi-d-1.1-sedg/Un%20Rey%20En%20La%20Habana%20(DVDRip%20Spanish%20XviD%201.1)(SEDG).mp4",
    trailerUrl: "",
    cast: [
      { name: "Alexis Valdés", role: "Papito" },
      { name: "Carmen Salinas", role: "La Caimana" }
    ],
    notes: "Ópera prima de Alexis Valdés como director."
  },
  {
    id: "habana-blues",
    addedAt: "2025-12-28",
    title: "Habana Blues",
    year: 2005,
    director: "Benito Zambrano",
    poster: posterHabanaBlues,
    duration: "115 min",
    genre: ["Drama", "Musical"],
    synopsis: "Dos músicos cubanos enfrentan un dilema: aceptar un contrato en España dejando atrás sus raíces o quedarse en Cuba.",
    videoUrl: "https://archive.org/download/habana-blues/Habana%20Blues.mp4", 
    trailerUrl: "https://www.youtube.com/embed/5lEAnDR46zo", 
    awards: [
      { name: "Premios Goya", year: 2006, category: "Mejor Música Original" },
      { name: "Premios Goya", year: 2006, category: "Mejor Montaje" }
    ],
    cast: [
      { name: "Alberto Yoel", role: "Ruy" }, 
      { name: "Roberto Sanmartín", role: "Tito" },
      { name: "Alexis Díaz de Villegas", role: "" },
      { name: "Tomás Cao", role: "" },
      { name: "Yuliet Cruz", role: "" },
      { name: "Yailene Sierra", role: "" },
    ],
    backdrop: heroHabana,
  },
  {
    id: "el-benny",
    addedAt: "2026-01-04",
    title: "El Benny",
    year: 2006,
    director: "Jorge Luis Sánchez",
    poster: posterElBenny,
    duration: "125 min",
    genre: ["Musical", "Biopic"],
    synopsis: "Biografía novelada de Benny Moré, el Bárbaro del Ritmo. La película recorre su genialidad musical, sus excesos y su lucha interna en la Cuba de los años 50.",
    videoUrl: "https://archive.org/download/el-benny/El%20Benny.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de Locarno", year: 2006, category: "Premio Boccalino" }
    ],
    cast: [
      { name: "Renny Arozarena", role: "Benny Moré" },
      { name: "Enrique Molina", role: "Olimpio" },
      { name: "Carlos Ever Fonseca", role: "" },
      { name: "Mario Guerra", role: "Monchy" }
    ]
  },
  {
    id: "paginas-del-diario-de-mauricio",
    addedAt: "2026-01-04",
    title: "Páginas del diario de Mauricio",
    year: 2006,
    director: "Manuel Pérez Paredes",
    poster: posterPaginasMauricio,
    duration: "100 min",
    genre: ["Drama"],
    synopsis: "Mauricio repasa su vida y los acontecimientos de Cuba desde el año 2000, en un día crucial: su cumpleaños 60.",
    videoUrl: "https://archive.org/download/paginas-del-diario-de-mauricio/Paginas%20del%20Diario%20de%20Mauricio.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de La Habana", year: 2006, category: "Premio Especial del Jurado" }
    ],
    cast: [
      { name: "Rolando Brito", role: "Mauricio" },
      { name: "Larisa Vega", role: "Esposa" }
    ]
  },
  {
    id: "personal-belongings",
    addedAt: "2026-10-22",
    title: "Personal Belongings",
    year: 2006,
    director: "Alejandro Brugués",
    poster: posterPersonalBelongings,
    duration: "99 min",
    genre: ["Drama", "Romance"],
    synopsis: "Ana es una joven médica que se queda en Cuba cuando su familia se marcha hacia Estados Unidos en una balsa. Ernesto lleva años intentando salir del país con sus pocas pertenencias, de embajada en embajada. Se conocen cuando él acude a la clínica donde ella trabaja. Cada uno ve en el otro lo que le falta, pero los caminos que han elegido los mantienen separados, y aun así se enamoran. La película aborda la emigración y el dolor que provoca, un tema recurrente en el arte y la literatura cubanos.",
    videoUrl: "https://archive.org/download/personal-belogings/Personal%20belogings.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Caleb Casas", role: "Ernesto" },
      { name: "Heidi García", role: "Ana" },
      { name: "Osvaldo Doimeadiós", role: "Alberto" },
      { name: "Rubén Breña", role: "El doctor" },
      { name: "Roly Peña", role: "Leo" },
      { name: "Jazz Vilá", role: "Mayito" },
      { name: "Caridad Herrera", role: "Balsera n.º 1" }
    ],
    notes: "Ópera prima de Alejandro Brugués, director de Juan de los Muertos (2011). Producción cubana, 2006."
  },
  {
    id: "el-eden-perdido",
    addedAt: "2026-01-04",
    title: "El Edén perdido",
    year: 2007,
    director: "Manuel Estudillo",
    poster: posterElEdenPerdido,
    duration: "96 min",
    genre: ["Drama", "Histórico", "Romance"],
    synopsis: "Un hombre vive marcado por la memoria de su madre, una heroína mambisa de la guerra de 1895. Tras su muerte se marcha a España y en 1931 regresa a Cuba para reclamar los bienes de la familia, donde se enfrenta al amor y la muerte, la sinceridad y la falsedad, el dolor y el rencor.",
    videoUrl: "https://archive.org/download/el-benny/El%20Ed%C3%A9n%20Perdido.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Ana Polvorosa", role: "" },
      { name: "Ana de Armas", role: "" }
    ]
  },
  {
    id: "camino-al-eden",
    addedAt: "2026-01-04",
    title: "Camino al Edén",
    year: 2007,
    director: "Daniel Díaz Torres",
    poster: posterCaminoEden,
    duration: "90 min",
    genre: ["Drama", "Histórico", "Romance"],
    synopsis: "Una historia de amor y guerra donde una mujer española en la Cuba colonial debe transformar su visión del mundo ante el conflicto independentista.",
    videoUrl: "https://archive.org/download/el-benny/Camino%20al%20eden.ia.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Pilar Punzano", role: "" },
      { name: "Álvaro de Luna", role: "" },
      { name: "Lieter Ledesma", role: "" },
      { name: "Carlos Ever Fonseca", role: "" },
      { name: "Limara Meneses", role: "" },
      { name: "Asenet Rodríguez", role: "" },
      { name: "Fernando Hechavarría", role: "" },
      { name: "Mario Guerra", role: "" },
      { name: "Salvador Palomino", role: "" },
      { name: "Raúl Pomares", role: "" }
    ]
  },
{
  id: "rosa-la-china",
  addedAt: "2026-01-10",
  title: "Rosa la china",
  director: "Valeria Sarmiento",
  year: 2002,
  genre: ["Drama", "Romance"],
  duration: "115 min",
  synopsis: "Rosa, una mujer apasionada y de fuerte carácter en La Habana, busca reencontrar el amor mientras navega por las complejidades de la vida cotidiana y las relaciones en la isla.",
  poster: posterRosaLaChina,
  videoUrl: "https://archive.org/download/el-mani-es-asi/Rosa%20La%20China.mp4",
  cast: [
    { name: "Mirta Ibarra", role: "Rosa" },
    { name: "Azucena De La Fuente", role: "" }
  ]
},
{
  id: "en-fin-el-mar",
  addedAt: "2026-01-10",
  title: "En fin, el mar (Al fin, el mar)",
  director: "Jorge Dyszel",
  year: 2003,
  genre: ["Drama", "Romance"],
  duration: "102 min",
  synopsis: "Tony, un operador financiero de Nueva York de origen cubano, encuentra los restos de una balsa con un nombre pintado. Su viaje a Cuba para encontrar respuestas le lleva a conocer a Mariana, una nadadora de ballet acuático, descubriendo que no todo es lo que parece.",
  poster: posterEnfinElMar,
  videoUrl:"https://archive.org/download/el-mani-es-asi/En%20Fin%2C%20El%20Mar-2003.mp4",
  cast: [
    { name: "Audry Gutiérrez Alea", role: "Mariana" },
    { name: "Joel Joan", role: "Tony" },
    { name: "Vladimir Cruz", role: "" }
  ]
},
{
  id: "hormigas-en-la-boca",
  addedAt: "2026-01-10",
  title: "Hormigas en la boca",
  director: "Mariano Barroso",
  year: 2004,
  genre: ["Thriller", "Crimen", "Histórico"],
  duration: "95 min",
  synopsis: "La Habana, 1958. Martín vuelve a la isla tras años de cárcel en España para buscar a Julia y el botín de un antiguo robo. En medio de la agitación política previa a la revolución, se ve envuelto en una trama de traición y pasiones peligrosas.",
  poster: posterHormigas,
  awards: [{ name: "Festival de Málaga", year: 2004, category: "Premio Especial del Jurado" }],
  videoUrl:"https://archive.org/download/el-mani-es-asi/Hormigas%20En%20La%20Boca..mp4",
  cast: [
    { name: "Eduard Fernández", role: "Martín" },
    { name: "Jorge Perugorría", role: "" },
    { name: "Ariadna Gil", role: "Julia" }
  ]
},
{
  id: "una-rosa-de-francia",
  addedAt: "2026-01-10",
  title: "Una rosa de Francia",
  director: "Manuel Gutiérrez Aragón",
  year: 2005,
  genre: ["Aventuras", "Drama", "Romance"],
  duration: "100 min",
  synopsis: "En la Cuba pre-revolucionaria, Andrés, un joven idealista, se enamora de Marie (Ana de Armas), una chica bajo la tutela de Simón, un contrabandista español. Juntos intentan escapar de la isla hacia una nueva vida.",
  poster: posterUnaRosaDeFrancia,
  videoUrl: "https://archive.org/download/una.-rosa.-de.-francia/Una.Rosa.De.Francia.mp4",
  cast: [
    { name: "Ana de Armas", role: "Marie" },
    { name: "Álex González", role: "Andrés" },
    { name: "Jorge Perugorría", role: "Simón" },
    { name: "Enrique Almirante", role: "" }
  ]
},
  {
    id: "cuerno-abundancia",
    addedAt: "2025-12-28",
    title: "El cuerno de la abundancia",
    year: 2008,
    director: "Juan Carlos Tabío",
    poster: posterCuernoAbundancia,
    duration: "110 min",
    genre: ["Comedia", "Sátira"],
    synopsis: "Los habitantes de un pueblo cubano descubren que podrían heredar una fortuna millonaria de un antepasado, desatando el caos.",
    awards: [
      { name: "Festival de La Habana", year: 2008, category: "Premio del Público" }
    ],
    videoUrl: "https://archive.org/download/el-cuerno-de-la-abundancia/El%20Cuerno%20De%20La%20Abundancia.mp4",
    trailerUrl: "",
    cast: [
      { name: "Jorge Perugorría", role: "Bernardito" },
      { name: "Enrique Molina", role: "Bernardo" },
      { name: "Paula Alí", role: "Asunción" },
      { name: "Yoima Valdés", role: "Yurima" },
      { name: "Laura de la Uz", role: "Zobeida" },
      { name: "Annia Bu Maure", role: "Marthica" },
      { name: "Tahimí Alvariño", role: "Nadia" },
      { name: "Vladimir Cruz", role: "Alfonso" },
      { name: "Mirta Ibarra", role: "Charo" },
      { name: "Alexis Díaz de Villegas", role: "Miguelón" },
      { name: "Rodolfo Rodríguez Faxas", role: "Guillermo" },
      { name: "Ibrahim Ceballo", role: "Titico" },
      { name: "Bárbaro Marín", role: "José Luis" },
      { name: "Omar Franco", role: "Dr. Ortiz" },
      { name: "Patricio Wood", role: "Agustín" },
      { name: "Héctor Quintero", role: "Presidente" },
      { name: "René de la Cruz (hijo)", role: "Pipo" },
      { name: "Andros Perugorría", role: "Yuliesky" },
      { name: "Kelvis Sorita", role: "Pancho" },
      { name: "Roberto Viña", role: "Papo" },
      { name: "Verónica Díaz", role: "Rosita" },
      { name: "Jorge Losada", role: "Gutiérrez" },
      { name: "Alfredo Rodríguez", role: "Alfredito Rodríguez" },
      { name: "Edith Massola", role: "Conductora de TV" },
      { name: "Juan Carlos Roselló", role: "Cuchito" },
      { name: "Lourdes Fernández", role: "María" },
      { name: "Tomás Cao", role: "Trabajador" },
      { name: "Mario Limonta", role: "Cliente disgustado" },
      { name: "Serafín García", role: "Abuelo de Miguelón" }
    ],
    notes: "Una sátira sobre la ambición."
  },
  {
    id: "cercania",
    addedAt: "2026-01-04",
    title: "Cercanía",
    year: 2008,
    director: "Rolando Díaz",
    poster: posterCercania,
    duration: "95 min",
    genre: ["Drama"],
    synopsis: "Heriberto, un cubano de origen canario de 78 años, viaja a Miami invitado por su hijo médico tras diez años de separación. El reencuentro no es solo con su hijo, sino también con un antiguo amor del pasado. Un drama sobre el dolor de la separación familiar en el exilio cubano, con la perseverancia de un hombre mayor como eje central.",
    videoUrl: "https://archive.org/download/cercania/Cercan%C3%ADa.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Reinaldo Miravalles", role: "Heriberto" },
      { name: "Gretel Trujillo", role: "" },
      { name: "Larry Villanueva", role: "" },
      { name: "Ana Viñas", role: "" },
      { name: "Carlos Cruz", role: "" }
    ],
    notes: "Coproducción Cuba/España. Producción: Luna Llena Producciones SL / American Country Broadcasting TV."
  },
  {
    id: "che-el-argentino",
    addedAt: "2026-08-04",
    title: "Che, el argentino",
    year: 2008,
    director: "Steven Soderbergh",
    poster: posterCheArgentino,
    duration: "134 min",
    genre: ["Biopic", "Bélico", "Drama"],
    synopsis: "Desde el encuentro de Ernesto 'Che' Guevara con Fidel Castro en México, en 1955, hasta la toma de Santa Clara y el triunfo de la Revolución en 1959, la película sigue la campaña guerrillera cubana, alternada con su viaje a Nueva York en 1964 para hablar ante la ONU.",
    videoUrl: "https://archive.org/download/el-argentino/El%20argentino.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de Cannes", year: 2008, category: "Mejor Actor (Benicio del Toro)" }
    ],
    cast: [
      { name: "Benicio del Toro", role: "Che Guevara" },
      { name: "Demián Bichir", role: "Fidel Castro" }
    ]
  },
    {
    id: "che-la-guerrilla",
    addedAt: "2026-08-04",
    title: "Che, la guerrilla",
    year: 2008,
    director: "Steven Soderbergh",
    poster: posterChe,
    duration: "134 min",
    genre: ["Biopic", "Bélico", "Drama"],
    synopsis: "Tras dejar Cuba, Ernesto 'Che' Guevara organiza en 1966 la guerrilla en Bolivia. La película sigue la campaña desde su llegada al país hasta su captura y muerte, en octubre de 1967.",
    videoUrl: "https://archive.org/download/el-argentino/Guerrilla.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de Cannes", year: 2008, category: "Mejor Actor (Benicio del Toro)" }
    ],
    cast: [
      { name: "Benicio del Toro", role: "Che Guevara" },
      { name: "Demián Bichir", role: "Fidel Castro" }
    ]
  },
  {
    id: "los-dioses-rotos",
    addedAt: "2025-12-28",
    title: "Los dioses rotos",
    year: 2008,
    director: "Ernesto Daranas",
    poster: posterDiosesRotos,
    duration: "93 min",
    genre: ["Drama", "Histórico"],
    synopsis: "Laura investiga al famoso proxeneta Alberto Yarini, adentrándose en zonas oscuras donde pasado y presente se entrelazan.",
    videoUrl: "https://archive.org/download/el-argentino/Los%20Dioses%20Rotos.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de La Habana", year: 2008, category: "Premio del Público" },
      { name: "Premios ACE (Nueva York)", year: 2009, category: "Mejor Película" }
    ],
    cast: [
      { name: "Silvia Águila", role: "Laura" }, 
      { name: "Carlos Ever Fonseca", role: "Alberto" },
      { name: "Héctor Noas", role: "Rosendo" },
    ],
  },
  {
  id: "ciudad-en-rojo",
  addedAt: "2026-01-10",
  title: "Ciudad en rojo",
  director: "Rebeca Chávez",
  year: 2008,
  genre: ["Drama", "Histórico"],
  duration: "90 min",
  synopsis: "Santiago de Cuba, 1957. La ciudad vive bajo la tensión de la lucha clandestina contra la dictadura de Batista. En medio de la violencia y el peligro constante, un grupo de jóvenes revolucionarios intenta sobrevivir y amar sin perder la ternura.",
  poster: posterCiudadEnRojo,
  videoUrl: "https://archive.org/download/el-argentino/Ciudad%20En%20Rojo.mp4",
  cast: [
    { name: "Rafael Ernesto Hernández", role: "" },
    { name: "Eman Xor Oña", role: "" },
    { name: "Carlos Enrique Almirante", role: "" },
    { name: "Leonardo Benítez", role: "" },
    { name: "Fernando Hechavarría", role: "" },
    { name: "Mario Guerra", role: "" }
  ]
},
{
  id: "cuando-la-verdad-despierta",
  addedAt: "2026-01-10",
  title: "Cuando la verdad despierta",
  director: "Angelo Rizzi",
  year: 2008,
  genre: ["Drama", "Thriller"],
  duration: "90 min",
  synopsis: "Reconstruye el atentado con bomba ocurrido en el hotel Copacabana de La Habana el 4 de septiembre de 1997, que le costó la vida al joven empresario italiano Fabio Di Celmo, la única víctima mortal de una serie de atentados contra sitios turísticos de la capital cubana ese año. La película, basada en las confesiones del autor material del atentado, el salvadoreño Ernesto Cruz León, sigue la trama a través de varios planos espaciales (Cuba, El Salvador, Miami, Washington) para situar el contexto de la operación.",
  poster: posterCuandoLaVerdadDespierta,
  videoUrl: "https://archive.org/download/cuando-la-verdad-despierta/cuando%20la%20verdad%20despierta.mp4",
  trailerUrl: "",
  awards: [],
  cast: [
    { name: "Michel Altieri", role: "Fabio Di Celmo" },
    { name: "Michael Wong", role: "John Mack" },
    { name: "Carlos Padrón", role: "Posada Carriles" },
    { name: "Rogelio Blaín", role: "" },
    { name: "Enrique Molina", role: "" },
    { name: "Verónica Lynn", role: "" },
    { name: "Armando Tomey", role: "" },
    { name: "Patricio Wood", role: "" },
    { name: "Enrique Almirante", role: "Giustino Di Celmo" },
    { name: "Yamil Jaled", role: "" },
    { name: "Roberto Perdomo", role: "" },
    { name: "Max Álvarez", role: "" },
    { name: "Rubén Breña", role: "" }
  ],
  notes: "Título de trabajo inicial: 'El muchacho del Copacabana'. Coproducción Cuba/Italia/España. Producción ICAIC junto con Trimagen y la agencia Caricatos (Cuba), con respaldo de las Fuerzas Armadas y el Ministerio del Interior cubanos, más instituciones italianas y españolas."
},
{
  id: "el-premio-flaco",
  addedAt: "2026-01-10",
  title: "El premio flaco",
  director: "Juan Carlos Cremata",
  year: 2009,
  genre: ["Comedia", "Drama"],
  duration: "90 min",
  synopsis: "Adaptación de la obra de Héctor Quintero. Iluminada gana un premio en un concurso que consiste en una casa nueva y despensa llena. Sin embargo, su suerte atrae la envidia y el oportunismo de vecinos y familiares, convirtiendo el premio en una pesadilla tragicómica.",
  poster: posterElPremioFlaco,
  videoUrl: "https://archive.org/download/los-dioses-rotos_202601/EL%20PREMIO%20FLACO%20VCD.mp4",
  cast: [
    { name: "Rosa Vasconcelos", role: "Iluminada" },
    { name: "Alina Rodríguez", role: "" },
    { name: "Blanca Rosa Blanco", role: "Azucena del Río" },
    { name: "Carlos Gonzalvo", role: "" },
    { name: "Luis Alberto García (hijo)", role: "" }
  ]
},
{
  id: "la-anunciacion",
  addedAt: "2026-01-10",
  title: "La anunciación",
  director: "Enrique Pineda Barnet",
  year: 2009,
  genre: ["Drama"],
  duration: "80 min",
  synopsis: "Una anciana médium convoca a su familia, dispersa por la emigración y los conflictos, para una reunión espiritual y física en La Habana. Un drama íntimo sobre la separación, la fe y la reconciliación familiar.",
  poster: posterLaAnunciacion,
  videoUrl: "https://archive.org/download/los-dioses-rotos_202601/La%20anunciacion.mp4",
  cast: [
    { name: "Verónica Lynn", role: "Amada" },
    { name: "Héctor Noas", role: "Hijo" },
    { name: "Broselianda Hernández", role: "" }
  ]
},
  {
    id: "mas-vampiros-en-la-habana-2003",
    addedAt: "2026-11-24",
    title: "¡Más vampiros en La Habana!",
    year: 2003,
    director: "Juan Padrón",
    poster: posterMasVampiros,
    duration: "83 min",
    genre: ["Animación", "Comedia"],
    synopsis: "Pepín, el hijo de Pepe el Vampiro, crea una bebida más potente que el Vampisol, la Vampiyaba. Mafiosos, vampiros y un comando nazi llegan a Cuba tras ella, y Pepe tendrá que salvar a su hijo, su matrimonio y su club. Es la continuación de ¡Vampiros en La Habana!",
    videoUrl: "https://archive.org/download/mas-vampiros-en-la-habana-2003-4k-espanol/M%C3%A1s%20Vampiros%20en%20La%20Habana%20(2003)%20%5B4k%5D%20%5BEspa%C3%B1ol%5D.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de La Habana", year: 2003, category: "Gran Coral, premio a la mejor animación" }
    ],
    cast: [
      { name: "Manuel Marín", role: "" },
      { name: "Frank González", role: "" },
      { name: "Irela Bravo", role: "" },
      { name: "Mirella Guillot", role: "" },
      { name: "Carlos González", role: "" },
      { name: "Jorge Perugorría", role: "" },
      { name: "Luis Alberto García (hijo)", role: "" },
      { name: "Rigoberto Ferrera", role: "" },
      { name: "Raúl Espinosa", role: "" },
      { name: "Leonardo Pérez", role: "" }
    ],
    notes: "Secuela de ¡Vampiros en La Habana! (1985). País: Cuba, España y Alemania. Producción del ICAIC y TVE, con Durniock Producciones (versión alemana) y la colaboración del Programa Ibermedia y Canal Plus. Guion y dirección de Juan Padrón, con asesoría dramatúrgica de Senel Paz. Música de Robert Egues (Rembert Egües según EcuRed); fotografía de Armando Alba. Año: 2003 según Wikipedia, TMDB y el cartel; EcuRed habla de 2003-2004. Duración: 83 min según el archivo de archive.org; 80 min según Wikipedia y TMDB. La copia de archive.org tiene una resolución real de 256×144 aunque el título del item dice 4K. El reparto de voces procede de Wikipedia y EcuRed; no se asocian actores a personajes."
  },
  {
    id: "madrigal-2007",
    addedAt: "2026-11-25",
    title: "Madrigal",
    year: 2007,
    director: "Fernando Pérez",
    poster: posterMadrigal,
    duration: "112 min",
    genre: ["Drama", "Romance"],
    synopsis: "Javier, un joven actor dado a las fantasías, se enamora de Luisita, una mujer encerrada en sus complejos y en sus secretos. Su historia de amor crece sin que quede claro dónde termina la verdad y dónde empieza la mentira, y a ella se suma un relato futurista escrito por el propio Javier. Dedicada al cineasta francés René Clair, la película retoma el final alternativo de Les grandes manœuvres (1955) para trasladarlo a una historia de amor en La Habana actual.",
    videoUrl: "https://archive.org/download/peli-cuba-madrigal.-avi/PeliCuba%20-%20Madrigal.%20avi.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de Cine Latinoamericano de Utrecht", year: 2007, category: "Premio Ángel" },
      { name: "Festival Internacional de Cine de Setúbal (Festroia)", year: 2007, category: "Delfín de Plata a la mejor fotografía (Raúl Pérez Ureta)" },
      { name: "Festival de Cine Latino de Los Ángeles", year: 2007, category: "Mejor guion" }
    ],
    cast: [
      { name: "Liety Chaviano", role: "" },
      { name: "Carlos Enrique Almirante", role: "" },
      { name: "Ana de Armas", role: "" },
      { name: "Luis Alberto García (hijo)", role: "" },
      { name: "Carla Sánchez", role: "" },
      { name: "Yailene Sierra", role: "" },
      { name: "Armando Fernández Soler", role: "" },
      { name: "Jorge Molina", role: "" }
    ],
    notes: "País: Cuba y España (coproducción; los créditos de la copia citan a ICAIC y Wanda Vision, la colaboración del Ministerio de Cultura de España, el apoyo del Programa Ibermedia y la financiación del ICO, con la mención «Una producción hispano-cubana»). Guion de Fernando Pérez y Eduardo del Llano. Música de Edesio Alejandro; fotografía de Raúl Pérez Ureta. Presentada en la sección Berlinale Special de la Berlinale de 2007 (función del 15 de febrero) y estrenada en España en marzo de 2007. Año: 2007 según Wikipedia, MUBI y el programa de la Berlinale; 2006 según Cineuropa, el Observatorio Europeo del Audiovisual y los créditos de la propia copia (© MMVI). Duración: 112 min según el archivo de archive.org, Wikipedia, MUBI y la Berlinale; 110 min según Cinemanía. Los premios proceden de Wikipedia y EcuRed. No se asocian actores a personajes: ninguna fuente consultada los atribuye con seguridad."
  },
  {
    id: "la-noche-de-los-inocentes-2007",
    addedAt: "2026-12-07",
    title: "La noche de los inocentes",
    year: 2007,
    director: "Arturo Sotto",
    poster: posterLaNocheDeLosInocentes,
    duration: "105 min",
    genre: ["Drama", "Comedia"],
    synopsis: "En la noche del 28 de diciembre, Día de los Inocentes, un joven llega apaleado y abandonado a urgencias de un hospital de La Habana y todos suponen que es un travesti. Una enfermera convence a su exnovio, un expolicía llamado Frank, para que investigue lo ocurrido, y esa noche el caso lo va metiendo en los secretos de una familia cubana.",
    videoUrl: "https://archive.org/download/la-noche-de-los-inocentes-2007-eng-subs/La%20noche%20de%20los%20inocentes%20(2007)%20ENG%20SUBS.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de Biarritz", year: 2007, category: "Premio Especial del Jurado" }
    ],
    cast: [
      { name: "Jorge Perugorría", role: "" },
      { name: "Silvia Águila", role: "" },
      { name: "Susana Pérez", role: "" }
    ],
    notes: "País: Cuba. Producción: ICAIC, Giano Produzioni y Fénix P.C.; productores: Camilo Vives, Davide Riondino y Francisco Álvarez. Guion: Arturo Sotto. Fotografía: Ernesto Granado. Edición: Osvaldo Donatién. Música: Ernán López Nussa. Sonido: Ricardo Istueta, Javier Figueroa y Daniel Goldstein. Ambientada en una sola noche, la del 28 de diciembre (Día de los Santos Inocentes). La copia disponible tiene subtítulos en inglés incrustados en la imagen. Otras fuentes dan una duración de 100 minutos."
  },
  {
    id: "omerta-2008",
    addedAt: "2026-12-08",
    title: "Omertá",
    year: 2008,
    director: "Pavel Giroud",
    poster: posterOmerta,
    duration: "82 min",
    genre: ["Drama", "Thriller"],
    synopsis: "La Habana, 1960. Rolo Santos fue durante toda su vida guardaespaldas del gánster más temido de Cuba y ahora es un anciano que ve pasar el triunfo de la Revolución sin saber muy bien dónde queda su lugar. Su antiguo jefe, obligado a huir del país, vuelve a llamarlo para una última misión: custodiar el oro que dejó enterrado en su mansión.",
    videoUrl: "https://archive.org/download/omerta-cuba-2008-pavel-giroud/Omert%C3%A1%20(Cuba%2C%202008)%20Pavel%20Giroud.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival Internacional del Nuevo Cine Latinoamericano de La Habana", year: 2008, category: "Premio Vigía" }
    ],
    cast: [
      { name: "Manuel Porto", role: "Rolo Santos" },
      { name: "Kike Quiñones", role: "" },
      { name: "Yadier Fernández", role: "" },
      { name: "Teresa Calo", role: "" },
      { name: "José Ramón Argoitia", role: "" },
      { name: "Ulyk Anello", role: "" }
    ],
    notes: "País: Cuba y España (coproducción del ICAIC con Abra Producciones y TVE). Guion: Pavel Giroud. Producción: Camilo Vives y Joxe Portela. Fotografía: Luis Najmias Jr. Música: Pascal Gaigne. La copia disponible tiene resolución baja (416×240)."
  },
  {
    id: "manana-2006",
    addedAt: "2026-12-08",
    title: "Mañana",
    year: 2006,
    director: "Alejandro Moya (Iskánder)",
    poster: posterManana, // tarjeta provisional de CineCuba (sin cartel original); sustituir si aparece uno
    duration: "100 min",
    genre: ["Drama"],
    synopsis: "Tony, un joven habanero de veinticinco años, vive con sus padres, su hermana y su cuñado una vida despreocupada, vanidosa y centrada en los placeres. El día de su cumpleaños acepta ayudar a un amigo a mover un viejo refrigerador en su coche, y una cadena de sucesos casuales en pocas horas cambia de golpe su vida y la de su familia. Una película sobre la irresponsabilidad, la intolerancia y las consecuencias de nuestros actos.",
    videoUrl: "https://archive.org/download/film-cubano-manana-producida-por-el-instituto-cubano-de-cine/Film%20cubano%D7%83%20%E2%80%9CMan%CC%83ana%E2%80%9C%20Producida%20por%20el%20%20Instituto%20cubano%20de%20cine.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Rafael Ernesto Hernández", role: "" },
      { name: "Violeta Rodríguez", role: "" },
      { name: "Hugo Reyes", role: "" },
      { name: "Adria Santana", role: "" },
      { name: "Enrique Molina", role: "" },
      { name: "David González", role: "" },
      { name: "Lieter Ledesma", role: "" },
      { name: "Amanda Sánchez", role: "" },
      { name: "Leonardo Benítez", role: "" },
      { name: "Daina Molina", role: "" },
      { name: "Mario Balmaseda", role: "" },
      { name: "Coralia Veloz", role: "" },
      { name: "Serafín García", role: "" },
      { name: "Dianelis Brito", role: "" }
    ],
    notes: "País: Cuba. Producción independiente de Adriana Moya, con el respaldo del ICAIC. Guion, dirección y dirección de arte: Alejandro Moya (Iskánder), en su debut como director. Fotografía: Ángel Alderete. Edición: Carlos Alberto Carnero. Sonido: Esteban Vázquez. Rodada en MiniDV. Las fuentes dan una duración de 105 minutos; la copia disponible dura 100 minutos."
  }
];

// ============================================================================
// DÉCADA DE 2010
// ============================================================================

const movies2010s: Movie[] = [
  {
    id: "vuelos-prohibidos",
    addedAt: "2026-10-31",
    title: "Vuelos prohibidos",
    year: 2015,
    director: "Rigoberto López",
    poster: posterVuelosProhibidos,
    duration: "83 min",
    genre: ["Drama", "Romance"],
    synopsis: "Historia de amor entre París y La Habana. Un fotorreportero cubano que realiza documentales para cine y televisión coincide con Monique, una joven francesa, y su relación sirve de hilo para mirar la Cuba actual desde dos orillas.",
    videoUrl: "https://archive.org/download/vuelos-prohibidos-2015-paulo-fg/Vuelos%20Prohibidos%202015%20(Paulo%20FG).mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Paulo FG", role: "" },
      { name: "Sanaa Alaoui", role: "" },
      { name: "Daisy Granados", role: "" },
      { name: "Mario Balmaseda", role: "" },
      { name: "Marianne Borgo", role: "" },
      { name: "Marc Larnaudie", role: "" },
      { name: "Ray Reboul", role: "" },
      { name: "Karim Liazid", role: "" },
      { name: "Manuel Porto", role: "" }
    ],
    notes: "País: Cuba. Rodada en París y La Habana, con escenas en el Castillo de la Punta, el Malecón y el Hotel Meliá Cohíba. Primer largometraje como actor del cantante Paulo FG. Duración de la copia: 83 min."
  },
  {
    id: "se-vende",
    addedAt: "2026-10-17",
    title: "Se vende",
    year: 2012,
    director: "Jorge Perugorría",
    poster: posterSeVende,
    duration: "95 min",
    genre: ["Comedia", "Sátira"],
    synopsis: "Nácar, una joven técnica de laboratorio con serios problemas económicos, conversa a diario con el espíritu de su madre en la tumba familiar. Ella le aconseja vender el panteón para resolver sus apuros. Una comedia de humor negro sobre la vida cotidiana cubana, donde llegar a fin de mes exige maniobras absurdamente creativas.",
    videoUrl: "https://archive.org/download/se-vende/se%20vende.mp4",
    awards: [],
    cast: [
      { name: "Daylenis Fuentes", role: "Nácar" },
      { name: "Jorge Perugorría", role: "Noel" },
      { name: "Mirta Ibarra", role: "La madre" },
      { name: "Mario Balmaseda", role: "El padre" },
      { name: "Yuliet Cruz", role: "La amiga" }
    ],
    notes: "Título internacional: For Sale. Producción del ICAIC. Estrenada en el Festival Internacional del Nuevo Cine Latinoamericano de La Habana en diciembre de 2012; estreno comercial en Cuba en junio de 2013."
  },
  {
    id: "7-dias-en-la-habana",
    addedAt: "2026-08-10",
    title: "7 días en La Habana",
    year: 2012,
    director: ["Benicio del Toro", "Pablo Trapero", "Julio Medem", "Gaspar Noé", "Elia Suleiman", "Juan Carlos Tabío", "Laurent Cantet"],
    poster: poster7DiasEnLaHabana,
    duration: "125 min",
    genre: ["Drama"],
    synopsis: "Siete cortometrajes que narran la vida de distintos personajes en La Habana, cada uno correspondiente a un día de la semana y dirigido por un cineasta diferente. Lejos de los tópicos turísticos, busca reflejar el alma de la ciudad a través de sus barrios, generaciones y culturas, con lugares emblemáticos como el Hotel Nacional y el Malecón como escenario común. Entre los episodios más destacados: el de Elia Suleiman, quien se dirige a sí mismo en su viaje a La Habana para entrevistar a Fidel Castro; y el de Julio Medem, inspirado en la novela cubana Cecilia Valdés o La loma del ángel, de Cirilo Villaverde.",
    videoUrl: "https://archive.org/download/7-dias-en-la-habana/7%20Dias%20en%20la%20Habana.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de Cannes", year: 2012, category: "Selección oficial 'Un Certain Regard'" }
    ],
    cast: [
      { name: "Jorge Perugorría", role: "" },
      { name: "Mirta Ibarra", role: "" },
      { name: "Vladimir Cruz", role: "" },
      { name: "Daisy Granados", role: "" },
      { name: "Emir Kusturica", role: "" },
      { name: "Daniel Brühl", role: "" },
      { name: "Josh Hutcherson", role: "" },
      { name: "Elia Suleiman", role: "" },
      { name: "Othello Rensoli", role: "" },
      { name: "Melvis Estévez", role: "" }
    ],
    notes: "Película de episodios/antología. Guion de Leonardo Padura. Coproducción Francia/España (Morena Films / Full House), sin participación del ICAIC; único director cubano del grupo: Juan Carlos Tabío."
  },
  {
    id: "larga-distancia",
    addedAt: "2026-08-09",
    title: "Larga distancia",
    year: 2010,
    director: "Esteban Insausti",
    poster: posterLargaDistancia,
    duration: "90 min",
    genre: ["Drama"],
    synopsis: "Cuatro amigos han pactado no separarse jamás, hasta que llegan a Cuba los difíciles años 90. Ana cumplirá treinta y cinco años y ha descubierto que ya no tiene amigos a quienes invitar a su celebración, así que decide reinventárselos. Una disección de la mentalidad de quienes parten, centrada en la emigración, el desarraigo y la amistad.",
    videoUrl: "https://archive.org/download/larga-distancia/LARGA%20DISTANCIA.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival Internacional del Nuevo Cine Latinoamericano de La Habana", year: 2010, category: "Premio Especial del Jurado" }
    ],
    cast: [
      { name: "Tomás Cao", role: "Carlos" },
      { name: "Zulema Clares", role: "Ana" },
      { name: "Lynn Cruz", role: "Bárbara" },
      { name: "Alexis Díaz de Villegas", role: "David" },
      { name: "Idalmis García", role: "Teresa" },
      { name: "Annia Bu Maure", role: "" },
      { name: "Alain Ortiz", role: "" },
      { name: "Coralia Veloz", role: "La rusa" },
      { name: "Miriam Socarrás", role: "" },
      { name: "Verónica Lynn", role: "" }
    ],
    notes: "Primer largometraje de ficción de Esteban Insausti, guion propio. Rodada en video digital full-HD. Estrenada el 2 de diciembre de 2010 en Cuba, en el Festival Internacional del Nuevo Cine Latinoamericano de La Habana. Descrita por la crítica como una de las películas más pesimistas y asfixiantes del cine cubano."
  },
  {
  id: "afinidades",
  addedAt: "2026-01-10",
  title: "Afinidades",
  director: ["Vladimir Cruz", "Jorge Perugorría"],
  year: 2010,
  genre: ["Drama", "Thriller"],
  duration: "90 min",
  synopsis: "Dos parejas deciden pasar un fin de semana en un resort exclusivo para salir de la rutina. Lo que comienza como una escapada hedonista se convierte en un juego psicológico sobre los límites del deseo, el poder y el vacío emocional.",
  poster: posterAfinidades,
  videoUrl: "https://archive.org/download/los-dioses-rotos_202601/Afinidades.mp4",
  cast: [
    { name: "Jorge Perugorría", role: "" },
    { name: "Vladimir Cruz", role: "" },
    { name: "Cuca Escribano", role: "" }
  ]
},
{
  id: "boleto-al-paraiso",
  addedAt: "2026-01-10",
  title: "Boleto al paraíso",
  director: "Gerardo Chijona",
  year: 2010,
  genre: ["Drama"],
  duration: "88 min",
  synopsis: "Basada en hechos reales ocurridos en 1993. Un grupo de jóvenes rockeros y desilusionados decide inocularse voluntariamente el virus del VIH para ingresar en un sanatorio, donde creen que encontrarán comida garantizada y paz, su particular 'paraíso'.",
  poster: posterBoletoAlParaiso,
  videoUrl: "https://archive.org/download/m-0-0/M_0_0.mp4",
  awards: [{ name: "Festival de Sundance", year: 2011, category: "Nominada Gran Premio del Jurado" }],
  cast: [
    { name: "Miriel Cejas", role: "Eunice" },
    { name: "Héctor Medina", role: "Alejandro" }
  ]
},
{
  id: "casa-vieja",
  addedAt: "2026-01-10",
  title: "Casa vieja",
  director: "Lester Hamlet",
  year: 2010,
  genre: ["Drama"],
  duration: "95 min",
  synopsis: "Tras la muerte de su padre, esteban regresa a Cuba después de años viviendo en España. El reencuentro con su madre y su hermano en la vieja casa familiar desata secretos guardados, frustraciones y el dolor de la ausencia. Basada en la obra de Abelardo Estorino.",
  poster: posterCasaVieja,
  videoUrl: "https://archive.org/download/los-dioses-rotos_202601/VCD%20CASA%20VIEJA.mp4",
  cast: [
    { name: "Yadier Fernández", role: "Esteban" },
    { name: "Daisy Quintana", role: "Laura" },
    { name: "Alberto Pujol", role: "Diego" },
    { name: "Adria Santana", role: "Onelia" },
    { name: "Susana Tejera", role: "Dalia" },
    { name: "Isabel Santos", role: "Flora" },
    { name: "Manuel Porto", role: "Higinio" }
  ]
},
{
  id: "chamaco",
  addedAt: "2026-01-10",
  title: "Chamaco",
  director: "Juan Carlos Cremata",
  year: 2010,
  genre: ["Drama", "Crimen", "LGBT"],
  duration: "90 min",
  synopsis: "En la oscura noche de La Habana, el asesinato de un joven en el Parque Central conecta a una serie de personajes diversos: prostitución masculina, corrupción, ajedrez y soledad. Una mirada cruda a los márgenes de la sociedad.",
  poster: posterChamaco,
  videoUrl: "https://archive.org/download/los-dioses-rotos_202601/Chamaco.mp4",
  cast: [
    { name: "Pancho García", role: "" },
    { name: "Caleb Casas", role: "" },
    { name: "Fidel Betancourt", role: "" },
    { name: "Aramís Delgado", role: "" },
    { name: "Laura Ramos", role: "" },
    { name: "Alina Rodríguez", role: "" },
    { name: "Luis Alberto García (hijo)", role: "" }
  ]
},
{
  id: "molina-ferozz",
  addedAt: "2026-01-10",
  title: "Molina's Ferozz",
  director: "Jorge Molina",
  year: 2010,
  genre: ["Terror", "Fantasía"],
  duration: "74 min",
  synopsis: "Una reinterpretación visceral, gótica y erótica del cuento de Caperucita Roja ambientada en el campo cubano. Miranda vive con su abuela dominante mientras el deseo y el peligro acechan en el bosque.",
  poster: posterMolinaFeroz,
  videoUrl: "https://archive.org/download/Lisanka/Molina%20Feroz.mp4",
  cast: [
    { name: "Dayana Legrá", role: "Miranda" },
    { name: "Roberto Perdomo", role: "Lobo" },
    { name: "Pancho García", role: "" }
  ]
},
{
  id: "lisanka",
  addedAt: "2026-01-10",
  title: "Lisanka",
  director: "Daniel Díaz Torres",
  year: 2010,
  genre: ["Comedia", "Romance"],
  duration: "105 min",
  synopsis: "En un pueblo ficticio durante la Crisis de los Misiles (1962), tres hombres (dos cubanos y un soldado soviético) se disputan el amor de Lisanka, la muchacha más bella del lugar, mientras el mundo está al borde de la guerra nuclear.",
  poster: posterLisanka,
  videoUrl: "https://archive.org/download/Lisanka/Lisanka.mp4",
  cast: [
    { name: "Miriel Cejas", role: "Lisanka" },
    { name: "Carlos Enrique Almirante", role: "" },
    { name: "Rafael Ernesto Hernández", role: "" },
    { name: "Blanca Rosa Blanco", role: "" },
    { name: "Enrique Molina", role: "" }
  ]
},
{
  id: "extravios",
  addedAt: "2026-01-10",
  title: "Extravíos",
  director: "Alejandro Gil",
  year: 2011,
  genre: ["Drama"],
  duration: "80 min",
  synopsis: "Un escritor en crisis creativa y existencial intenta terminar su novela mientras su realidad se desmorona. Una reflexión sobre el arte, la soledad y la locura en el contexto cubano contemporáneo.",
  poster: posterExtravios,
  videoUrl: "https://archive.org/download/Lisanka/Extravios.mp4",
  cast: [
    { name: "Laura de la Uz", role: "" },
    { name: "Héctor Noas", role: "Escritor" }
  ]
},
{
  id: "fabula",
  addedAt: "2026-01-10",
  title: "Fábula",
  director: "Lester Hamlet",
  year: 2011,
  genre: ["Drama", "Romance"],
  duration: "92 min",
  synopsis: "Arturo e Ignacia, dos jóvenes con sueños frustrados, inician una intensa relación amorosa en una Habana difícil. Deben decidir si luchar por su amor o ceder ante las presiones económicas y la posibilidad de emigrar.",
  poster: posterFabula,
  videoUrl: "https://archive.org/download/Lisanka/fabula.mp4",
  cast: [
    { name: "Carlos Luis González", role: "Arturo" },
    { name: "Alicia Hechavarría", role: "Ignacia" }
  ]
},
{
  id: "sumbe",
  addedAt: "2026-01-10",
  title: "Sumbe",
  director: "Eduardo Moya",
  year: 2011,
  genre: ["Bélico", "Drama", "Histórico"],
  duration: "85 min",
  synopsis: "Basada en hechos reales. Narra la resistencia de un grupo de colaboradores civiles cubanos (médicos, maestros, constructores) en Angola, que debieron tomar las armas para defender la ciudad de Sumbe ante el ataque de fuerzas de la UNITA en 1984.",
  poster: posterSumbe,
  videoUrl: "https://archive.org/download/Lisanka/Sumbe.mp4",
  cast: [
    { name: "Fernando Hechavarría", role: "" },
    { name: "Jorge Martínez", role: "" }
  ]
},
{
  id: "penumbras",
  addedAt: "2026-01-10",
  title: "Penumbras",
  director: "Charlie Medina",
  year: 2012,
  genre: ["Drama"],
  duration: "75 min",
  synopsis: "La Habana de los años 90 durante el Periodo Especial. Tres personajes alquilan habitaciones en una posada barata, enfrentándose a la incertidumbre, la falta de electricidad y la búsqueda de dignidad en medio de la crisis.",
  poster: posterPenumbras,
  videoUrl: "https://archive.org/download/fatima-cubana-2014/PENUMBRA.mp4",  
  cast: [
    { name: "Omar Franco", role: "" },
    { name: "Tomás Cao", role: "" }
  ]
},
{
  id: "pablo-2012",
  addedAt: "2026-10-21",
  title: "Pablo",
  year: 2012,
  director: "Yosmani Acosta Martínez",
  poster: posterPablo,
  duration: "91 min",
  genre: ["Drama"],
  synopsis: "Pablo es un niño de 12 años que, tras perder a su madre y a su abuela, debe irse a vivir con su padre. Drama social rodado en el centro histórico de Camagüey que aborda la violencia intrafamiliar. Guion de Yoel Ortega, con Yosmani Acosta y la periodista Luisa Alejo.",
  awards: [],
  videoUrl: "https://archive.org/download/pablo_20261021/Pablo.mp4",
  trailerUrl: "",
  cast: [
    { name: "Javier Díaz Varona", role: "Pablo (12 años)" },
    { name: "Daniel Barcén Varona", role: "Pablo (5 años)" },
    { name: "Omar Franco", role: "Rogelio" },
    { name: "Aramís Delgado", role: "Mantecón" },
  ],
},
{
  id: "esther-en-alguna-parte",
  addedAt: "2026-01-10",
  title: "Esther en alguna parte",
  director: "Gerardo Chijona",
  year: 2013,
  genre: ["Comedia", "Drama"],
  duration: "95 min",
  synopsis: "Lino, un anciano serio y rutinario, es abordado por Larry, un viejo extravagante que le revela que su difunta esposa, Maruja, tenía una doble vida. Juntos emprenden una búsqueda tragicómica para encontrar a Esther, el amor del pasado de Larry.",
  poster: posterEsther,
  videoUrl: "https://archive.org/download/fatima-cubana-2014/Esther.mp4",
  awards: [{ name: "Havana Film Festival Nueva York", year: 2014, category: "Mejor Actor (Reynaldo Miravalles)" }],
  cast: [
    { name: "Reinaldo Miravalles", role: "Lino" },
    { name: "Enrique Molina", role: "Larry" },
    { name: "Daisy Granados", role: "Maruja" },
    { name: "Luis Alberto García (hijo)", role: "Teniente Chang" },
    { name: "Laura de la Uz", role: "Ofelia" },
    { name: "Héctor Medina", role: "Ismael" },
    { name: "Danae Hernández", role: "Sofía" },
    { name: "Eslinda Núñez", role: "Elenita Ruiz" },
    { name: "Elsa Camp", role: "Rafaela Tomey" },
    { name: "Paula Alí", role: "Julieta Cañizares" },
    { name: "Alicia Bustamante", role: "Mercedes (Huesito)" },
    { name: "Verónica Lynn", role: "Rosa Rosales" },
    { name: "Raúl Pomares", role: "Genaro" },
    { name: "Pancho García", role: "Manolo" },
    { name: "Miriam Learra", role: "Monja" },
    { name: "Miriel Cejas", role: "Recepcionista" },
    { name: "Kevin Kovayashi", role: "Totó" },
    { name: "Gilda Bello", role: "Dra. Esperanza" }
  ],
  notes: "País: Cuba y Perú (coproducción del ICAIC y Sontrac, con apoyo de Ibermedia). Guion: Eduardo Eimil, sobre la novela homónima de Eliseo Alberto Diego. Música: José María Vitier. Fotografía: Rafael Solís. Edición: Miriam Talavera. Reparto y personajes según los créditos finales de la copia, contrastados con EcuRed, ENDAC y Wikipedia; los créditos acreditan como Francisco García a Pancho García. Año: 2013 según los créditos (MMXIII), Cubacine y Wikipedia; EcuRed y ENDAC dan 2012. Duración: las fuentes discrepan (84 min según Cubacine y ENDAC; 95 min según Wikipedia y Casa de América) y la copia de archive.org dura 82 min."
},
{
  id: "la-pelicula-de-ana",
  addedAt: "2026-01-10",
  title: "La película de Ana",
  director: "Daniel Díaz Torres",
  year: 2013,
  genre: ["Comedia", "Sátira"],
  duration: "100 min",
  synopsis: "Una actriz sin suerte decide fingir ser una prostituta para protagonizar un documental realizado por extranjeros y así ganar dinero y fama. Una crítica mordaz al turismo sexual y a los estereotipos sobre Cuba.",
  poster: posterLaPeliculaDeAna,
  awards: [{ name: "Festival de La Habana", year: 2013, category: "Mejor Guion" }],
  videoUrl: "https://archive.org/download/fatima-cubana-2014/LA%20PELICULA%20DE%20ANA.mp4",
  cast: [
    { name: "Laura de la Uz", role: "Ana" },
    { name: "Yuliet Cruz", role: "Amiga" },
    { name: "Tomás Cao", role: "" }
  ]
},
{
  id: "boccaccerias-habaneras",
  addedAt: "2026-01-10",
  title: "Boccaccerías Habaneras",
  director: "Arturo Sotto",
  year: 2014,
  genre: ["Comedia"],
  duration: "100 min",
  synopsis: "Tres historias independientes enlazadas por un hilo conductor: un escritor en crisis que paga por escuchar cuentos. Una adaptación libre y tropical del Decamerón de Boccaccio, llena de picardía, ingenio y sensualidad cubana.",
  poster: posterBoccacherias,
  videoUrl: "https://archive.org/download/boccaccerias-habaneras-2014/Boccaccerias%20Habaneras%20(2014).mp4",
  cast: [
    { name: "Daniel Amat", role: "Escritor" },
    { name: "Jorge Perugorría", role: "" }
  ]
},
{
  id: "contigo-pan-y-cebolla",
  addedAt: "2026-01-10",
  title: "Contigo pan y cebolla",
  director: "Juan Carlos Cremata",
  year: 2014,
  genre: ["Comedia", "Drama"],
  duration: "100 min",
  synopsis: "Adaptación del clásico teatral de Héctor Quintero. Lala Fundora es una matriarca cubana de los años 50 obsesionada con comprar un refrigerador para aparentar estatus social, arrastrando a su familia a situaciones hilarantes y conmovedoras.",
  poster: posterContigoPanyCebolla,
  videoUrl: "https://archive.org/download/boccaccerias-habaneras-2014/Contigo%20Pan%20y%20Cebolla%20%5B2014%5D.mp4",
  cast: [
    { name: "Alina Rodríguez", role: "Lala Fundora" },
    { name: "Enrique Molina", role: "Anselmo" }
  ]
},
{
  id: "fatima",
  addedAt: "2026-01-10",
  title: "Fátima o el Parque de la Fraternidad",
  director: "Jorge Perugorría",
  year: 2014,
  genre: ["Drama", "LGBT"],
  duration: "90 min",
  synopsis: "Basada en el cuento de Miguel Barnet. Fátima (antes Manolito) es un travesti de inquebrantable autoestima que se prostituye en La Habana. La película narra su vida, sus amores conflictivos y su devoción religiosa a la Virgen de Fátima.",
  poster: posterFatima,
  videoUrl: "https://archive.org/download/fatima-cubana-2014/Fatima%20%5BCubana%5D%20%5B2014%5D.mp4",
  cast: [
    { name: "Carlos Enrique Almirante", role: "Fátima" },
    { name: "Tomás Cao", role: "Vaselina" },
    { name: "Jazz Vilá", role: "" }
  ]
},
{
  id: "la-pared-de-las-palabras",
  addedAt: "2026-01-10",
  title: "La pared de las palabras",
  director: "Fernando Pérez",
  year: 2014,
  genre: ["Drama"],
  duration: "98 min",
  synopsis: "Luis padece una distonía que le impide comunicarse corporalmente, aunque su mente está lúcida. Su madre es su único puente con el mundo. Un drama profundo sobre el dolor, la incomunicación y los límites del sacrificio familiar en una institución psiquiátrica.",
  poster: posterLaParedDeLasPalabras,
  videoUrl: "https://archive.org/download/fatima-cubana-2014/LA%20PARED%20DE%20LAS%20PALABRAS.mp4",
  cast: [
    { name: "Jorge Perugorría", role: "Luis" },
    { name: "Isabel Santos", role: "Madre" },
    { name: "Laura de la Uz", role: "" },
    { name: "Carlos Enrique Almirante", role: "" }
  ]
},
{
  id: "omega-3",
  addedAt: "2026-01-10",
  title: "Omega 3",
  director: "Eduardo del Llano",
  year: 2014,
  genre: ["Ciencia ficción", "Sátira"],
  duration: "74 min",
  synopsis: "En un futuro distópico, una guerra mundial se ha desatado entre los Vegs (vegetarianos), los Macs (carnívoros) y los Ovos (ovo-lácteo-vegetarianos). Un oficial Veg es interrogado para descubrir una supuesta conspiración. Una rareza de ciencia ficción en el cine cubano.",
  poster: posterOmega3,
  videoUrl: "https://archive.org/download/fatima-cubana-2014/Omega%203%20(Eduardo%20del%20Llano%2C%202014).mp4",
  cast: [
    { name: "Carlos Gonzalvo", role: "" },
    { name: "Dailenys Fuentes", role: "" },
    { name: "Héctor Noas", role: "" },
    { name: "Omar Franco", role: "" },
    { name: "Edith Massola", role: "" },
    { name: "Carlos Massola", role: "" }
  ]
},
{
  id: "vestido-de-novia",
  addedAt: "2026-10-23",
  title: "Vestido de novia",
  year: 2014,
  director: "Marilyn Solaya",
  poster: posterVestidoDeNovia,
  duration: "103 min",
  genre: ["Drama", "LGBT"],
  synopsis: "La Habana, 1994. Rosa Elena, auxiliar de enfermería, y Ernesto, jefe de obra en una construcción vinculada al turismo, se enamoran y se casan. Pero un secreto del pasado de ella irrumpe en la pareja y los expone a la violencia, los prejuicios y los estereotipos de una sociedad patriarcal. Inspirada en hechos reales y en la experiencia de las mujeres trans en Cuba, la ópera prima de Marilyn Solaya aborda la intolerancia y el machismo.",
  awards: [
    { name: "Festival de La Habana", year: 2014, category: "Premio del Público (Coral)" }
  ],
  videoUrl: "https://archive.org/download/vestido-de-novia-2014/Vestido%20de%20novia%20%5B2014%5D.mp4",
  trailerUrl: "",
  cast: [
    { name: "Laura de la Uz", role: "" },
    { name: "Luis Alberto García (hijo)", role: "" },
    { name: "Alina Rodríguez", role: "" },
    { name: "Jorge Perugorría", role: "" },
    { name: "Mario Guerra", role: "" },
    { name: "Isabel Santos", role: "" },
    { name: "Pancho García", role: "" }
  ],
  notes: "Primer largometraje de ficción de Marilyn Solaya, directora del documental En el cuerpo equivocado. Inspirada en hechos reales. El título procede de un poema de Norge Espinosa."
},
{
  id: "si-vas-a-comer-espera-por-virgilio",
  addedAt: "2026-01-10",
  title: "Si vas a comer espera por Virgilio",
  director: "Tomás Piard",
  year: 2013,
  genre: ["Drama", "Fantasía"],
  duration: "85 min",
  synopsis: "Basada en la obra de José Milián. Una recreación de la mítica obra teatral donde el propio dramaturgo Virgilio Piñera regresa del más allá para sentarse a comer en una cafetería de La Habana, reflexionando sobre la cultura, la censura y el destino del artista.",
  poster: posterVirgilio,
  videoUrl: "https://archive.org/download/boccaccerias-habaneras-2014/Si%20vas%20a%20comer%20espera%20por%20Virgilio%20%5BCubana%5D%5B2014%5D.mp4",
  cast: [
    { name: "Iván García", role: "Virgilio" },
    { name: "Javier Castro", role: "Pepe" }
  ]
},
  {
    id: "marti-2011",
    addedAt: "2026-01-10",
    title: "José Martí: El Ojo del Canario",
    year: 2010,
    director: "Fernando Pérez",
    poster: posterMarti,
    duration: "120 min",
    genre: ["Biopic", "Histórico", "Drama"],
    synopsis: "Una mirada íntima a la infancia y juventud de José Martí, el héroe nacional de Cuba.",
    trailerUrl: "https://www.youtube.com/embed/1f7KHlOuzCA",
    videoUrl: "https://archive.org/download/el-ojo-del-canario-marti/El%20ojo%20del%20canario%20(Mart%C3%AD).mp4",
    awards: [
      { name: "Festival de La Habana", year: 2010, category: "Gran Premio Coral" },
      { name: "Premios Ariel", year: 2011, category: "Mejor Película Iberoamericana" }
    ],
    cast: [
      { name: "Damián Rodríguez", role: "Pepe Martí (niño)" },
      { name: "Daniel Romero", role: "José Martí (adolescente)" },
      { name: "Pancho García", role: "" }
    ],
    notes: "Retrato humanista del héroe nacional cubano en su juventud."
  },
  {
    id: "memoria-2010",
    addedAt: "2025-12-28",
    title: "Memorias del Desarrollo",
    year: 2010,
    director: "Miguel Coyula",
    poster: posterMemoria,
    duration: "112 min",
    genre: ["Drama", "Experimental"],
    synopsis: "Un intelectual cubano en el exilio vive desconectado de la sociedad. Un collage visual sobre la alienación.",
    awards: [
      { name: "Festival de Tribeca", year: 2010, category: "Mejor Película (New York)" }
    ],
    cast: [{ name: "Ron Blair", role: "Sergio" }],
  },
  {
    id: "conducta-2014",
    addedAt: "2025-12-28",
    title: "Conducta",
    year: 2014,
    director: "Ernesto Daranas",
    poster: posterChala,
    duration: "108 min",
    genre: ["Drama"],
    synopsis: "Chala es un niño de once años que vive en un barrio marginal. Carmela, su maestra, lucha contra el sistema educativo para salvarlo.",
    trailerUrl: "https://www.youtube.com/embed/uBPfo4exDZM",
    videoUrl: "https://archive.org/download/conducta_202601/CONDUCTA.mp4",
    awards: [
      { name: "Premio Goya", year: 2015, category: "Mejor Película Iberoamericana" },
      { name: "Festival de La Habana", year: 2014, category: "Gran Premio Coral" }
    ],
    cast: [
      { name: "Armando Valdés Freire", role: "Chala" },
      { name: "Alina Rodríguez", role: "Carmela" },
      { name: "Armando Miguel Gómez", role: "El marginal" },
      { name: "Héctor Noas", role: "" },
      { name: "Miriel Cejas", role: "" },
      { name: "Silvia Águila", role: "" },
      { name: "Tomás Cao", role: "" },
      { name: "Yuliet Cruz", role: "" }
    ],
    notes: "La película cubana más taquillera de la historia en su país."
  },
  {
    id: "juan-de-los-muertos",
    addedAt: "2025-12-28",
    title: "Juan de los Muertos",
    year: 2011,
    director: "Alejandro Brugués",
    poster: posterJuanDeLosMuertos,
    duration: "96 min",
    genre: ["Comedia", "Terror"],
    synopsis: "Zombis invaden La Habana. Juan decide hacer negocio matando a los seres queridos de la gente.",
    videoUrl: "https://archive.org/download/juan-de-los-muertos-comedia-de-terror-cubana/Juan%20De%20Los%20Muertos%20%E2%A7%B8Comedia%20de%20terror%20Cubana.mp4",
    trailerUrl: "https://www.youtube.com/embed/mhcIBEqczpg",
    awards: [
      { name: "Premios Goya", year: 2013, category: "Mejor Película Iberoamericana" },
      { name: "Festival de La Habana", year: 2011, category: "Premio de la Popularidad" }
    ],
    cast: [{ name: "Alexis Díaz de Villegas", role: "Juan" }, { name: "Jorge Molina", role: "Lázaro" }, { name: "Jazz Vilá", role: "" }],
    backdrop: heroJuan,
  },
  {
    id: "habanastation",
    addedAt: "2025-12-28",
    title: "Habanastation",
    year: 2011,
    director: "Ian Padrón",
    poster: posterHabanastation,
    duration: "95 min",
    genre: ["Drama", "Aventuras"],
    synopsis: "Dos niños de entornos sociales opuestos se pierden en La Habana y forjan una amistad inesperada.",
    videoUrl: "https://archive.org/download/juan-de-los-muertos/HABANASTATION.mp4",
    trailerUrl: "https://www.youtube.com/embed/3t3fa6WIQ0U",
    awards: [
      { name: "Festival de Traverse City", year: 2011, category: "Premio Fundadores" },
      { name: "Festival de La Habana", year: 2011, category: "Premio de la UNICEF" }
    ],
    cast: [
      { name: "Andy Fornaris", role: "Mayito" }, 
      { name: "Ernesto Escalona", role: "Carlos" },
      { name: "Miriam Socarrás", role: "" }
    ]
  },
  {
    id: "sergio-y-serguei",
    addedAt: "2025-12-28",
    title: "Sergio y Serguéi",
    year: 2017,
    director: "Ernesto Daranas",
    poster: posterSergioSerguei,
    duration: "93 min",
    genre: ["Drama", "Comedia"],
    synopsis: "En 1991, un radioaficionado cubano contacta con el último cosmonauta soviético olvidado en el espacio.",
    videoUrl: "https://archive.org/download/juan-de-los-muertos/%5BSergio%20Y%20Serguei%20(Pelicula%20Cubana%5D%5BAAA%5D%5B2018%5D.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de Málaga", year: 2018, category: "Premio SIGNIS" },
      { name: "Festival de La Habana", year: 2017, category: "Premio del Público" }
    ],
    cast: [
      { name: "Tomás Cao", role: "Sergio" }, 
      { name: "Héctor Noas", role: "Serguéi" },
      { name: "Mario Guerra", role: "" },
      { name: "Yuliet Cruz", role: "" },
    ]
  },
  {
    id: "inocencia",
    addedAt: "2025-12-28",
    title: "Inocencia",
    year: 2018,
    director: "Alejandro Gil",
    poster: posterInocencia,
    duration: "122 min",
    genre: ["Drama", "Histórico"],
    synopsis: "Ocho estudiantes de medicina son injustamente condenados a muerte en 1871. Años después se busca demostrar su inocencia.",
    videoUrl: "https://archive.org/download/inocencia-2018-alejandro-gil-alvarez-pelicula-cubana-completa/Inocencia%20(2018)%20%EF%BD%9C%20Alejandro%20Gil%20%C3%81lvarez%20%EF%BD%9C%20Pel%C3%ADcula%20cubana%20completa.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de La Habana", year: 2018, category: "Premio Especial del Jurado" },
      { name: "Festival de La Habana", year: 2018, category: "Premio del Público" }
    ],
    cast: [
      { name: "Yasmany Guerrero", role: "Fermín Valdés Domínguez" },
      { name: "Luis Manuel Álvarez", role: "Estudiante" }
    ]
  },
  {
    id: "regreso-a-itaca",
    addedAt: "2026-06-02",
    title: "Regreso a Ítaca",
    year: 2014,
    director: "Laurent Cantet",
    poster: posterRegresoAItaca,
    duration: "95 min",
    genre: ["Drama"],
    synopsis: "Una terraza sobre La Habana. La puesta de sol. Cinco amigos se reúnen para celebrar el regreso de Amadeo después de dieciséis años de exilio en Madrid. Desde el crepúsculo hasta el amanecer recuerdan su juventud, la pandilla que formaban, su fe en el futuro y la decepción del presente. Basada en la novela La novela de mi vida de Leonardo Padura, la película es un retrato íntimo y agridulce de una generación marcada por la Revolución cubana.",
    videoUrl: "https://archive.org/download/boccaccerias-habaneras-2014/REGRESO%20A%20ITACA%20(Cuba%2C%20Isabel%20Santos%2C%20Jorge%20Perugor%C3%ADa).DVDR.LAT.mp4",
    awards: [
      { name: "Premio Venice Days", category: "Festival Internacional de Cine de Venecia", year: 2014 }
    ],
    cast: [
      { name: "Néstor Jiménez", role: "Amadeo" },
      { name: "Jorge Perugorría", role: "Eddy" },
      { name: "Isabel Santos", role: "Tania" },
      { name: "Fernando Hechavarría", role: "Rafa" },
      { name: "Pedro Julio Díaz Ferrán", role: "Aldo" }
    ]
  },
  {
    id: "el-acompanante",
    addedAt: "2026-06-02",
    title: "El acompañante",
    year: 2015,
    director: "Pavel Giroud",
    poster: posterElAcompanante,
    duration: "104 min",
    genre: ["Drama", "Deportivo"],
    synopsis: "Cuba, 1988. Horacio Romero, el más grande boxeador cubano del momento, acaba de dar positivo en un control antidoping. Su castigo está en Los Cocos, un sanatorio bajo régimen militar donde ingresan los enfermos de VIH de manera obligatoria y del que solo pueden salir una vez por semana vigilados por los acompañantes. Horacio será uno de ellos, y de él dependerán las pequeñas libertades de Daniel, el paciente más conflictivo. Sus intereses chocan: Daniel quiere vivir sus últimos días en libertad y está dispuesto a todo. Horacio quiere volver al ring y para ello debe pactar.",
    videoUrl: "https://archive.org/download/boccaccerias-habaneras-2014/El%20acompa%C3%B1ante%20(2016).mp4",
    awards: [
      { name: "Selección Cuba para los Premios Oscar y Goya", category: "Mejor Película Extranjera", year: 2016 },
      { name: "Premio del Público", category: "Festival de Cine Latinoamericano de Toulouse", year: 2016 },
      { name: "Premio del Público", category: "Festival de Cine de Miami", year: 2016 },
      { name: "Mejor Guion", category: "Havana Film Festival Nueva York", year: 2016 },
      { name: "Premio TDN Changemaker", category: "Transdiaspora Network Nueva York", year: 2016 }
    ],
    cast: [
      { name: "Armando Miguel Gómez", role: "Horacio Romero" },
      { name: "Yotuel Romero", role: "Daniel" },
      { name: "Camila Arteche", role: "" },
      { name: "Yailene Sierra", role: "" },
      { name: "Jazz Vilá", role: "" },
      { name: "Jorge Molina", role: "" }
    ]
  },
  {
    id: "viva-2015",
    addedAt: "2026-06-02",
    title: "Viva",
    year: 2015,
    director: "Paddy Breathnach",
    poster: posterViva,
    duration: "100 min",
    genre: ["Drama", "LGBT"],
    synopsis: "Jesús, un joven cubano de 18 años, sobrevive peinando señoras del barrio y arreglando pelucas en un cabaret de drag queens en La Habana. Su vida cambia por completo cuando su padre, un exitoso boxeador al que daba por muerto, sale de la cárcel tras quince años. Los dos hombres, con mundos completamente opuestos, chocarán y lucharán por entenderse y reconstruir los lazos rotos.",
    videoUrl: "https://archive.org/download/boccaccerias-habaneras-2014/Viva%20%5B2015%5D.mp4",
    awards: [
      { name: "Candidatura irlandesa Premios Oscar", category: "Mejor Película Extranjera", year: 2016 },
      { name: "Premio ADL Stand Up", category: "Festival de Santa Bárbara", year: 2016 }
    ],
    cast: [
      { name: "Héctor Medina", role: "Jesús" },
      { name: "Jorge Perugorría", role: "Ángel" },
      { name: "Luis Alberto García (hijo)", role: "" },
      { name: "Renata Maikel Machín Blanco", role: "" },
      { name: "Laura Alemán", role: "" }
    ]
  },
  {
    id: "cuba-libre-2015",
    addedAt: "2026-08-06",
    title: "Cuba Libre",
    year: 2015,
    director: "Jorge Luis Sánchez",
    poster: posterCubaLibre,
    duration: "125 min",
    genre: ["Drama", "Histórico"],
    synopsis: "Cuba, 1898. Samuel y Simón son dos niños que, tras la derrota y salida de España al final de la Guerra de Independencia, viven intensamente el momento en que los norteamericanos se comportan como un ejército de ocupación. La historia se cuenta desde la inocencia de ambos personajes infantiles — Samuel, descendiente de jamaicanos, y Simón, hijo de un coronel mambí — en un pueblo ficticio reconstruido para la película, mostrando la convergencia de tres ejércitos (español, mambí y estadounidense) en un momento bisagra de la historia cubana.",
    videoUrl: "https://archive.org/download/cuba-libre/Cuba%20Libre.mp4",
    awards: [
      { name: "Premio Coral de Cartel", category: "Festival Internacional del Nuevo Cine Latinoamericano de La Habana", year: 2015 },
      { name: "Premio del Círculo de Cultura de la UPEC", year: 2015 },
      { name: "Premio Caracol de Edición", year: 2016 }
    ],
    cast: [
      { name: "Christian Sánchez", role: "Samuel" },
      { name: "Alejandro Guerrero", role: "Simón" },
      { name: "Jo Adrian Haavind", role: "Coronel americano" },
      { name: "Isabel Santos", role: "Doña Alfonsa" },
      { name: "Manuel Porto", role: "Padre Gabriel" },
      { name: "Adael Rosales", role: "José María" },
      { name: "Georgina Almanza", role: "Ma'Julia" },
      { name: "Serafín García", role: "General español" },
      { name: "Wilfredo Candebat", role: "Carburo (el jamaicano)" },
      { name: "Otto Bucholz", role: "Lucilo" },
      { name: "Malú Tarrau", role: "Fela" }
    ]
  },
  {
    id: "ultimos-dias-en-la-habana-2016",
    addedAt: "2026-11-19",
    title: "Últimos días en La Habana",
    year: 2016,
    director: "Fernando Pérez",
    poster: posterUltimosDias,
    duration: "93 min",
    genre: ["Drama"],
    synopsis: "Diego y Miguel, dos hombres de unos cuarenta y cinco años, comparten un piso ruinoso en el centro de La Habana. Miguel trabaja lavando platos en un restaurante privado y cuida de Diego, que está enfermo en cama. Solo ellos saben que Miguel espera un visado para emigrar a Estados Unidos. Cuando Diego ingresa en el hospital y su sobrina Yusi ocupa su cuarto, llega el visado y ambos deben tomar decisiones inesperadas. Una declaración de amor a La Habana y a sus habitantes.",
    videoUrl: "https://archive.org/download/ultimos-dias-en-al-habana/ULTIMOS%20DIAS%20EN%20AL%20HABANA.mp4",
    trailerUrl: "",
    awards: [
      { name: "Premio Havana Star a la mejor película de ficción", category: "Havana Film Festival Nueva York", year: 2017 }
    ],
    cast: [
      { name: "Jorge Martínez", role: "Diego" },
      { name: "Patricio Wood", role: "Miguel" },
      { name: "Gabriela Ramos", role: "Yusi" },
      { name: "Coralia Veloz", role: "Clara" },
      { name: "Carmen Solar", role: "Fefa" },
      { name: "Yailene Sierra", role: "Miriam" }
    ],
    notes: "País: Cuba y España (coproducción ICAIC–Wanda Vision). Guion: Fernando Pérez y Abel Rodríguez. 93 min, color, en español. Presentada en la Berlinale Special 2017. Siete nominaciones a los Premios Platino 2018."
  },
  {
    id: "insumisas-2018",
    addedAt: "2026-11-23",
    title: "Insumisas",
    year: 2018,
    director: ["Laura Cazador", "Fernando Pérez"],
    poster: posterInsumisas,
    duration: "92 min",
    genre: ["Drama", "Histórico", "Biopic"],
    synopsis: "En 1819, el cirujano suizo Enrique Faber llega a Cuba para encontrar a su hijo, secuestrado por una tía. Se instala en Baracoa, donde su éxito como médico y su matrimonio con Juana de León despiertan envidias y rumores. Cuando se descubre que en realidad es una mujer, comienza un escandaloso juicio que forma parte de la historia colonial de Cuba. Basada en la vida de Enriqueta Faber, considerada la primera mujer que ejerció la medicina en la isla.",
    videoUrl: "https://archive.org/download/insumisas_202611/Insumisas.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Sylvie Testud", role: "Enrique / Enriqueta Faber" },
      { name: "Yeni Soria", role: "" },
      { name: "Antonio Buíl", role: "" },
      { name: "Giselle González Alpízar", role: "" },
      { name: "Héctor Noas", role: "" },
      { name: "Mario Guerra", role: "" },
      { name: "Corina Mestre", role: "" }
    ],
    notes: "Título internacional: Defiant Souls (en francés, Insoumises). País: Suiza y Cuba (coproducción de Bohemian Films e ICAIC). Dirección y guion de Laura Cazador y Fernando Pérez; debut como directora de Laura Cazador. Basada en la vida de Enriqueta Faber. Duración: 92 min según el archivo de archive.org; 94 min según Cinemanía y Cinefile. Año: 2018 según Cinefile, Cinemanía y EcuRed; presentada en la Sección Oficial a concurso del Festival de Málaga en marzo de 2019."
  },
  {
    id: "ya-no-es-antes-2016",
    addedAt: "2026-11-23",
    title: "Ya no es antes",
    year: 2016,
    director: "Lester Hamlet",
    poster: posterYaNoEsAntes,
    duration: "93 min",
    genre: ["Drama", "Romance"],
    synopsis: "Mayra y Esteban, una antigua pareja separada por la emigración, se reencuentran en Cuba cuarenta años después. Entre los dos repasan su historia, los sueños que no cumplieron y lo que dejaron atrás, en una película sostenida casi por completo en la interpretación de sus dos protagonistas.",
    videoUrl: "https://archive.org/download/ya-no-es-antes-2017/Ya_no_es_antes_2017.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de La Habana", year: 2016, category: "Premio Coral del Público" },
      { name: "Festival de La Habana", year: 2016, category: "Premio Coral a la mejor actuación masculina (Luis Alberto García)" },
      { name: "Havana Film Festival Nueva York", year: 2017, category: "Premio Havana Star a la mejor actriz (Isabel Santos)" }
    ],
    cast: [
      { name: "Isabel Santos", role: "Mayra" },
      { name: "Luis Alberto García (hijo)", role: "Esteban" }
    ],
    notes: "País: Cuba. Guion de Lester Hamlet y Mijaíl Rodríguez, adaptación de la obra de teatro Weekend en Bahía, de Alberto Pedro. Banda sonora original de Harold López Nussa. Duración: 93 min según el archivo de archive.org; 92 min según Cuba50 y OnCuba. Año: 2016 según EcuRed (estreno en el Festival de La Habana, diciembre de 2016); el item de archive.org y el estreno comercial en Cuba (febrero-marzo de 2017) apuntan a 2017."
  },
  {
    id: "yuli-2018",
    addedAt: "2026-11-24",
    title: "Yuli",
    year: 2018,
    director: "Icíar Bollaín",
    poster: posterYuli,
    duration: "111 min",
    genre: ["Biopic", "Drama", "Musical"],
    synopsis: "La película sigue la vida del bailarín Carlos Acosta, «Yuli», desde su infancia en La Habana, donde su padre lo obliga a entrar en la escuela de ballet, hasta su carrera internacional. Alterna esa historia con el presente, en el que Acosta prepara un espectáculo en Cuba y revive su pasado, y con la mirada del propio bailarín.",
    videoUrl: "https://archive.org/download/yuli-2018-iciar-bollain-hd/Yuli%20(2018)%20%EF%BD%9C%20Ic%C3%ADar%20Bolla%C3%ADn%20(HD).mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de San Sebastián", year: 2018, category: "Premio al mejor guion, ex aequo (Paul Laverty)" },
      { name: "Premios Platino", year: 2019, category: "Mejor música original (Alberto Iglesias)" }
    ],
    cast: [
      { name: "Carlos Acosta", role: "" },
      { name: "Santiago Alfonso", role: "Pedro" },
      { name: "Keyvin Martínez", role: "" },
      { name: "Edilson Manuel Olbera Núñez", role: "" },
      { name: "Laura de la Uz", role: "Maestra Chery" },
      { name: "Andrea Doimeadiós", role: "Berta" },
      { name: "Yailene Sierra", role: "Profesora 1" },
      { name: "Héctor Noas", role: "Guía" },
      { name: "Carlos Enrique Almirante", role: "Enrique" }
    ],
    notes: "Título internacional: Yuli: The Carlos Acosta Story. Coproducción internacional con dirección española, rodada en Cuba y con reparto cubano. País: España, Cuba, Reino Unido y Alemania según Wikipedia; eCartelera indica España y Reino Unido y MUBI España y Cuba. Entre las productoras figuran Morena Films y Potboiler Productions; ninguna fuente consultada menciona al ICAIC. Guion de Paul Laverty, basado en la autobiografía de Carlos Acosta No Way Home (Wikipedia y eCartelera añaden a Acosta como coguionista). Música de Alberto Iglesias; fotografía de Alex Catalán. Estreno mundial en la Sección Oficial a concurso del Festival de San Sebastián (septiembre de 2018) y estreno en cines de España el 14 de diciembre de 2018. Duración: 111 min según el archivo de archive.org; 115 min según Wikipedia, 110 según los Premios Goya, 109 según eCartelera y 107 según MUBI. Nominada en 2019 a cinco Premios Goya (actor revelación, guion adaptado, música original, fotografía y sonido), sin ganar ninguno."
  },
  {
    id: "el-regreso-2018",
    addedAt: "2026-11-26",
    title: "El regreso",
    year: 2018,
    director: ["Blanca Rosa Blanco", "Alberto Luberta Martínez"],
    poster: posterElRegreso,
    duration: "105 min",
    genre: ["Drama", "Crimen", "Thriller"],
    synopsis: "Patricia, una detective, vuelve a su ciudad natal, Matanzas, para saldar una deuda del pasado. Allí se reencuentra con su gente y se cruza con víctimas y victimarios en una historia policíaca de ficción. Es la ópera prima como directora de la actriz Blanca Rosa Blanco, que además la protagoniza.",
    videoUrl: "https://archive.org/download/pelicula-cubana-el-regreso_202611/Pelicula%20cubana%20EL%20REGRESO.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Blanca Rosa Blanco", role: "Patricia" },
      { name: "Yadier Fernández", role: "" },
      { name: "Verónica Lynn", role: "" },
      { name: "Felito Lahera", role: "" },
      { name: "Yasmín Gómez", role: "" },
      { name: "Carlos Enrique Almirante", role: "" }
    ],
    notes: "País: Cuba. Producción de RTV Comercial, el ICAIC y el Ministerio de Cultura, con participación del Instituto Cubano de la Música (OnCuba y créditos de la copia); producción de Carlos de la Huerta. Guion y dirección de Blanca Rosa Blanco y Alberto Luberta (Albertico Luberta en OnCuba). Fotografía de Alexander González; banda sonora de David Blanco. Rodada en Matanzas y La Habana (los créditos de la copia añaden Artemisa y Mayabeque). Ópera prima de Blanca Rosa Blanco como directora. Año: 2018 según Periódico Cubano, OnCuba (2023) y EcuRed, que la sitúan en el 40.º Festival del Nuevo Cine Latinoamericano de La Habana (diciembre de 2018); OnCuba (2019) la llama «película de 2019» presentada en 2018 y HFFNY data en 2017 el inicio del proyecto; el rodaje comenzó en 2017. Duración: 105 min según el archivo de archive.org; ninguna fuente consultada da la duración. La copia de archive.org tiene una resolución de 320×240 (4:3, con la imagen panorámica y bandas negras) y empieza con un logo de Tropix. El reparto procede de OnCuba (2017), del cartel y de IMDb; el personaje de Patricia, de OnCuba. No se asocian al resto de actores a personajes."
  },
  {
    id: "el-techo-2016",
    addedAt: "2026-11-26",
    title: "El techo",
    year: 2016,
    director: "Patricia Ramos",
    poster: posterElTecho,
    duration: "75 min",
    genre: ["Drama", "Comedia"],
    synopsis: "Yasmani, Anita y Vito, tres jóvenes amigos, se reúnen a diario en la azotea de un edificio de Cayo Hueso, en Centro Habana, para hablar de sus sueños y de sus problemas. Decididos a salir adelante, montan allí una pequeña pizzería. Es la ópera prima de ficción de Patricia Ramos.",
    videoUrl: "https://archive.org/download/peli-cuba-el-techo.-mp-4/PeliCuba%20-%20El%20Techo.%20Mp4.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de La Habana", year: 2016, category: "Premio colateral de la Red de Mujeres Realizadoras Sara Gómez" },
      { name: "Festival de La Habana", year: 2016, category: "Premio colateral del Círculo de Cultura de la Unión de Periodistas de Cuba" }
    ],
    cast: [
      { name: "Enmanuel Galbán", role: "Yasmani" },
      { name: "Andrea Doimeadiós", role: "Anita" },
      { name: "Jonathan Navarro", role: "Vito" },
      { name: "Noslén Sánchez", role: "" }
    ],
    notes: "País: Cuba y Nicaragua (coproducción según EcuRed y Cine Las Américas; otras fuentes solo citan Cuba). Cine independiente: producción de Mar y Cielo, S.A., de Humberto Jiménez Penha, con el apoyo del ICAIC, el Fondo Noruego para el Cine Cubano (embajada de Noruega en Cuba), Bread for the World (Servicio Protestante de Desarrollo, Alemania) y JenovaPRO, según los créditos de la copia y OnCuba. Guion de Patricia Ramos; fotografía de Alan González; montaje de Kenia Velázquez (Velásquez en Cuba50); diseño de sonido de Angie Hernández; música de Juan Antonio Leyva (José Antonio en Cuba50) y Magda Rosa Galbán. Rodada en una azotea de Cayo Hueso en 18 días según OnCuba (17 según Cuba50). Es el primer largometraje de ficción de Patricia Ramos. Selección oficial en competencia en la sección de Óperas Primas del 38.º Festival de La Habana (2016). Año: 2016 según EcuRed, Cine Las Américas y OnCuba, por su estreno en el 38.º Festival de La Habana (diciembre de 2016); se estrenó en cines de Cuba en el verano de 2017, y SensaCine la fecha en 2017. Proyectada en 2017 en los festivales de Miami y San Diego. Premios de Cine Las Américas: EcuRed dice mejor película de ficción (jurado) en 2017; SensaCine habla de dos premios; el festival no lo confirma, por lo que no se incluyen. Duración: 75 min según el archivo de archive.org, Cine Las Américas y Cuba50. La copia de archive.org tiene una resolución de 626×360 (16:9)."
  },
  {
    id: "por-que-lloran-mis-amigas-2018",
    addedAt: "2026-11-27",
    title: "¿Por qué lloran mis amigas?",
    year: 2018,
    director: "Magda González Grau",
    poster: posterPorQueLloranMisAmigas,
    duration: "83 min",
    genre: ["Drama"],
    synopsis: "Cuatro mujeres que fueron amigas en sus años de estudiantes se reencuentran veinte años después. Entre recuerdos y confidencias, hacen balance de sus frustraciones, sus alegrías y lo que les queda por vivir. Es el primer largometraje de ficción de Magda González Grau.",
    videoUrl: "https://archive.org/download/pelicula-cubana-por-que-lloran-mis-amigas/Pel%C3%ADcula%20cubana%20-%20Por%20qu%C3%A9%20lloran%20mis%20Amigas.mp4",
    trailerUrl: "",
    awards: [
      { name: "39.º Festival Internacional del Nuevo Cine Latinoamericano de La Habana", year: 2017, category: "Mención especial del Premio Vitral de la Asociación Cubana del Audiovisual (premio colateral)" }
    ],
    cast: [
      { name: "Luisa María Jiménez", role: "Gloria" },
      { name: "Yasmín Gómez", role: "Yara" },
      { name: "Edith Massola", role: "Carmen" },
      { name: "Amarilys Núñez", role: "Irene" },
      { name: "Patricio Wood", role: "" },
      { name: "Paula Alí", role: "" },
      { name: "Ariadna Álvarez", role: "" },
      { name: "Néstor Jiménez Jr.", role: "" },
      { name: "Roque Moreno", role: "" }
    ],
    notes: "País: Cuba. Producción de RTV Comercial y el ICAIC, con la colaboración de Televisión Cubana (EcuRed, Cuba50 y créditos de la copia). Guion y producción de Hannah Imbert; dirección de arte de Tomás Piard (créditos de la copia); fotografía de Roberto Otero; montaje de Celia Suárez; música original de Juan Antonio Leyva y Magda Rosa Galbán (créditos de la copia). Se inspira en el libro «Tratado de culinaria para mujeres tristes», de Héctor Abad, y en el cuadro «Amigas», de Sandra Dooley, que aparece en la película (OnCuba, 2014; los créditos de la copia citan la obra plástica de Dooley). Se presentó en 2017 en la sección no competitiva «A sala llena» del Festival de La Habana y se estrenó en cines el 28 de febrero de 2018 (EcuRed, Cuba50 y Granma); EcuRed y FilmAffinity la datan en 2017 y Cervantes Dublín en 2018. Duración: 83 min según el archivo de archive.org (82 min 34 s); 80 min según EcuRed y el Instituto Cervantes de Dublín, y 82 min según Cuba50 y Granma. La copia de archive.org tiene una resolución de 640×360 (16:9) y empieza con los créditos de la película. Los personajes proceden de EcuRed, Cuba50 y Granma; el resto del reparto no se asocia a personajes."
  },
  {
    id: "esteban-2016",
    addedAt: "2026-12-04",
    title: "Esteban",
    year: 2016,
    director: "Jonal Cosculluela",
    poster: posterEsteban,
    duration: "88 min",
    genre: ["Drama"],
    synopsis: "Esteban, un niño de La Habana, ayuda a su madre a salir adelante vendiendo productos de aseo por la calle. Un día descubre por casualidad su talento musical y se enamora del piano, una pasión que le abre un camino distinto en medio de las dificultades del día a día.",
    videoUrl: "https://archive.org/download/esteban_202612/ESTEBAN.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de Cine Iberoamericano de Huelva", year: 2016, category: "Premio Especial del Jurado" },
      { name: "Festival de Cine Iberoamericano de Huelva", year: 2016, category: "Premio del Público al mejor largometraje" },
      { name: "Festival de Cine Latino de Chicago", year: 2017, category: "Premio del Público" }
    ],
    cast: [
      { name: "Reynaldo Guanche", role: "Esteban" },
      { name: "Yuliet Cruz", role: "" },
      { name: "Manuel Porto", role: "" },
      { name: "Raúl Pomares", role: "" },
      { name: "Corina Mestre", role: "" },
      { name: "Mónica Alonso", role: "" },
      { name: "Ismael Isaac", role: "" }
    ],
    notes: "País: Cuba y España (coproducción con Mediapro). Ópera prima de Jonal Cosculluela. Producción según los créditos finales de la copia: Mediapro y RTV Comercial; productores Maritza Ceballo y Jaume Roures. Guion: Amílcar Salatti. Música: Chucho Valdés (ecartelera y Madrid Film Office). Fotografía: Lianed Marcoleta. Montaje: Alián Hernández. Dirección de arte: Maykel Martínez. Vestuario: Celia Ledón. Año: 2016 (estreno). Rodada y posproducida en 2015 (OnCuba, Cubanet). Duración: 88 min en la copia de archive.org, con créditos finales completos; las fuentes dan 90 min. Resolución de la copia: 640×360 en 16:9. Premios colaterales en el Festival de Cine Iberoamericano de Huelva 2016: RTVE / Radio Exterior de España, IES Pablo Neruda y Orquesta Vita Música."
  },
  {
    id: "melaza-2012",
    addedAt: "2026-12-04",
    title: "Melaza",
    year: 2012,
    director: "Carlos Lechuga",
    poster: posterMelaza,
    duration: "82 min",
    genre: ["Drama"],
    synopsis: "En Melaza, un pueblo cubano cuyo central azucarero fue desmantelado, Mónica, la única trabajadora que queda del central, y Aldo, un maestro de natación con una piscina vacía, buscan la manera de salir adelante. Con humor y pocas palabras, la película retrata la vida cotidiana de un lugar que se quedó sin su razón de ser.",
    videoUrl: "https://archive.org/download/melaza-2012/Melaza%202012.mp4",
    trailerUrl: "",
    awards: [
      { name: "Festival de Málaga", year: 2013, category: "Biznaga de Plata" },
      { name: "Festival Latinoamericano de Cine de Vancouver", year: 2013, category: "Premio del Jurado (ópera prima)" }
    ],
    cast: [
      { name: "Yuliet Cruz", role: "Mónica" },
      { name: "Armando Miguel Gómez", role: "Aldo" },
      { name: "Ana Gloria Buduén", role: "Abuela" },
      { name: "Carolina Márquez", role: "Marla" },
      { name: "Yaité Ruiz", role: "Yamilé" },
      { name: "Lucho Gotti", role: "Márquez" },
      { name: "Félix Beatón", role: "Policía veterano" },
      { name: "Augusto Posso", role: "Policía novato" },
      { name: "Waldo Franco", role: "Juan" },
      { name: "Jorge Caballero", role: "Danilo" },
      { name: "Doris Gutiérrez", role: "Lita" },
      { name: "Enithzabel Castrellón", role: "Alina" }
    ],
    notes: "País: Cuba, Francia y Panamá. Ópera prima de Carlos Lechuga (dirección y guion). Producciones de la 5ta Avenida, en coproducción con 13 Production–Promenades Films y Jaguar Films, con Arte France Cinéma (que abre la copia con «presenta»; también aparece Ibermedia). Producción: Inti Herrera y Claudia Calviño; coproductores: Paul Saadoun, Cyrille Pérez, Gilles Pérez, Samuel Chauvin y Luis Pacheco (cartel y Habanero Film Sales; EcuRed y IFFR difieren en la lista de productores). Fotografía: Ernesto Calzado y Luis Franco. Montaje: Luis Ernesto Doñas. Música: Jesús Cruz. Diseño de sonido: Rubén Valdés. Dirección de arte: Alain Ortiz. Vestuario: Alicia Arteaga. Estreno mundial en el Festival de La Habana 2012 (competencia de ópera prima) y estreno internacional en el Festival de Róterdam 2013 (sección Bright Future). Duración: 82 min en la copia de archive.org, con créditos finales completos; las fuentes dan 80 min. Resolución de la copia: 846×480 (16:9). Apoyos a la producción: Fundación Hubert Bals (Róterdam), CINERGIA e Ibermedia (cartel y EcuRed); no son premios. Málaga 2013: Biznaga de Plata (Habanero Film Sales y Filmin); EcuRed lo da como «Mejor Película Latinoamericana», categoría que solo cita esa fuente. Otros premios que cita solo Habanero Film Sales: Trinidad & Tobago 2013 (mejor largometraje de ficción), NEFIAC 2013 (mejor película de un cineasta emergente), Mannheim-Heidelberg 2013, Belgrado 2014 (Premio de la Crítica) y Gasparilla 2014."
  },
  {
    id: "la-mirada-2010",
    addedAt: "2026-12-07",
    title: "La mirada",
    year: 2010,
    director: "Alfredo Ureta",
    poster: posterLaMirada,
    duration: "85 min",
    genre: ["Drama", "Road Movie"],
    synopsis: "Un cubano de unos cuarenta años vuelve a la isla después de quince años fuera para asistir a la boda de su hermana en Santa Clara. En el viaje por carretera va dando «botella» a desconocidos, y cada encuentro le devuelve una parte de la realidad del país que dejó atrás.",
    videoUrl: "https://archive.org/download/la-mirada-director-s-cut-pelicula-cubana-sobre-un-emigrante-cine-cubano/LA%20MIRADA%2C%20DIRECTOR'S%20CUT%2C%20PELICULA%20CUBANA%20SOBRE%20UN%20EMIGRANTE!%20CINE%20CUBANO!.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Néstor Jiménez", role: "Emigrante" },
      { name: "Galia González", role: "Muchacha" },
      { name: "Salvador Palomino", role: "Buscavida" },
      { name: "Rafael Martínez", role: "Policía" },
      { name: "Gustavo Miquet", role: "Santero" },
      { name: "Liset Meléndez", role: "Embarazada" },
      { name: "Andrés Serrano", role: "Esposo de la embarazada" },
      { name: "Adrián Melis", role: "Vendedor 1 de guayabas" },
      { name: "Francisco Estévez", role: "Vendedor 2 de guayabas" },
      { name: "Gabriela Guerra", role: "Curadora" },
      { name: "Omar Franco", role: "Voz del buscavidas" },
      { name: "Eman Xor Oña", role: "Voz del santero" },
      { name: "Maura Morales Agüero", role: "Locutora de radio" },
      { name: "Antonio Gómez Seijas", role: "Locutor de radio" }
    ],
    notes: "País: Cuba. Producción: Aurora Film Productions (créditos de la copia y ENDAC), el grupo de producción que Alfredo Ureta creó en 2000 según EcuRed.La copia abre con la tarjeta del ICAIC y lo cita entre los colaboradores, junto a la Oficina Nuevos Realizadores ICAIC, el Movimiento Nacional de Video, la Asociación Hermanos Saíz y Producciones La Isla de Cuba en Montreal; la Fundación del Nuevo Cine Latinoamericano la registra como «Cuba: ICAIC». La descripción del item de archive.org la presenta como coproducción cubano-española; ninguna otra fuente lo confirma. Guion y dirección: Alfredo Ureta (créditos de la copia, ENDAC, EcuRed y FNCL). Producción: Alfredo Ureta y Alexis Yero Pupo; producción ejecutiva: Susel Ochoa y Alfredo Ureta. Fotografía: Alejandro Pérez. Música original: Juan Antonio Leyva y Magda Rosa Galbán. Diseño de banda sonora: Osmani Olivare. Efectos visuales: Abel Milanés. Dedicada «a la memoria de Raúl García». Año: 2010 según ENDAC y la FNCL; IMDb da 2011 (estreno en Cuba el 12 de mayo de 2011) y la biografía del director en EcuRed también la fecha en 2011. Versión: la copia es el montaje del director («director's cut») subido por Enrique y dura 85 min, lo mismo que la FNCL; ninguna fuente consultada explica en qué se diferencia de la versión original. El final incluye imágenes de archivo de balseros y fotografías familiares. Copia en color a 1920×1080."
  },
  {
    id: "club-habana-2010",
    addedAt: "2026-12-07",
    title: "Club Habana",
    year: 2010,
    director: "Jorge Herrera",
    poster: posterClubHabana,
    duration: "80 min",
    genre: ["Drama"],
    synopsis: "Bárbara, una joven artista plástica, está a punto de viajar a España para presentar una exposición de sus cuadros. La noche antes, un huracán la obliga a refugiarse hasta el amanecer en un club nocturno de La Habana, donde coincide con personas de conflictos e intereses muy distintos. Esa noche la arrastra a un pequeño mundo que funciona como reflejo de la sociedad cubana actual.",
    videoUrl: "https://archive.org/download/club-habana-pelicula-cubana-2010/%EF%BC%82Club%20Habana%EF%BC%82%20Pel%C3%ADcula%20Cubana%202010.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Luis Alberto García (hijo)", role: "Barman" },
      { name: "Enrique Molina", role: "Manolo" }
    ],
    notes: "País: Cuba (producción independiente). Producción: Green Line Pictures y Fenix Pictures, en asociación con Producciones de la 5ta Avenida y con la colaboración especial de Teatro El Público. Rodada en La Habana. Filmaffinity la lista como coproducción Ecuador-Alemania-Cuba y Cinando como producción de EE. UU.; los títulos de la copia mencionan a Green Line Pictures, Medaril S.A. y Producciones de la 5ta Avenida. Agradece a la Oficina de Creación Artística del ICAIC y al Festival de Cine Pobre de Gibara."
  },
  {
    id: "vinci-2011",
    addedAt: "2026-12-08",
    title: "Vinci",
    year: 2011,
    director: "Eduardo del Llano",
    poster: posterVinci,
    duration: "61 min",
    genre: ["Drama", "Histórico"],
    synopsis: "A los 24 años, Leonardo da Vinci es acusado de un delito grave y encerrado en una celda de Florencia junto a delincuentes comunes. La película imagina ese episodio de su juventud como una experiencia que lo marca y reflexiona sobre el sentido y la función del arte como única arma de un joven para sobrevivir en un entorno hostil.",
    videoUrl: "https://archive.org/download/vinci-2011/%E3%80%8EVinci%E3%80%8F(2011).mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Héctor Medina", role: "Leonardo da Vinci" },
      { name: "Carlos Gonzalvo", role: "" },
      { name: "Fernando Hechavarría", role: "" }
    ],
    notes: "País: Cuba. Producción: ICAIC; productoras: Gricel González e Isabel Prendes. Guion: Eduardo del Llano, inspirado en parte en una secuencia de su guion «Leonardo». Fotografía: Raúl Pérez Ureta. Montaje: José Lemuel (Pepito). Música: Osvaldo Montes (Ars Longa). Dirección de arte: Carlos Urdanivia. Dibujos: Roberto Fabelo. Ópera prima de Eduardo del Llano. Algunas fuentes dan 2012 como año de estreno y 62 minutos de duración."
  },
  {
    id: "acorazado-2010",
    addedAt: "2026-12-08",
    title: "Acorazado",
    year: 2010,
    director: "Álvaro Curiel",
    poster: posterAcorazado,
    duration: "98 min",
    genre: ["Comedia"],
    synopsis: "Silverio, un sindicalista veracruzano al que nada le sale bien, transforma su viejo taxi en una balsa improvisada y se echa al mar rumbo a Florida. Su plan es hacerse pasar por un cubano que huye del comunismo para obtener asilo, pero el viento y su propia ignorancia le preparan otro destino. Una comedia absurda y mordaz sobre la emigración, la identidad y los discursos políticos de ambos lados del Golfo.",
    videoUrl: "https://archive.org/download/acorazado-pelicula/Acorazado%20Pelicula.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Silverio Palacios", role: "Silverio" },
      { name: "Laura de la Uz", role: "Lucía" },
      { name: "Salvador Sánchez", role: "Alacrán" },
      { name: "Camille Natta", role: "Camille" },
      { name: "Enrique Molina", role: "Alberto" },
      { name: "Luis Alberto García (hijo)", role: "" },
      { name: "Azalia Ortiz", role: "Conchita" },
      { name: "Juan Carlos Colombo", role: "" },
      { name: "Santiago Alfonso", role: "" },
      { name: "Marius Biegai", role: "Turista alemán" }
    ],
    notes: "País: México y Cuba (coproducción). Producción: Charivari Films, Jaibol Films y Lemon Films, con apoyo de FIDECINE. Guion: Álvaro Curiel, sobre una idea de Alejandro Lozano. Fotografía: Germán Lammers. Música: Ricardo Martín. Las fuentes dan duraciones de entre 90 y 102 minutos; la copia disponible dura 98 minutos."
  },
  {
    id: "vientos-de-la-habana-2016",
    addedAt: "2026-12-11",
    title: "Vientos de La Habana",
    year: 2016,
    director: "Félix Viscarret",
    poster: posterVientosHabana,
    duration: "96 min",
    genre: ["Crimen", "Thriller", "Drama"],
    synopsis: "En la Cuaresma de 1989, mientras unos vientos cálidos barren La Habana, el teniente Mario Conde investiga el asesinato de Lissette Núñez, una joven profesora del preuniversitario donde él mismo estudió. La pista lo lleva a un negocio de drogas que toca de cerca su pasado, al mismo tiempo que se deja atrapar por Karina, una mujer enigmática. Basada en la novela de Leonardo Padura.",
    videoUrl: "https://archive.org/download/four-seasons-in-havana-cap.-01/Four%20Seasons%20in%20Havana%20(Cap.%2001).mp4",
    awards: [],
    cast: [
      { name: "Jorge Perugorría", role: "Teniente Mario Conde" },
      { name: "Juana Acosta", role: "Karina" },
      { name: "Carlos Enrique Almirante", role: "Sargento Manuel Palacios" },
      { name: "Luis Alberto García (hijo)", role: "Carlos «el Flaco»" },
      { name: "Enrique Molina", role: "Mayor Antonio Rangel" },
      { name: "Vladimir Cruz", role: "Fabricio" },
      { name: "Mariam Hernández", role: "Lissette Núñez" },
      { name: "Mario Guerra", role: "Candito «el Rojo»" },
      { name: "Laura Ramos", role: "Tamara" },
      { name: "Héctor Medina", role: "" },
      { name: "Yoima Valdés", role: "" },
      { name: "Alexis Díaz", role: "" },
      { name: "Pilar Mayo", role: "" }
    ],
    notes: "País: España y Cuba (coproducción). Basada en la novela «Vientos de Cuaresma», de Leonardo Padura. Guion: Félix Viscarret y Lucía López Coll. Se incluye como excepción por su reparto cubano y su rodaje en La Habana. Además de estrenarse en cines, es el primer capítulo de la miniserie «Cuatro estaciones en La Habana» (2016). La versión de cine dura 104 minutos; la copia disponible es la del capítulo, de 96 minutos."
  },
  {
    id: "habana-eva-2010",
    addedAt: "2026-12-13",
    title: "Habana Eva",
    year: 2010,
    director: "Fina Torres",
    poster: posterHabanaEva,
    duration: "101 min",
    genre: ["Comedia", "Romance"],
    synopsis: "Eva es costurera en un taller estatal de La Habana y sueña con diseñar su propia ropa y con tener por fin una casa junto a Ángel, su novio de toda la vida. Todo se complica cuando conoce a Jorge, un fotógrafo criado en Venezuela que ha llegado a retratar la arquitectura de la ciudad, y una oportunidad inesperada le abre el camino como diseñadora. Una comedia romántica con toques de realismo mágico.",
    videoUrl: "https://archive.org/download/peli-cuba-habana-eva-sub-eng-avi/PeliCuba%20-%20Habana%20Eva%20%28Sub%20Eng%29%20avi.mp4",
    awards: [],
    cast: [
      { name: "Prakriti Maduro", role: "Eva" },
      { name: "Juan Carlos García", role: "" },
      { name: "Carlos Enrique Almirante", role: "" },
      { name: "Yuliet Cruz", role: "" }
    ],
    notes: "País: Venezuela. Producción de la Villa del Cine, rodada en La Habana con reparto mayoritariamente cubano; se incluye como excepción por eso. Guion: Jorge Camacho, Julio Carrillo y Fina Torres. La copia disponible tiene subtítulos en inglés incrustados. Las fuentes dan duraciones de 100 y 106 minutos; la copia disponible dura 101 minutos."
  },
];

// ============================================================================
// DÉCADA DE 2020
// ============================================================================
const movies2020s: Movie[] = [
  {
    id: "el-mundo-de-nelsito-2022",
    addedAt: "2026-11-19",
    title: "El mundo de Nelsito",
    year: 2022,
    director: "Fernando Pérez",
    poster: posterElMundoDeNelsito,
    duration: "102 min",
    genre: ["Drama"],
    synopsis: "Nelsito, un adolescente de 16 años con autismo, se escapa de casa. Su imaginación le muestra distintos escenarios que le conectan con las personas que encuentra, y cuando regresa no está claro cómo son realmente esos personajes ni hasta qué punto es acertada su percepción del mundo.",
    videoUrl: "https://archive.org/download/pelicula-cubana-el-mundo-de-nelsito/Pel%C3%ADcula%20cubana%20%20-%20El%20mundo%20de%20Nelsito.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "José Raúl Castro", role: "Nelsito" },
      { name: "Isabel Santos", role: "Ana" },
      { name: "Laura de la Uz", role: "Carmela" },
      { name: "Carlos Enrique Almirante", role: "" },
      { name: "Edith Massola", role: "" },
      { name: "Armando Miguel Gómez", role: "" },
      { name: "Paula Alí", role: "" },
      { name: "Mario Guerra", role: "" }
    ],
    notes: "País: Cuba y España (coproducción ICAIC–Wanda Films). Guion de Fernando Pérez y Abel Rodríguez. 102 min. Título de producción: Riquimbili o El mundo de Nelsito. Año: 2022 según OnCuba, HFFNY y eCartelera (estreno en Cuba en el Festival de La Habana, diciembre de 2022); 2023 según Wikipedia y Trigon-Film. Estreno en cines de Cuba en agosto de 2023 y en España en julio de 2023. Sección oficial (fuera de concurso) del Festival de Málaga 2023 y Selección Oficial del Festival de Cine de Gibara 2023."
  },
  {
    id: "el-mayor-2020",
    addedAt: "2026-11-23",
    title: "El Mayor",
    year: 2020,
    director: "Rigoberto López",
    poster: posterElMayor,
    duration: "116 min",
    genre: ["Histórico", "Biopic", "Bélico"],
    synopsis: "La película retrata la vida y el pensamiento emancipador de Ignacio Agramonte, el Mayor, héroe camagüeyano de la Guerra de los Diez Años, iniciada en 1868. Sigue su vínculo sentimental con Amalia Simoni y muestra la crudeza de la lucha insurreccional y la vida en los campamentos mambises.",
    videoUrl: "https://archive.org/download/el-mayor-radio-sancti-spiritus-cuba-vive-vamos-con-todo_20261123/El%20Mayor%20(Radio%20Sancti%20Sp%C3%ADritus)%20%23CubaVive%20%23VamosConTodo.mp4",
    trailerUrl: "",
    awards: [],
    cast: [
      { name: "Daniel Romero Pildaín", role: "Ignacio Agramonte" },
      { name: "Claudia Tomás", role: "Amalia Simoni" },
      { name: "Rafael Lahera", role: "" }
    ],
    notes: "País: Cuba. Producida íntegramente por el ICAIC. Guion de Rigoberto López y Eugenio Hernández Espinosa. Música de José María Vitier. Rodada en Camagüey en 2018. Película póstuma de Rigoberto López, fallecido en enero de 2019 durante el proceso de la película, que se terminó con Ángel Alderete, director de fotografía. Duración: 116 min según el archivo de archive.org (copia de Radio Sancti Spíritus); 112 min según MUBI y el Festival de Cine de América Latina y España de Nueva Zelanda. Año: 2020 según OnCuba, MUBI y el festival neozelandés (estreno previsto el 24 de marzo de 2020 en el Cine Chaplin y suspendido por la pandemia; presentación especial en Camagüey en diciembre de 2020); The Diplomat in Spain la fecha en 2019. Presentada en el 42.º Festival Internacional del Nuevo Cine Latinoamericano de La Habana, en diciembre de 2021 (Prensa Latina)."
  }
];


// ============================================================================
// LÓGICA DE ORDENAMIENTO Y EXPORTACIÓN
// ============================================================================

// 1. Función auxiliar: Ordena por año y luego por título
const sortByYear = (list: Movie[]) => {
  return [...list].sort((a, b) => {
    // Primero comparamos el año
    if (a.year !== b.year) {
      return a.year - b.year; 
    }
    // Si es el mismo año, alfabéticamente
    return a.title.localeCompare(b.title);
  });
};

// 2. EXPORTACIÓN DE LA LISTA COMPLETA
export const movies = sortByYear([
  ...movies1960s,
  ...movies1970s,
  ...movies1980s,
  ...movies1990s,
  ...movies2000s,
  ...movies2010s,
  ...movies2020s,
]);

// 3. EXPORTACIÓN POR DÉCADAS (calculada a partir de `movies`: una película nueva cae sola en su década)
const groupByDecade = (list: Movie[]): Record<string, Movie[]> => {
  const groups: Record<string, Movie[]> = {};
  for (const movie of list) {
    if (typeof movie.year !== 'number' || !Number.isFinite(movie.year)) {
      if (import.meta.env?.DEV) {
        console.warn(`[catalog] "${movie.id}" no tiene un año numérico: se excluye de moviesByDecade.`);
      }
      continue;
    }
    const key = `${Math.floor(movie.year / 10) * 10}s`;
    (groups[key] ??= []).push(movie);
  }
  // Décadas en orden cronológico; dentro de cada una, sortByYear (año y, a igual año, título).
  return Object.fromEntries(
    Object.keys(groups)
      .sort()
      .map((key) => [key, sortByYear(groups[key])]),
  );
};

export const moviesByDecade = groupByDecade(movies);

// 4. FUNCIONES AUXILIARES (Para Detalles y Buscador)
export const getMovieById = (id: string | undefined): Movie | undefined => {
  if (!id) return undefined;
  return movies.find((movie) => movie.id === id);
};

export const getRelatedMovies = (currentMovieId: string, limit: number = 4): Movie[] => {
  const currentMovie = getMovieById(currentMovieId);
  if (!currentMovie) return [];

  return movies
    .filter((movie) => 
      movie.id !== currentMovieId && 
      (movie.genre.some(g => currentMovie.genre.includes(g)) || shareDirector(movie.director, currentMovie.director))
    )
    .slice(0, limit);
};
/**
 * BASE DE DATOS DE DIRECTORES (COMPLETA)
 * Incluye todos los directores del catálogo actual con biografías y datos verificados.
 */

// === FOTOS EXISTENTES ===
import humbertoSolasPhoto from "@/assets/directors/Humberto_Solas.jpg";
import tomasGutierrezAleaPhoto from "@/assets/directors/tomas-gutierrez-alea.jpg";
import juanCarlosTabioPhoto from "@/assets/directors/Juan-Carlos-Tabio.jpg";
import fernandoPerezPhoto from "@/assets/directors/Fernando-Pérez.jpg";
import ernestoDaranasPhoto from "@/assets/directors/Ernesto_daranas.jpg";
import miguelCoyulaPhoto from "@/assets/directors/miguel-coyula.jpg";
import octavioCortazarPhoto from "@/assets/directors/octavio-cortazar.jpg";
import rolandoDiazPhoto from "@/assets/directors/rolando-diaz.jpg";
import saraGomezPhoto from "@/assets/directors/sara-gomez.jpg";
import julioGarciaEspinosaPhoto from "@/assets/directors/julio-garcia-espinosa.jpg";
import manuelPerezParedesPhoto from "@/assets/directors/manuel-perez-paredes.jpg";
import pastorVegaPhoto from "@/assets/directors/pastor-vega.jpg";
import enriquePinedaBarnetPhoto from "@/assets/directors/enrique-pineda-barnet.jpg";
import juanPadronPhoto from "@/assets/directors/juan-padron.jpg";
import gerardoChijonaPhoto from "@/assets/directors/geraldo-chijona.jpg";
import danielDiazTorresPhoto from "@/assets/directors/daniel-dias-torres.webp";

// === NUEVOS IMPORTS (PENDIENTES DE SUBIR FOTO) ===
// El usuario subirá estas fotos más tarde. Usamos nombres estándar.
import mijailKalatozovPhoto from "@/assets/directors/mijail-kalatozov.jpg";
import orlandoRojasPhoto from "@/assets/directors/orlando-rojas.jpg";
import sergioGiralPhoto from "@/assets/directors/sergio-giral.jpg";
import rogelioParisPhoto from "@/assets/directors/rogelio-paris.jpg";
import arturoSottoPhoto from "@/assets/directors/arturo-sotto.jpg";
import manuelHerreraPhoto from "@/assets/directors/manuel-herrera.jpg";
import juanCarlosCremataPhoto from "@/assets/directors/juan-carlos-cremata.jpg";
import enriqueColinaPhoto from "@/assets/directors/enrique-colina.jpg";
import humbertoPadronPhoto from "@/assets/directors/humberto-padron.jpg";
import alexisValdesPhoto from "@/assets/directors/alexis-valdes.jpg";
import benitoZambranoPhoto from "@/assets/directors/benito-zambrano.jpg";
import alejandroBruguesPhoto from "@/assets/directors/alejandro-brugues.jpg";
import ianPadronPhoto from "@/assets/directors/ian-padron.jpg";
import alejandroGilPhoto from "@/assets/directors/alejandro-gil.jpg";
import jorgeLuisSanchezPhoto from "@/assets/directors/jorge-luis-sanchez.jpg";
import pavelGiroudPhoto from "@/assets/directors/pavel-giroud.jpg";
import lesterHamletPhoto from "@/assets/directors/lester-hamlet.jpg";
import estebanInsaustiPhoto from "@/assets/directors/esteban-insausti.jpg";
import leonIchasoPhoto from "@/assets/directors/leon-ichaso.jpg";
import julianSchnabelPhoto from "@/assets/directors/julian-schnabel.jpg";

// === MÁS IMPORTS NUEVOS ===
import luisFelipeBernazaPhoto from "@/assets/directors/luis-felipe-bernaza.jpg";
import carlosMarcovichPhoto from "@/assets/directors/carlos-marcovich.jpg";
import valeriaSarmientoPhoto from "@/assets/directors/valeria-sarmiento.jpg";
import jorgeDyszelPhoto from "@/assets/directors/jorge-dyszel.jpg";
import virgenTabaresPhoto from "@/assets/directors/virgen-tabares.jpg";
import carlosLechugaPhoto from "@/assets/directors/carlos-lechuga.jpg";
import santiagoAlvarezPhoto from "@/assets/directors/santiago-alvarez.jpg";
import joseMassipPhoto from "@/assets/directors/jose-massip.jpg";
import charlieMedinaPhoto from "@/assets/directors/charlie-medina.jpg";
import marianoBarrosoPhoto from "@/assets/directors/mariano-barroso.jpg";
import manuelGutierrezAragonPhoto from "@/assets/directors/manuel-gutierrez-aragon.jpg";
import rebecaChavezPhoto from "@/assets/directors/rebeca-chavez.jpg";
import angeloRizzoPhoto from "@/assets/directors/angelo-rizzo.jpg";
import vladimirCruzPhoto from "@/assets/directors/vladimir-cruz.jpg";
import jorgePerugorriaPhoto from "@/assets/directors/jorge-perugorria.jpg";
import jorgeMolinaPhoto from "@/assets/directors/jorge-molina.jpg";
import eduardoMoyaPhoto from "@/assets/directors/eduardo-moya.jpg";
import eduardoDelLlanoPhoto from "@/assets/directors/eduardo-del-llano.jpg";
import tomasPiardPhoto from "@/assets/directors/tomas-piard.jpg";
import robertoFandinoPhoto from "@/assets/directors/roberto-fandino.jpg";
import eduardoManetPhoto from "@/assets/directors/eduardo-manet.jpg";
import marilynSolayaPhoto from "@/assets/directors/marilyn-solaya.jpg";
import stevenSoderberghPhoto from "@/assets/directors/steven-soderbergh.jpg";
import laurentCantetPhoto from "@/assets/directors/laurent-cantet.jpg";
import manuelOctavioGomezPhoto from "@/assets/directors/manuel-octavio-gomez.jpg";
import hermanosRiosPhoto from "@/assets/directors/hermanos-rios.jpg";
import rigobertoLopezPhoto from "@/assets/directors/rigoberto-lopez.jpg";
import jesusDiazPhoto from "@/assets/directors/jesus-diaz.jpg";


export interface Director {
  id: string;
  name: string;
  photo?: string;
  birthYear?: number;
  deathYear?: number;
  nationality: string;
  biography: string;
  activeYears?: string;
  awards: string[];
  /** Filmografía con fuentes, esté o no en el catálogo. Sin `year` si las fuentes no coinciden. */
  filmography?: { title: string; year?: number }[];
  /** Meta descripción propia (máx. 160 caracteres). Si falta, se genera con la biografía. */
  seoDescription?: string;
  /** Ficha sin contenido suficiente: lleva robots noindex y no entra en el sitemap. */
  noindex?: boolean;
}

export const directors: Director[] = [
  // ========================================================================
  // CLÁSICOS Y FUNDADORES (YA EXISTENTES)
  // ========================================================================
  {
    id: "humberto-solas",
    name: "Humberto Solás",
    photo: humbertoSolasPhoto,
    birthYear: 1941,
    deathYear: 2008,
    nationality: "Cubano",
    biography: "Humberto Bárbaro Solás Borrego (4 de diciembre de 1941 — 17 de septiembre de 2008) fue uno de los directores más importantes del cine cubano y latinoamericano. Marcado desde joven por el neorrealismo italiano y la Nouvelle Vague francesa, a los 18 años dirigió su primer cortometraje La huida (1959) y en 1960 se incorporó al ICAIC como asistente de dirección. Se reveló internacionalmente con el mediometraje Manuela (1966) — dedicado a la mujer cubana — y alcanzó la cima con Lucía (1968), un extraordinario tríptico sobre tres mujeres cubanas en tres momentos históricos distintos, considerada una de las diez mejores películas de América Latina. Le siguieron Cantata de Chile (1975), Un hombre de éxito (1986) — primera película cubana candidata al Oscar a la Mejor Película Extranjera, presentada en Un Certain Regard en Cannes — y Miel para Oshún (2001), la más vista del cine cubano contemporáneo con más de un millón de espectadores. Ha ganado premios en San Sebastián, Huelva, Cartagena, Moscú, Karlovy Vary, Valladolid, Tokio, Sundance y la Habana. En 2003 fundó el Festival Internacional de Cine Pobre de Gibara, hoy rebautizado con su nombre. Falleció de leucemia en La Habana el 17 de septiembre de 2008.",
    activeYears: "1964-2008",
    awards: [
      "Premio Coral — Festival Internacional del Nuevo Cine Latinoamericano, por Lucía (1968)",
      "Premio en el Festival Internacional de Cine de Moscú — por Lucía",
      "Primera película cubana candidata al Oscar — Un hombre de éxito (1987)",
      "Selección Un Certain Regard — Festival de Cannes, por Un hombre de éxito (1987)",
      "Premio Coral al Mejor Director — Festival Internacional del Nuevo Cine Latinoamericano, por Un hombre de éxito (1986)",
      "Premio en el Festival de Huelva — por Miel para Oshún",
      "Premio Nacional de Cine de Cuba (2005)",
      "Premio La Gloria por toda su carrera cinematográfica"
    ]
  },
  {
    id: "tomas-gutierrez-alea",
    name: "Tomás Gutiérrez Alea",
    photo: tomasGutierrezAleaPhoto,
    birthYear: 1928,
    deathYear: 1996,
    nationality: "Cubano",
    biography: "Tomás Gutiérrez Alea, conocido cariñosamente como Titón (11 de diciembre de 1928 — 16 de abril de 1996), fue el director más importante en la historia del cine cubano y uno de los grandes maestros del cine latinoamericano del siglo XX. Nacido en La Habana en el seno de una familia acomodada, se graduó de Derecho por la Universidad de La Habana aunque nunca ejerció, pues el cine era su verdadera vocación. En 1951 viajó a Roma a estudiar en el Centro Sperimentale di Cinematografia. Tras el triunfo de la Revolución en 1959 fue uno de los fundadores del ICAIC junto a Alfredo Guevara. Dirigió más de veinte largometrajes, documentales y cortometrajes, siempre con una mirada crítica, poética y profundamente humana sobre la realidad cubana. Sus obras más celebradas — Las doce sillas (1962), La muerte de un burócrata (1966), Memorias del subdesarrollo (1968), La última cena (1976), Los sobrevivientes (1978) y Fresa y chocolate (1993) — son patrimonio del cine mundial. Memorias del subdesarrollo fue incluida por el New York Times entre las 1000 mejores películas de la historia. Fresa y chocolate, codirigida con Juan Carlos Tabío cuando ya combatía el cáncer que lo mataría, fue nominada al Oscar a la Mejor Película Extranjera en 1995 y ganó el Premio Especial del Jurado en la Berlinale. Su última película, Guantanamera (1995), la rodó completamente enfermo. Falleció en La Habana el 16 de abril de 1996 a los 67 años. Está casado con la actriz Mirta Ibarra, quien en 2008 le dedicó el documental Titón: de La Habana a Guantanamera.",
    activeYears: "1950-1996",
    awards: [
      "Premio Especial del Jurado — Festival Internacional de Cine de Berlín, por Fresa y Chocolate (1994, compartido con Juan Carlos Tabío)",
      "Premio Goya a la Mejor Película Extranjera de Habla Hispana — por Fresa y Chocolate (1995)",
      "Nominación Oscar a la Mejor Película Extranjera — por Fresa y Chocolate (1995)",
      "Medalla de Oro — Festival Internacional de Cine de Venecia (1992)",
      "Orden Félix Varela de Primer Grado — Consejo de Estado de Cuba",
      "Premio Nacional de Cine de Cuba (póstumo)",
      "Memorias del subdesarrollo incluida en la lista de las 1000 mejores películas de la historia — The New York Times"
    ]
  },
  {
    id: "manuel-octavio-gomez",
    name: "Manuel Octavio Gómez",
    photo: manuelOctavioGomezPhoto,
    birthYear: 1934,
    deathYear: 1988,
    nationality: "Cubano",
    biography: "Manuel Octavio Gómez (1934-1988) fue un director y guionista cubano. Comenzó en el documental durante los primeros años del ICAIC y fue desplazándose hacia la ficción, con un interés creciente por los temas históricos y por la relación entre la experiencia individual y el cambio social. Su cine combina a menudo las convenciones del documental con la ficción puesta en escena. En La primera carga al machete (1969) reconstruyó un episodio de la Guerra de los Diez Años con técnicas de cinéma vérité, con Jorge Herrera en la cámara, y Los días del agua (1971), centrada en la campesina Antoñica Izquierdo, obtuvo el Premio FIPRESCI en el Festival de Moscú. La primera carga al machete es considerada una obra clave del cine revolucionario cubano y Los días del agua se ha vinculado con el llamado «cine imperfecto».",
    activeYears: "1962-1988",
    awards: [
      "Premio FIPRESCI — Festival Internacional de Cine de Moscú, por Los días del agua (1971)"
    ]
  },
  {
    id: "hermanos-rios",
    name: "Hermanos Ríos",
    photo: hermanosRiosPhoto,
    nationality: "Español (Canarias)",
    biography: "Teodoro y Santiago Ríos son dos cineastas canarios nacidos en Tenerife. Pasaron unos diez años de su infancia en La Habana, donde aprendieron la historia de Cuba, y llevan más de veinte años haciendo un cine dedicado a recuperar la memoria histórica de Canarias. Su trilogía sobre la emigración canaria a América —Guarapo (1988), Mambí (1998) y El vuelo del guirre (2007)— recorre tres etapas: asentarse, emigrar y regresar. Mambí, coproducción con el ICAIC, se rodó en parte con torcedores en la fábrica Partagás de La Habana. Hoy, jubilados, Teodoro desarrolla la serie Atlantes sobre la conquista de Canarias desde el punto de vista de los vencidos, y Santiago ha vuelto al cine con el cortometraje WC Story, rodado en un cine art déco de La Rampa, en La Habana.",
    awards: []
  },
  {
    id: "rigoberto-lopez",
    name: "Rigoberto López",
    photo: rigobertoLopezPhoto,
    birthYear: 1947,
    deathYear: 2019,
    nationality: "Cubano",
    biography: "Cineasta cubano licenciado en Ciencias Políticas por la Universidad de La Habana. Trabajó en el departamento de cine de la Televisión Cubana y, desde 1971, en el ICAIC. Autor de más de treinta obras audiovisuales, entre ellas el documental Yo soy, del son a la salsa (1996), multipremiado, y las ficciones Roble de olor (2002), su primera película de ficción, y Vuelos prohibidos (2015). Presidió la Muestra Itinerante de Cine del Caribe, un festival ambulante que recorrió quince países, e impartió talleres y conferencias en universidades de varios países. Murió en 2019 cuando ultimaba El Mayor, una película sobre Ignacio Agramonte.",
    awards: [
      "Primer premio — Festival de La Habana (1996), por Yo soy, del son a la salsa",
      "Premio Especial del Jurado — Festival de Gramado (1997), por Yo soy, del son a la salsa",
      "Premio Vigía y Premio de Cinematografía Educativa — Festival de La Habana (2003), por Roble de olor",
      "Distinción por la Cultura Nacional"
    ]
  },
  {
    id: "juan-carlos-tabio",
    name: "Juan Carlos Tabío",
    photo: juanCarlosTabioPhoto,
    birthYear: 1943,
    deathYear: 2021,
    nationality: "Cubano",
    biography: "Juan Carlos Tabío Fernández (3 de septiembre de 1943 — 18 de enero de 2021) fue uno de los directores y guionistas más importantes del cine cubano. Entró al mundo del cine de casualidad — sus padres le habían preparado una carrera en política — y en 1961 comenzó a trabajar en el ICAIC como asistente de producción. Dirigió 41 documentales y largometrajes de ficción a lo largo de su carrera, destacándose como el gran maestro de la comedia cubana con títulos como Se permuta (1983), Plaff o demasiado miedo a la vida (1988) y El elefante y la bicicleta (1994). Su mayor reconocimiento internacional llegó cuando Tomás Gutiérrez Alea, al ser llamado de urgencia al quirófano durante el rodaje de Fresa y chocolate (1993), le pidió que asumiera la codirección — una película que obtuvo el Premio Especial del Jurado en la Berlinale, el Premio Goya y una nominación al Oscar. Repitió la codirección con Gutiérrez Alea en Guantanamera (1995). Su Lista de espera (2000) se presentó en la sección Un Certain Regard del Festival de Cannes. Recibió el Premio Nacional de Cine de Cuba en 2014 y falleció en La Habana el 18 de enero de 2021.",
    activeYears: "1970-2021",
    awards: [
      "Premio Especial del Jurado — Festival Internacional de Cine de Berlín, por Fresa y Chocolate (1994, compartido con Gutiérrez Alea)",
      "Premio Goya a la Mejor Película Extranjera de Habla Hispana — por Fresa y Chocolate (1995)",
      "Nominación Oscar a la Mejor Película Extranjera — por Fresa y Chocolate (1995)",
      "Premio FIPRESCI — X Festival Internacional del Nuevo Cine Latinoamericano, por Se permuta",
      "Selección Un Certain Regard — Festival de Cannes, por Lista de espera (2000)",
      "Premio Nacional de Cine de Cuba (2014)"
    ]
  },
  {
    id: "fernando-perez",
    name: "Fernando Pérez",
    photo: fernandoPerezPhoto,
    birthYear: 1944,
    nationality: "Cubano",
    biography: "Fernando Pérez Valdés nació el 19 de noviembre de 1944 en Guanabacoa, La Habana. Licenciado en Lengua y Literatura Hispánicas por la Universidad de La Habana, en 1962 se incorporó al ICAIC como asistente de dirección trabajando junto a Tomás Gutiérrez Alea, Manuel Octavio Gómez y Sergio Giral. Debutó como director en 1975 con documentales y en 1987 dirigió su primer largometraje de ficción, Clandestinos, Premio de Ópera Prima en La Habana. Su obra posterior lo consolidó como el cineasta cubano más reconocido internacionalmente: Hello Hemingway (1990) ganó el Primer Premio Coral en La Habana; Madagascar (1994) obtuvo el Premio Especial del Jurado en La Habana; La vida es silbar (1998) ganó el Premio Coral a la Mejor Dirección en La Habana y el Premio Goya a la Mejor Película Iberoamericana; Suite Habana (2003) ganó el Premio SIGNIS en San Sebastián y el Primer Premio Coral. Su biopicé José Martí: el ojo del canario (2010) ganó el Premio a la Mejor Dirección en La Habana. Últimos días en La Habana (2016) obtuvo el Premio Havana Star a la mejor película de ficción en el Havana Film Festival de Nueva York. Recibió el Premio Nacional de Cine de Cuba en 2007. En 2018 codirigió con Laura Cazador Insumisas, coproducción suizo-cubana basada en la vida de Enriqueta Faber, que compitió en la Sección Oficial del Festival de Málaga de 2019. Su largometraje más reciente, El mundo de Nelsito (2022), se estrenó en el Festival de La Habana y fue seleccionado en los festivales de Málaga y Gibara.",
    activeYears: "1975-presente",
    awards: [
      "Primer Premio Coral — Festival Internacional del Nuevo Cine Latinoamericano, por Hello Hemingway (1990)",
      "Premio Especial del Jurado — Festival Internacional del Nuevo Cine Latinoamericano, por Madagascar (1994)",
      "Premio Coral a la Mejor Dirección — Festival Internacional del Nuevo Cine Latinoamericano, por La vida es silbar (1998)",
      "Premio Goya a la Mejor Película Iberoamericana — por La vida es silbar (2000)",
      "Primer Premio Coral — Festival Internacional del Nuevo Cine Latinoamericano, por Suite Habana (2003)",
      "Premio SIGNIS — Festival Internacional de Cine de San Sebastián, por Suite Habana (2003)",
      "Premio a la Mejor Dirección — Festival Internacional del Nuevo Cine Latinoamericano, por José Martí: el ojo del canario (2010)",
      "Premio Havana Star a la Mejor Película de Ficción — Havana Film Festival de Nueva York, por Últimos días en La Habana (2017)",
      "Premio Nacional de Cine de Cuba (2007)"
    ]
  },
  {
    id: "ernesto-daranas",
    name: "Ernesto Daranas",
    photo: ernestoDaranasPhoto,
    birthYear: 1961,
    nationality: "Cubano",
    biography: "Ernesto Daranas Serrano nació el 7 de diciembre de 1961 en La Habana. Licenciado en Pedagogía y Geografía, comenzó su carrera como narrador en la radio cubana, donde escribió crónicas, obras de teatro, series dramáticas y radionovelas. Pasó luego a la televisión como guionista y director de telefilmes. Su documental Los últimos gaiteros de La Habana (2004) ganó el Premio Internacional de Periodismo Rey de España. Debutó en el largometraje con Los dioses rotos (2008), inspirada en la vida del proxeneta cubano Alberto Yarini, que fue candidatura cubana al Oscar y ganó premios en La Habana, Providence, Ceará y Gibara. Conducta (2014), su película más celebrada, fue también candidatura cubana al Oscar, ganó más de 50 premios internacionales — entre ellos la Biznaga de Plata a la Mejor Dirección en Málaga y premios en Bogotá, Brasilia y La Habana — y fue nominada a los Premios Platino. Sergio y Serguéi (2017) tuvo su estreno mundial en el Festival de Toronto y fue igualmente candidatura cubana al Oscar. Sus tres largometrajes de ficción han sido las tres candidaturas cubanas consecutivas a los Oscar, un hecho sin precedentes en la historia del cine cubano.",
    activeYears: "1990-presente",
    awards: [
      "Premio Internacional de Periodismo Rey de España — por Los últimos gaiteros de La Habana (2004)",
      "Candidatura cubana al Oscar a la Mejor Película Extranjera — por Los dioses rotos (2009)",
      "Premio del Público — Festival Internacional del Nuevo Cine Latinoamericano, por Los dioses rotos (2009)",
      "Candidatura cubana al Oscar a la Mejor Película Extranjera — por Conducta (2015)",
      "Biznaga de Plata a la Mejor Dirección — Festival de Cine de Málaga, por Conducta (2015)",
      "Premio al Mejor Guion — Festival Internacional de Cine de Brasilia, por Conducta (2014)",
      "Gran Premio — Festival Internacional de Cine de Bogotá, por Conducta (2014)",
      "Nominación Premio Platino a la Mejor Película Iberoamericana — por Conducta (2015)",
      "Candidatura cubana al Oscar a la Mejor Película Extranjera — por Sergio y Serguéi (2018)",
      "Estreno mundial — Festival Internacional de Cine de Toronto, por Sergio y Serguéi (2017)"
    ]
  },
  {
    id: "sara-gomez",
    name: "Sara Gómez",
    photo: saraGomezPhoto,
    birthYear: 1942,
    deathYear: 1974,
    nationality: "Cubana",
    seoDescription: "Biografía y filmografía de Sara Gómez, la primera mujer que dirigió un largometraje en Cuba: De cierta manera y sus documentales para el ICAIC.",
    biography: "Sara Gómez (Guanabacoa, La Habana, 1942 — La Habana, 2 de junio de 1974) fue la primera mujer que dirigió un largometraje en Cuba. Trabajó como periodista antes de entrar en el ICAIC, donde fue ayudante de dirección y colaboró con Agnès Varda en Salut les Cubains (1963). Debutó con el documental Iré a Santiago (1964) y volvió a su propio entorno en Guanabacoa: crónicas de mi familia (1966). Entre 1968 y 1969 rodó en Isla de Pinos una trilogía: En la otra isla, Una isla para Miguel e Isla del tesoro. Sus documentales tratan la raza, la clase y el lugar de la mujer en la Cuba de su tiempo. De cierta manera, su único largometraje, mezcla documental y ficción para contar la relación entre una maestra y un obrero en un barrio marginal de La Habana, y forma parte del catálogo de CineCuba. Murió de un ataque de asma a los 31 años, durante la posproducción de la película, que terminaron sus colaboradores, entre ellos Tomás Gutiérrez Alea, y que se estrenó en 1977.",
    filmography: [
      { title: "Iré a Santiago", year: 1964 },
      { title: "Excursión a Vueltabajo", year: 1965 },
      { title: "Guanabacoa: crónicas de mi familia", year: 1966 },
      { title: "...Y tenemos sabor", year: 1967 },
      { title: "En la otra isla", year: 1968 },
      { title: "Una isla para Miguel", year: 1968 },
      { title: "Isla del tesoro", year: 1969 },
      { title: "Poder local, poder popular", year: 1970 },
      { title: "Un documental a propósito del tránsito", year: 1971 },
      { title: "De bateyes", year: 1971 },
      { title: "Atención prenatal", year: 1972 },
      { title: "Año uno", year: 1972 },
      { title: "Mi aporte", year: 1972 },
      { title: "Sobre horas extras y trabajo voluntario", year: 1973 },
      { title: "De cierta manera", year: 1974 }
    ],
    activeYears: "1961-1974",
    awards: [
      "Reconocimiento póstumo como pionera del cine cubano"
    ]
  },
  {
    id: "julio-garcia-espinosa",
    name: "Julio García Espinosa",
    photo: julioGarciaEspinosaPhoto,
    birthYear: 1926,
    deathYear: 2016,
    nationality: "Cubano",
    biography: "Cineasta, guionista y teórico cubano, una de las figuras clave del Nuevo Cine Latinoamericano. Fue actor y director de teatro antes de estudiar cine en el Centro Sperimentale di Cinematografia de Roma, a comienzos de los años cincuenta, donde coincidió con Tomás Gutiérrez Alea, Fernando Birri y Gabriel García Márquez. Codirigió con Gutiérrez Alea el corto El Mégano (1955), prohibido por la dictadura de Batista y considerado un precursor del Nuevo Cine Cubano. Tras el triunfo de la Revolución fue cofundador del ICAIC, donde ocupó varios cargos, incluida la presidencia, hasta 1991. Presidió el Festival Internacional del Nuevo Cine Latinoamericano de La Habana en los años ochenta, impulsó la Fundación del Nuevo Cine Latinoamericano y la Escuela Internacional de Cine y Televisión de San Antonio de los Baños, que dirigió en la primera década de los 2000. En 1969 escribió el manifiesto Por un cine imperfecto, uno de los textos fundamentales del cine latinoamericano: defiende un cine que invite al espectador a participar frente a la perfección técnica que lo condena a la contemplación pasiva. Como director firmó, entre otras, Las aventuras de Juan Quinquín (1967), su obra más conocida; Son… o no son (1980), La inútil muerte de mi socio Manolo (1989) y Reina y Rey (1994). Como guionista participó en Lucía (Humberto Solás, 1968), La primera carga al machete (Manuel Octavio Gómez, 1969) y Los días del agua (Gómez, 1971).",
    activeYears: "1955-2000",
    awards: [
      "Premio Nacional de Cine de Cuba (2004)",
      "Doctorado honoris causa — Universidad Concordia de Montreal"
    ]
  },
  {
    id: "manuel-perez",
    name: "Manuel Pérez Paredes",
    photo: manuelPerezParedesPhoto,
    birthYear: 1939,
    deathYear: 2025,
    nationality: "Cubano",
    biography: "Director y guionista cubano nacido en La Habana en 1939 y fallecido en la misma ciudad en 2025, conocido como Manolito Pérez. Vinculado al ICAIC desde sus inicios, debutó en 1961 con el documental Cinco picos. Su primer largometraje de ficción, El hombre de Maisinicú (1973), thriller sobre la lucha contra bandidos en el Escambray, es uno de los clásicos del cine cubano; le siguieron Río Negro (1977), La segunda hora de Esteban Zayas (1984) y Páginas del diario de Mauricio (2006). Recibió el Premio Nacional de Cine en 2013. En el catálogo de CineCuba figuran El hombre de Maisinicú y Páginas del diario de Mauricio.",
    activeYears: "1960-2010",
    awards: ["Premio Nacional de Cine de Cuba (2013)"]
  },
  {
    id: "pastor-vega",
    name: "Pastor Vega",
    photo: pastorVegaPhoto,
    birthYear: 1940,
    deathYear: 2005,
    nationality: "Cubano",
    biography: "Pastor Vega Torres (12 de febrero de 1940 — 2 de junio de 2005) fue uno de los directores más influyentes del cine cubano y una figura clave en la institucionalización del cine latinoamericano. En 1958 fue cofundador de Teatro Estudio junto a Vicente y Raquel Revuelta. En 1960 se incorporó al ICAIC como asistente de dirección y en 1964 comenzó su carrera como director de documentales. Su obra maestra, Retrato de Teresa (1979), protagonizada por su esposa Daisy Granados, desató una inusual polémica en Cuba por su retrato del machismo y la emancipación femenina — fue seleccionada para el Festival de Moscú donde Daisy Granados ganó el Premio a la Mejor Actriz. La película fue exhibida en más de 50 países. Entre 1978 y 1987 ocupó el cargo de Director de Relaciones Internacionales del ICAIC. Su contribución más duradera a la cultura cinematográfica latinoamericana fue la fundación en 1979 del Festival Internacional del Nuevo Cine Latinoamericano de La Habana, del que fue director durante sus primeras doce ediciones — el festival más importante del cine latinoamericano hasta hoy. Falleció en La Habana el 2 de junio de 2005 víctima de un cáncer.",
    activeYears: "1965-2000",
    awards: [
      "Premio a la Mejor Actriz (Daisy Granados) — XI Festival Internacional de Cine de Moscú, por Retrato de Teresa (1979)",
      "Mención Especial del Jurado — IX Festival Internacional de Cine de Huelva, por Retrato de Teresa",
      "Premio India Catalina de Oro — Festival Internacional de Cine de Cartagena, por Retrato de Teresa",
      "Distinción por la Cultura Nacional — Cuba"
    ]
  },
  {
    id: "enrique-pineda-barnet",
    name: "Enrique Pineda Barnet",
    photo: enriquePinedaBarnetPhoto,
    birthYear: 1933,
    deathYear: 2021,
    nationality: "Cubano",
    biography: "Enrique Pineda Barnet (28 de octubre de 1933 — 12 de enero de 2021) fue uno de los artistas más versátiles y completos de la cultura cubana: cineasta, guionista, poeta, actor, periodista, crítico y profesor universitario. A los 20 años ganó el Premio Nacional de Literatura Hernández Catá. Fue cofundador de Teatro Estudio y de la UNEAC, e integró el ICAIC desde sus inicios en 1960. Su filmografía abarca más de 25 títulos. Fue coguionista junto al poeta soviético Evgueni Evtushenko de Soy Cuba (1964) de Mikhail Kalatozov — la más vanguardista coproducción cubano-soviética — y asesor de Franco Solinas para Quemada (1969) de Gillo Pontecorvo, protagonizada por Marlon Brando. Su cortometraje Cosmorama (1964) es considerado el primer corto experimental del cine cubano. Sus dos obras más celebradas son Giselle (1963), considerada una de las mejores películas de ballet de la historia, y La bella del Alhambra (1989), basada en la novela Canción de Rachel de Miguel Barnet, que ganó el Premio Goya a la Mejor Película de Habla Hispana y fue candidatura cubana al Oscar. Fue también Jefe de la Cátedra de Guion de la EICTV de San Antonio de los Baños durante años. Recibió el Premio Nacional de Cine en 2006 y el Premio Coral de Honor del Festival de La Habana por la obra de la vida en 2016.",
    activeYears: "1960-2015",
    awards: [
      "Premio Nacional de Literatura Hernández Catá (1953)",
      "Premio Goya a la Mejor Película de Habla Hispana — por La bella del Alhambra (1990)",
      "Premio Mano de Bronce — Festival Latino de Nueva York, por La bella del Alhambra",
      "Candidatura cubana al Oscar a la Mejor Película Extranjera — por La bella del Alhambra (1991)",
      "Premio Nacional de Cine de Cuba (2006)",
      "Premio Coral de Honor por la Obra de la Vida — Festival Internacional del Nuevo Cine Latinoamericano (2016)",
      "Premio por trayectoria — Havana Film Festival Nueva York (2010)"
    ]
  },
  {
    id: "octavio-cortazar",
    name: "Octavio Cortázar",
    photo: octavioCortazarPhoto,
    birthYear: 1935,
    deathYear: 2008,
    nationality: "Cubano",
    biography: "Director y guionista cubano (La Habana, 1935-Madrid, 2008). Entró en el ICAIC en 1959 y estudió dirección en la FAMU de Praga entre 1963 y 1967. Su documental 'Por primera vez' (1967), sobre un cine móvil que llega a una comunidad rural que nunca había visto una película, es uno de los más conocidos del cine cubano. En la ficción dirigió 'El brigadista' (1977), sobre la Campaña de Alfabetización, que ganó el Oso de Plata a la contribución artística en la Berlinale de 1978, 'Guardafronteras' (1980), 'La última rumba de Papá Montero' (1992) y 'Derecho de asilo' (1993).",
    activeYears: "1961-2008",
    awards: ["Oso de Plata a la contribución artística destacada — Festival Internacional de Cine de Berlín, por El Brigadista (1978)"]
  },
  {
    id: "rolando-diaz",
    name: "Rolando Díaz",
    photo: rolandoDiazPhoto,
    birthYear: 1947,
    nationality: "Cubano",
    biography: "Director y guionista cubano nacido en La Habana en 1947. Entró en el ICAIC en 1969 como microfonista del departamento de sonido y desde 1977 trabajó en el Noticiero ICAIC Latinoamericano, junto a Santiago Álvarez, donde dirigió decenas de ediciones y numerosos documentales cortos. Su primer largometraje, la comedia Los pájaros tirándole a la escopeta (1984), fue un gran éxito de público y obtuvo premios dentro y fuera de Cuba. Después dirigió En tres y dos, La vida en rosa y Melodrama, y su documental El largo viaje de Rústico fue candidato al Goya al mejor cortometraje documental. Desde 1994 vive en Tenerife, donde se dedica a la docencia y ha seguido rodando películas como Cercanía y documentales sobre el exilio cubano. En el catálogo de CineCuba figuran Los pájaros tirándole a la escopeta, En tres y dos, La vida en rosa y Cercanía.",
    activeYears: "1975-presente",
    awards: []
  },
  {
    id: "miguel-coyula",
    name: "Miguel Coyula",
    photo: miguelCoyulaPhoto,
    birthYear: 1977,
    nationality: "Cubano",
    biography: "Director, guionista y montador cubano nacido en La Habana en 1977. Estudió en la Escuela Internacional de Cine y Televisión de San Antonio de los Baños y empezó con cortometrajes experimentales como Clase Z Tropical (2000). Rodó casi sin presupuesto su primer largometraje, Cucarachas rojas (2003), en Nueva York, donde había obtenido una beca del Lee Strasberg Theatre and Film Institute. Con una beca Guggenheim desarrolló Memorias del desarrollo (2010), adaptación libre de la novela de Edmundo Desnoes que se estrenó en el Festival de Sundance y obtuvo, entre otros, el premio a la mejor película del Havana Film Festival de Nueva York y el de mejor dirección en la sección latinoamericana del Festival de Málaga. Después dirigió el documental Nadie (2017), sobre el escritor Rafael Alcides, y Corazón azul (2021), que compitió en el Festival de Moscú. Memorias del desarrollo forma parte del catálogo de CineCuba.",
    activeYears: "2001-presente",
    awards: ["Mejor Película — Havana Film Festival New York, por Memorias del desarrollo (2010)", "Mejor Dirección, sección latinoamericana — Festival de Málaga, por Memorias del desarrollo (2011)"]
  },
  {
    id: "gerardo-chijona",
    name: "Gerardo Chijona",
    photo: gerardoChijonaPhoto,
    birthYear: 1949,
    nationality: "Cubano",
    biography: "Gerardo Chijona Valdés nació el 19 de septiembre de 1949 en La Habana. Licenciado en Lengua y Literatura Inglesas por la Universidad de La Habana, en 1974 comenzó a trabajar en el ICAIC como crítico de cine para el periódico Granma y la revista Cine Cubano. Desde 1976 fue asistente de dirección en películas de Manuel Pérez, Pastor Vega y Rogelio París. En 1984 pasó a dirigir documentales, obteniendo premios en los principales festivales del mundo. Su debut en el largometraje de ficción fue Adorables mentiras (1991), que se presentó en Sundance, fue finalista a la Cámara de Oro en Cannes y candidatura cubana al Oscar. Siguió con Un paraíso bajo las estrellas (1999), Perfecto amor equivocado (2004), Boleto al paraíso (2010) — seleccionada para los Premios Goya y ganadora del Havana Star Prize en Nueva York — y Esther en alguna parte (2013). Su película Los buenos demonios (2018), con guión póstumo de Daniel Díaz Torres, ganó en el Festival de Málaga los premios al Mejor Actor de Reparto, Mejor Guion y Mejor Música. Ha sido jurado en los festivales de Sundance, Chicago, Huelva, La Habana, Lima, Ceará y Cartagena.",
    activeYears: "1980-presente",
    awards: [
      "Finalista Cámara de Oro — Festival de Cannes, por Adorables mentiras (1992)",
      "Colón de Oro — Festival Iberoamericano de Cine de Huelva, por Adorables mentiras",
      "Candidatura cubana al Oscar a la Mejor Película Extranjera — por Adorables mentiras (1993)",
      "Selección — Festival de Sundance, por Boleto al paraíso (2011)",
      "Havana Star Prize a la Mejor Película — Havana Film Festival Nueva York, por Boleto al paraíso (2011)",
      "Candidatura cubana a los Premios Goya — por Boleto al paraíso (2012)",
      "Premio a la Mejor Dirección — Festival de Cine Iberoamericano",
      "Premio al Mejor Actor de Reparto, Mejor Guion y Mejor Música — Festival de Málaga, por Los buenos demonios (2018)"
    ]
  },
  {
    id: "juan-padron",
    name: "Juan Padrón",
    photo: juanPadronPhoto,
    birthYear: 1947,
    deathYear: 2020,
    nationality: "Cubano",
    biography: "Historietista, animador y director cubano nacido en Matanzas en 1947 y fallecido en La Habana en 2020. Desde 1963 publicó dibujos humorísticos en la prensa cubana y en 1970 creó a Elpidio Valdés, el mambí protagonista de más de veinte cortometrajes y tres largometrajes de animación, el primero de ellos Elpidio Valdés (1979). Con ¡Vampiros en La Habana! (1985), comedia de animación para adultos, alcanzó fama internacional y un público de culto, y en 2003 dirigió su continuación, ¡Más vampiros en La Habana! También creó las series de humor breve Filminutos y Quinoscopios. Recibió el Premio Nacional del Humor en 2004 y el Premio Nacional de Cine en 2008. En el catálogo de CineCuba figuran Elpidio Valdés, ¡Vampiros en La Habana! y ¡Más vampiros en La Habana!",
    activeYears: "1970-2020",
    awards: ["Premio Nacional de Cine de Cuba (2008)", "Premio Nacional del Humor de Cuba (2004)"]
  },
  {
    id: "daniel-diaz-torres",
    name: "Daniel Díaz Torres",
    photo: danielDiazTorresPhoto,
    birthYear: 1948,
    deathYear: 2013,
    nationality: "Cubano",
    biography: "Daniel Díaz Torres (31 de diciembre de 1948 — 16 de septiembre de 2013) fue uno de los directores más irreverentes y comprometidos del cine cubano. Licenciado en Ciencias Políticas por la Universidad de La Habana, en 1961 participó en la Campaña de Alfabetización en la Sierra del Escambray. Desde 1968 trabajó en el ICAIC como crítico de cine y posteriormente como asistente de dirección, realizando también noventa ediciones del Noticiero ICAIC Latinoamericano. Debutó en el largometraje con Jíbaro (1985), seleccionada para el Festival de Moscú. Su consagración llegó con Alicia en el pueblo de Maravillas (1991), una de las sátiras más audaces del cine cubano — fue retirada de los cines por las autoridades tres días después de su estreno y permaneció prohibida años. La película tenía guión de Eduardo del Llano y contó con Thais Valdés en el papel principal. Continuó con la comedia irreverente en Kleines Tropicana (1997) y Hacerse el sueco (2000), ambas premiadas internacionalmente. Sus últimas películas, Lisanka (2010) y La película de Ana (2012), ganaron múltiples premios en festivales de América Latina y Europa. Fue también profesor en la Escuela Internacional de Cine y TV de San Antonio de los Baños desde 1986 hasta su muerte, víctima de un cáncer a los 64 años.",
    activeYears: "1975-2013",
    awards: [
      "Selección — XIV Festival Internacional de Cine de Moscú, por Jíbaro (1985)",
      "Premio de la Popularidad — Festival Internacional del Nuevo Cine Latinoamericano, por Hacerse el sueco (2000)",
      "Premio del Público — Festival Internacional de Cine de Friburgo, Suiza, por Hacerse el sueco (2001)",
      "Premio a la Mejor Actriz — Festival Iberoamericano de Cine de Ceará, Brasil, por Lisanka (2010)",
      "Nominación Premio Goya a la Mejor Película Iberoamericana — por La película de Ana (2013)"
    ]
  },

  // ========================================================================
  // NUEVAS INCORPORACIONES (RECUPERADAS PARA COMPLETAR CATÁLOGO)
  // ========================================================================

  {
    id: "mijail-kalatozov",
    name: "Mijaíl Kalatózov",
    photo: mijailKalatozovPhoto,
    birthYear: 1903,
    deathYear: 1973,
    nationality: "Georgiano-Soviético",
    biography: "Mijaíl Konstantínovich Kalatózov fue un director soviético que dejó una huella indeleble en el cine cubano con 'Soy Cuba' (1964), una coproducción monumental conocida por su virtuosismo técnico y planos secuencia imposibles. Ganador de la Palma de Oro en Cannes por 'Cuando pasan las cigüeñas' (1957).",
    activeYears: "1928-1971",
    awards: [
      "Palma de Oro en Cannes",
      "Selección Oficial Cannes Classics (Restauración de Soy Cuba)"
    ]
  },
  {
    id: "orlando-rojas",
    name: "Orlando Rojas",
    photo: orlandoRojasPhoto,
    birthYear: 1950,
    nationality: "Cubano",
    biography: "Director cubano nacido en 1950. Su primer largometraje de ficción, 'Una novia para David' (1985), con guion de Senel Paz, es una comedia. El segundo, 'Papeles secundarios' (1989), sigue a una compañía de teatro de La Habana y sus rivalidades internas; se exhibió en el Festival de Sundance de 1991. Más tarde dirigió 'Las noches de Constantinopla' (2001) y 'Versos robados'.",
    activeYears: "1977-presente",
    awards: []
  },
  {
    id: "sergio-giral",
    name: "Sergio Giral",
    photo: sergioGiralPhoto,
    birthYear: 1937,
    deathYear: 2024,
    nationality: "Cubano-Estadounidense",
    biography: "Sergio Giral (2 de enero de 1937 — 12 de marzo de 2024) fue una figura fundamental del cine cubano y uno de los principales exponentes del cine afrocubano en América Latina. Nacido en La Habana de padre cubano y madre norteamericana, entre 1953 y 1959 estudió en Estados Unidos, donde también estudió pintura en el Art Students League de Nueva York. Regresó a Cuba tras el triunfo de la Revolución y en 1962 fue invitado por el fotógrafo Néstor Almendros a trabajar en el ICAIC, donde se convirtió en uno de sus miembros fundadores. Dirigió más de 16 películas, nueve de ellas documentales. Su obra más celebrada es la trilogía sobre la esclavitud en Cuba en el siglo XIX: El otro Francisco (1974), Rancheador (1976) y Maluala (1979) — una contribución única al cine latinoamericano sobre las raíces africanas de la cultura cubana. El otro Francisco ganó el Diploma al Mejor Actor en el Festival de Moscú. María Antonia (1990), su última película cubana, fue una de las más taquilleras de la isla. En 1991 regresó definitivamente a Estados Unidos, donde continuó filmando. Falleció en Miami el 12 de marzo de 2024 a los 87 años, siendo considerado un precursor mundial en la representación de la cultura y la historia afrocubana en el cine.",
    activeYears: "1962-2010",
    awards: [
      "Diploma al Mejor Actor — IX Festival Internacional de Cine de Moscú, por El otro Francisco (1975)",
      "Premio Coral — Festival Internacional del Nuevo Cine Latinoamericano, por Maluala (1979)",
      "Premio de Actuación Femenina — Festival Internacional del Nuevo Cine Latinoamericano, por María Antonia (1990)"
    ]
  },
  {
    id: "rogelio-paris",
    name: "Rogelio París",
    photo: rogelioParisPhoto,
    birthYear: 1936,
    deathYear: 2016,
    nationality: "Cubano",
    biography: "Rogelio Alfonso París Ramírez (6 de enero de 1936 — 28 de marzo de 2016) fue un cineasta, guionista y pedagogo cubano cuya obra abarca más de cincuenta años de la historia del cine y la televisión de la isla. Graduado en Derecho por la Universidad de La Habana, en 1959 comenzó como director y guionista de programas dramáticos en la televisión cubana. Fue director artístico de la delegación cubana en el Festival Mundial de la Juventud de Helsinki (1962) y director general artístico del Festival Mundial de la Juventud de Sofía. En 1964 se incorporó al ICAIC y debutó como documentalista con Nosotros, la música, un retrato extraordinario de la música popular cubana. Dirigió más de veinte documentales y cinco largometrajes de ficción, con dos ejes temáticos principales: la música cubana y las misiones militares de Cuba en África. Sus dos obras de ficción más celebradas forman un díptico épico sobre Angola: Caravana (1990), muy bien recibida por el público cubano, y Kangamba (2008), resultado de catorce años de búsqueda de una estética propia para retratar al hombre en situaciones límite. Fue Profesor Titular de la Facultad de Cine, Radio y Televisión del Instituto Superior de Arte, y en 2009 recibió la categoría especial de Profesor de Mérito. Falleció en La Habana el 28 de marzo de 2016 a los 80 años.",
    activeYears: "1964-2010",
    awards: [
      "Mención de Realización — Festival Internacional del Nuevo Cine Latinoamericano",
      "Categoría especial de Profesor de Mérito — Instituto Superior de Arte (2009)"
    ]
  },
  {
    id: "arturo-sotto",
    name: "Arturo Sotto",
    photo: arturoSottoPhoto,
    birthYear: 1967,
    nationality: "Cubano",
    biography: "Director y guionista cubano nacido en La Habana en 1967. Estudió Artes Escénicas en el Instituto Superior de Arte y cine en la EICTV. Tras el cortometraje 'Talco para lo negro' (1992), dirigió los largometrajes 'Pon tu pensamiento en mí' (1995), 'Amor vertical' (1997), comedia que fue la candidata de Cuba al Óscar, 'La noche de los inocentes' (2007), 'Boccaccerías habaneras' (2013) y 'Nido de mantis' (2018). También realizó el documental 'Breton es un bebé' (2008).",
    activeYears: "1992-presente",
    awards: []
  },
  {
    id: "manuel-herrera",
    name: "Manuel Herrera",
    photo: manuelHerreraPhoto,
    birthYear: 1942,
    nationality: "Cubano",
    biography: "Manuel Herrera Reyes nació el 14 de octubre de 1942 en Santa Clara. De adolescente organizó un cine club en su instituto y rodó varios filmes experimentales. En 1960, cuando se creó el ICAIC, se mudó solo a La Habana y se incorporó al instituto, trabajando primero en la revista Cine Cubano y luego como asistente de dirección de Tomás Gutiérrez Alea en Las doce sillas (1962). Fue uno de los miembros fundadores del ICAIC y a lo largo de seis décadas compaginó su labor como director con la docencia — fue Jefe de Cátedra en la EICTV de San Antonio de los Baños — y la gestión cultural, siendo Director de la Cinemateca de Cuba de 2007 a 2013 y Presidente de la Federación de Cine Clubes de Cuba. Su filmografía abarca documentales y largometrajes de ficción, destacando el biopic Capablanca (1986) sobre el legendario ajedrecista cubano, y Zafiros, locura azul (1997), uno de los mayores éxitos de taquilla del cine cubano, que reconstruye la historia del mítico quinteto habanero de los años 60. En 2022 recibió el Premio Nacional de Cine por la obra de la vida. Está casado con la actriz Eslinda Núñez, también Premio Nacional de Cine.",
    activeYears: "1965-presente",
    awards: [
      "Premio de la Unión de Escritores de la URSS — Festival Internacional de Cine de Taskent, por No hay sábado sin sol (1979)",
      "Premio El Mégano de la Federación Nacional de Cine Clubes — XIX Festival Internacional del Nuevo Cine Latinoamericano, por Zafiros, locura azul (1997)",
      "Premios Caracol — por Zafiros, locura azul (1998)",
      "Premio Nacional de Cine de Cuba (2022)",
      "Premio Maestro de Juventudes (2024)"
    ]
  },
  {
    id: "juan-carlos-cremata",
    name: "Juan Carlos Cremata",
    photo: juanCarlosCremataPhoto,
    birthYear: 1961,
    nationality: "Cubano",
    biography: "Juan Carlos Cremata Malberti nació el 18 de noviembre de 1961 en el Vedado, La Habana, hijo de la coreógrafa y directora Iraida Malberti. Se graduó de Teatrología y Dramaturgia en el ISA en 1986 y luego de la primera generación de la Escuela Internacional de Cine y TV de San Antonio de los Baños en 1990. Su cortometraje de graduación Oscuros rinocerontes enjaulados (1990) ganó el Gran Premio Eisenstein en Alemania y fue adquirido por el MoMA de Nueva York. En 1996 recibió la prestigiosa Beca Guggenheim. Debutó en el largometraje con Nada (2001), presentada en la Quincena de Realizadores de Cannes, nominada al Goya y al Ariel, y ganadora del Premio Coral de Ópera Prima en La Habana. Su siguiente película, Viva Cuba (2005), codirigida con su madre, ganó más de 42 premios internacionales y fue el primer filme cubano en obtener el Grand Prix Écrans Juniors en el Festival de Cannes. Continuó con El premio flaco (2008) y Chamaco (2010), película polémica sobre la prostitución masculina en La Habana. Es también destacado director de teatro, con obras como El malentendido de Camus.",
    activeYears: "1990-2015",
    awards: [
      "Gran Premio Eisenstein — Festival Internacional de Cine de Wilhelmshaven, Alemania, por Oscuros rinocerontes enjaulados (1992)",
      "Archivado en el MoMA de Nueva York — Oscuros rinocerontes enjaulados (1996)",
      "Beca Guggenheim — Fundación John Simon Guggenheim (1996)",
      "Premio Coral de Ópera Prima — Festival Internacional del Nuevo Cine Latinoamericano, por Nada (2001)",
      "Premio Caracol a la Mejor Dirección — UNEAC, por Nada (2002)",
      "Nominación Premio Goya a la Mejor Película Extranjera de Habla Hispana — por Nada",
      "Nominación Premio Ariel — por Nada",
      "Grand Prix Écrans Juniors — Festival Internacional de Cine de Cannes, por Viva Cuba (2005)"
    ]
  },
  {
    id: "enrique-colina",
    name: "Enrique Colina",
    photo: enriqueColinaPhoto,
    birthYear: 1944,
    deathYear: 2020,
    nationality: "Cubano",
    biography: "Crítico y cineasta cubano (La Habana, 1944-2020). Desde 1968 trabajó como crítico en el centro de información del ICAIC y durante unos treinta años presentó el programa de televisión '24 por segundo', con el que se dio a conocer entre el público. Como documentalista se caracterizó por un tono irónico al retratar la vida cotidiana, en títulos como 'Estética', 'Vecinos' (1985), 'Más vale tarde... que nunca' (1987), 'Chapucerías' (1988), 'Jau', 'El unicornio' y 'La vaca de mármol'. Su único largometraje de ficción fue la comedia 'Entre ciclones' (2003). Murió en La Habana en octubre de 2020, a los 76 años.",
    activeYears: "1970-2020",
    awards: []
  },
  {
    id: "humberto-padron",
    name: "Humberto Padrón",
    photo: humbertoPadronPhoto,
    birthYear: 1967,
    nationality: "Cubano",
    biography: "Director cubano nacido en 1967 y graduado en el Instituto Superior de Arte. Tras los documentales 'Y todavía el sueño' (1999) y 'Los zapaticos me aprietan' (2000), rodó 'Video de familia' (2001), un mediometraje de ficción de 47 minutos grabado en cinco planos sin cortes: una familia habanera graba un vídeo para el hijo que emigró a Miami en balsa. La crítica cubana la eligió mejor película nacional de 2001. Su primer largometraje, 'Frutas en el café' (2005), se estrenó en el Festival de Gibara. Desde 2010 trabaja como productor para cadenas de televisión de Estados Unidos.",
    activeYears: "1995-presente",
    awards: []
  },
  {
    id: "alexis-valdes",
    name: "Alexis Valdés",
    photo: alexisValdesPhoto,
    birthYear: 1963,
    nationality: "Cubano",
    biography: "Actor, humorista y director cubano nacido en La Habana en 1963. Ingeniero de formación, empezó en la televisión cubana en 1981 con la serie 'Los pequeños fugitivos' y trabajó en televisión, radio y teatro en Cuba hasta los años noventa. En España fue conocido como monologuista en 'El club de la comedia' y por la serie 'Casi perfectos'. Escribió, dirigió y protagonizó 'Un rey en La Habana' (2005), su primera película como director. Desde 2005 trabaja en Miami, donde ha presentado programas como 'Seguro que yes' y 'Esta noche tu night'.",
    activeYears: "1985-presente",
    awards: []
  },
  {
    id: "benito-zambrano",
    name: "Benito Zambrano",
    photo: benitoZambranoPhoto,
    birthYear: 1965,
    nationality: "Español",
    biography: "Director y guionista español nacido en Lebrija (Sevilla) en 1965. Estudió arte dramático y se graduó en la Escuela Internacional de Cine y Televisión de San Antonio de los Baños (EICTV). Su primer largometraje, 'Solas' (1999), se presentó en la sección Panorama de la Berlinale y obtuvo cinco premios Goya. Rodó en La Habana 'Habana Blues' (2005), sobre dos músicos de la escena alternativa de la ciudad, que se estrenó en la sección Un Certain Regard de Cannes. Después ha dirigido 'La voz dormida' (2011), 'Intemperie' (2019), 'Pan de limón con semillas de amapola' (2021) y 'El salto' (2023).",
    activeYears: "1999-presente",
    awards: ["Goya a la Mejor Dirección Novel, por Solas (2000)", "Goya al Mejor Guion Original, por Solas (2000)"]
  },
  {
    id: "alejandro-brugues",
    name: "Alejandro Brugués",
    photo: alejandroBruguesPhoto,
    birthYear: 1976,
    nationality: "Cubano-Argentino",
    biography: "Director y guionista nacido en Buenos Aires en 1976 y formado en Cuba, donde estudió en la EICTV. Debutó en el largometraje con 'Personal Belongings' (2006), sobre un joven que espera una salida del país. Su segunda película, 'Juan de los Muertos' (2011), una comedia de zombis ambientada en La Habana, ganó el Goya a la Mejor Película Iberoamericana. Después ha trabajado sobre todo en el cine de terror en Estados Unidos, con segmentos en 'The ABCs of Death 2' (2014), 'Nightmare Cinema' (2018) y 'Satanic Hispanics' (2022), el largometraje 'The Inheritance' (2024) y episodios de la serie 'From Dusk till Dawn'.",
    activeYears: "2005-presente",
    awards: ["Goya a la Mejor Película Iberoamericana, por Juan de los Muertos (2012)"]
  },
  {
    id: "ian-padron",
    name: "Ian Padrón",
    photo: ianPadronPhoto,
    birthYear: 1976,
    nationality: "Cubano",
    biography: "Director cubano nacido en 1976, hijo mayor del dibujante y cineasta Juan Padrón, creador de Elpidio Valdés. De niño llegó a firmar algunos guiones de historietas de Elpidio Valdés para la revista Zunzún. Su documental 'Fuera de liga', sobre el equipo de béisbol Industriales, estuvo cinco años sin poder exhibirse. Con 'Habanastation' (2011), la historia de dos niños de La Habana de entornos sociales muy distintos, logró una amplia acogida del público. También ha dirigido videoclips para Los Van Van, Buena Fe y Vocal Sampling. Vive en Estados Unidos desde mediados de la década de 2010.",
    activeYears: "2000-presente",
    awards: []
  },
  {
    id: "alejandro-gil",
    name: "Alejandro Gil",
    photo: alejandroGilPhoto,
    birthYear: 1958,
    nationality: "Cubano",
    biography: "Director cubano procedente del periodismo y la televisión, donde realizó, entre otros trabajos, la serie 'Historia del arte militar en Cuba' junto a Eusebio Leal. En el cine dirigió 'La pared', 'La emboscada' y 'Extravíos' (2011). 'Inocencia' (2018), con guion de Amílcar Salatti, reconstruye el fusilamiento de ocho estudiantes de medicina en La Habana en 1871 a partir del testimonio de Fermín Valdés Domínguez; en el Festival de La Habana de 2018 ganó el Premio del Público y recibió una mención especial del jurado de ficción.",
    activeYears: "1984-presente",
    awards: ["Premio del Público del Festival de La Habana, por Inocencia (2018)"]
  },
  {
    id: "jorge-luis-sanchez",
    name: "Jorge Luis Sánchez",
    photo: jorgeLuisSanchezPhoto,
    birthYear: 1960,
    deathYear: 2025,
    nationality: "Cubano",
    biography: "Director cubano (La Habana, 1960-2025). Graduado en Pedagogía, empezó a filmar como aficionado y participó en la fundación de la Federación Nacional de Cine Clubes. Entró en el ICAIC en 1981 como asistente de cámara y de dirección, y en 1990 y 1991 trabajó con Santiago Álvarez en el Noticiero ICAIC Latinoamericano. Dirigió los documentales 'Buscando a Casal' y 'El Fanguito' (ambos de 1990), y en 2006 estrenó su primer largometraje de ficción, 'El Benny', sobre el músico Benny Moré, con gran éxito de público. Después rodó el musical 'Irremediablemente juntos' (2012) y 'Cuba libre' (2015). Fue profesor en el ICAIC y en la EICTV. Murió en La Habana en enero de 2025.",
    activeYears: "1981-presente",
    awards: []
  },
  {
    id: "pavel-giroud",
    name: "Pavel Giroud",
    photo: pavelGiroudPhoto,
    nationality: "Cubano",
    biography: "Director y guionista cubano, graduado en el Instituto Superior de Diseño. Tras varios cortometrajes, dirigió uno de los tres episodios de '3 veces 2' (2004), junto a Esteban Insausti y Lester Hamlet. Su primer largometraje en solitario fue 'La edad de la peseta' (2006), y después rodó 'Omertà' (2008) y 'El acompañante' (2015), candidata de Cuba al Óscar. Su documental 'El caso Padilla' (2022), sobre la autocrítica pública del poeta Heberto Padilla en 1971, ganó el Premio Platino al mejor documental. Vive en España.",
    activeYears: "2004-presente",
    awards: ["Premio Platino al Mejor Documental, por El caso Padilla (2023)"]
  },
  {
    id: "lester-hamlet",
    name: "Lester Hamlet",
    photo: lesterHamletPhoto,
    birthYear: 1971,
    nationality: "Cubano",
    biography: "Lester Hamlet Vieira nació el 5 de febrero de 1971 en La Habana. Se graduó de Dirección Teatral en la Escuela de Instructores de Arte en 1991 y luego se especializó en Dirección de Cine en la FAMCA del Instituto Superior de Arte, ampliando su formación con estudios de Montaje, Dirección de Arte y Guion en la EICTV de San Antonio de los Baños. Su obra abarca videoclips, documentales y largometrajes de ficción. Codirigió el tríptico Tres veces dos (2004) junto a Pavel Giroud y Esteban Insausti, que ganó el Premio Zénith de Plata a la Mejor Ópera Prima en el Festival de Montreal. Debutó en solitario con Casa Vieja (2010), adaptación del clásico teatral de Abelardo Estorino, que ganó el Premio del Público y la Mención del Jurado en el Festival de La Habana. Al año siguiente estrenó Fábula (2011), que obtuvo el Tercer Premio Coral a la Mejor Película de Ficción y el Premio El Mégano de la Federación de Cine Clubes. Fue director del Festival Internacional de Cine Pobre de Gibara. Ha ganado en varias ocasiones los Premios Caracol de la UNEAC. Actualmente reside en Estados Unidos.",
    activeYears: "1995-presente",
    awards: [
      "Premio Zénith de Plata a la Mejor Ópera Prima — Festival Mundial de Cine de Montreal, por Tres veces dos (2004)",
      "Premios Caracol a la Mejor Banda Sonora, Mejor Edición, Mejor Fotografía y Mejor Dirección de Arte — UNEAC, por Tres veces dos (2004)",
      "Premio del Público — Festival Internacional del Nuevo Cine Latinoamericano, por Casa Vieja (2010)",
      "Mención del Jurado — Festival Internacional del Nuevo Cine Latinoamericano, por Casa Vieja (2010)",
      "Tercer Premio Coral al Mejor Largometraje de Ficción — Festival Internacional del Nuevo Cine Latinoamericano, por Fábula (2011)",
      "Premio El Mégano — Federación Nacional de Cine Clubes, por Fábula (2011)"
    ]
  },
  {
    id: "esteban-insausti",
    name: "Esteban Insausti",
    photo: estebanInsaustiPhoto,
    birthYear: 1971,
    nationality: "Cubano",
    biography: "Director y guionista cubano nacido en La Habana en 1971. Estudió en la Facultad de Arte de los Medios Audiovisuales del Instituto Superior de Arte y en la EICTV. Se dio a conocer con los cortometrajes 'Las manos y el ángel' y 'Existen', y en 2004 dirigió uno de los tres episodios de '3 veces 2', junto a Pavel Giroud y Lester Hamlet. Su primer largometraje en solitario, 'Larga distancia' (2010), se estrenó en el Lincoln Center de Nueva York y se presentó en el Festival de La Habana. En 2018 estrenó 'Club de jazz', rodada en blanco y negro y formada por tres historias en torno a la envidia.",
    activeYears: "2004-presente",
    awards: []
  },
  {
    id: "leon-ichaso",
    name: "Leon Ichaso",
    photo: leonIchasoPhoto,
    birthYear: 1948,
    deathYear: 2023,
    nationality: "Cubano-Americano",
    biography: "Director y guionista nacido en La Habana en 1948 y fallecido en Santa Monica (California) en 2023. Salió de Cuba en su adolescencia, primero a México y después a Estados Unidos, donde se instaló en Nueva York. Su primer largometraje, 'El Súper' (1979), codirigido con Orlando Jiménez Leal, retrata la vida de un exiliado cubano que trabaja como portero en Manhattan. 'Azúcar amarga' (1996) sigue a un joven comunista que se desencanta de la Cuba de los años noventa. Dirigió también 'Crossover Dreams' (1985), 'Piñero' (2001) y 'El cantante' (2006), y trabajó durante décadas en la televisión estadounidense, en series como 'Miami Vice' y 'Queen of the South'.",
    activeYears: "1979-2015",
    awards: []
  },
  {
    id: "julian-schnabel",
    name: "Julian Schnabel",
    photo: julianSchnabelPhoto,
    birthYear: 1951,
    nationality: "Estadounidense",
    biography: "Pintor y cineasta estadounidense nacido en Nueva York en 1951. Se dio a conocer en los años ochenta como pintor, con sus cuadros sobre platos de cerámica rotos, y debutó en el cine con 'Basquiat' (1996). 'Antes de que anochezca' (2000) adapta las memorias del escritor cubano Reinaldo Arenas, interpretado por Javier Bardem, que obtuvo la Copa Volpi al mejor actor en Venecia. Después dirigió 'La escafandra y la mariposa' (2007), por la que ganó el premio a la mejor dirección en Cannes, 'Miral' (2010) y 'Van Gogh, a las puertas de la eternidad' (2018).",
    activeYears: "1996-presente",
    awards: ["Gran Premio del Jurado del Festival de Venecia, por Antes de que anochezca (2000)", "Premio a la Mejor Dirección del Festival de Cannes, por La escafandra y la mariposa (2007)"]
  },
  {
    id: "luis-felipe-bernaza",
    name: "Luis Felipe Bernaza",
    photo: luisFelipeBernazaPhoto,
    birthYear: 1940,
    deathYear: 2001,
    nationality: "Cubano",
    biography: "Documentalista, director y escritor cubano (Santiago de Cuba, 1940-Estados Unidos, 2001). Entró en el ICAIC en 1961 y estudió dirección de cine en Moscú. Hizo la mayor parte de su obra en el documental, con títulos sobre deporte, música y costumbres como '¿De dónde son los cantantes?', 'Juantorena', 'El piropo' y 'Pedro cero por ciento'. En la ficción dirigió dos comedias, 'De tal Pedro, tal astilla' (1985) y 'Vals de La Habana Vieja' (1989). También publicó novelas. En 1996 se instaló en Estados Unidos.",
    activeYears: "1960-2001",
    awards: []
  },
  {
    id: "valeria-sarmiento",
    name: "Valeria Sarmiento",
    photo: valeriaSarmientoPhoto,
    birthYear: 1948,
    nationality: "Chilena",
    biography: "Directora y montadora chilena nacida en Valparaíso en 1948. Casada desde 1969 con el cineasta Raúl Ruiz, de quien fue montadora habitual, se exilió con él en París tras el golpe de Estado de 1973. Debutó con el documental 'Un sueño como de colores' (1972) y ganó atención internacional con 'El hombre cuando es hombre' (1982), un documental sobre el machismo en Costa Rica. En Cuba rodó el melodrama 'Rosa la china' (2002).",
    activeYears: "1970-presente",
    awards: []
  },
  {
    id: "jorge-dyszel",
    name: "Jorge Dyszel",
    photo: jorgeDyszelPhoto,
    birthYear: 1950, 
    nationality: "Argentino",
    biography: "Director, guionista y productor argentino. Se formó como contador público en la Universidad de Buenos Aires, donde se graduó en 1980, y se especializó en ingeniería financiera, profesión que compaginó con la producción de teatro, cortometrajes y series de televisión desde 1989. Debutó en la dirección con el largometraje ...Al fin, el mar (2003), coproducción entre Argentina y Cuba que coescribió con Audry Gutiérrez Alea y que rodó en Buenos Aires, Miami, Nueva York y La Habana, sobre un inversor de Wall Street que viaja a La Habana en busca de sus raíces. La película forma parte del catálogo de CineCuba.",
    activeYears: "1980-presente",
    awards: []
  },
  {
    id: "virgen-tabares",
    name: "Virgen Tabares",
    photo: virgenTabaresPhoto,
    birthYear: 1965, 
    nationality: "Cubana",
    biography: "Directora de televisión y cine. Se destacó enormemente por sus teleplays como 'Dos en busca de una', que abordaban con realismo, humor y sensibilidad los agudos problemas de vivienda y convivencia en la sociedad cubana.",
    activeYears: "1990-presente",
    awards: ["Premios Caracol de la UNEAC"],
    // Una sola fuente (ENDAC) para su filmografía: fuera de Google hasta tener una segunda.
    noindex: true
  },
  {
    id: "charlie-medina",
    name: "Charlie Medina",
    photo: charlieMedinaPhoto,
    birthYear: 1960, 
    nationality: "Cubano",
    biography: "Director cubano nacido en 1960. Se formó como actor en el Instituto Superior de Arte y desarrolló la mayor parte de su carrera en la televisión como director y productor. Su primer largometraje para cine, 'Penumbras' (2012), es un drama en blanco y negro rodado en unos veinte días, con Omar Franco, Ysmercy Salomón y Tomás Cao en el reparto; compitió en el Festival de La Habana y obtuvo premios de interpretación y fotografía en el primer Festival Internacional de Cine de Puerto Rico (2013). Está casado con la directora Magda González Grau.",
    activeYears: "1990-presente",
    awards: []
  },
  {
    id: "mariano-barroso",
    name: "Mariano Barroso",
    photo: marianoBarrosoPhoto,
    birthYear: 1959,
    nationality: "Español",
    biography: "Director, guionista y productor español nacido en Barcelona en 1959. Estudió dirección de cine en el American Film Institute y en el Sundance Institute. Debutó con Mi hermano del alma (1993), que le valió el Goya a la mejor dirección novel, y dirigió después Éxtasis (1995), Los lobos de Washington (1999) y Todas las mujeres (2013), con la que ganó el Goya al mejor guion adaptado. Entre 2018 y 2022 presidió la Academia de las Artes y las Ciencias Cinematográficas de España. En el catálogo de CineCuba figura Hormigas en la boca (2005), thriller rodado en La Habana y ambientado en los últimos días de la dictadura de Batista.",
    activeYears: "1990-presente",
    awards: ["Goya a la Mejor Dirección Novel, por Mi hermano del alma (1994)", "Goya al Mejor Guion Adaptado, por Todas las mujeres (2014)"]
  },
  {
    id: "manuel-gutierrez-aragon",
    name: "Manuel Gutiérrez Aragón",
    photo: manuelGutierrezAragonPhoto,
    birthYear: 1942,
    nationality: "Español",
    biography: "Director, guionista y novelista español nacido en Torrelavega en 1942, una de las figuras principales del cine español de la Transición. Con Camada negra (1977) obtuvo el Oso de Plata a la mejor dirección en Berlín, y con La mitad del cielo (1986) la Concha de Oro del Festival de San Sebastián. Entre sus películas están también Sonámbulos, El corazón del bosque, Demonios en el jardín, Cosas que dejé en La Habana (1997) y Una rosa de Francia (2006), rodada en Cuba con Ana de Armas, que forma parte del catálogo de CineCuba. En 2005 recibió el Premio Nacional de Cinematografía y, ya retirado del cine, el Premio Herralde de novela por La vida antes de marzo.",
    activeYears: "1970-2010",
    awards: ["Oso de Plata a la Mejor Dirección — Festival de Berlín, por Camada negra (1977)", "Concha de Oro — Festival de San Sebastián, por La mitad del cielo (1986)", "Premio Nacional de Cinematografía de España (2005)"]
  },
  {
    id: "rebeca-chavez",
    name: "Rebeca Chávez",
    photo: rebecaChavezPhoto,
    birthYear: 1946,
    nationality: "Cubana",
    biography: "Cineasta cubana nacida en 1946. Durante las décadas de 1970 y 1980 trabajó sobre todo en el documental, con obras centradas en la historia y la vida social de Cuba. Su primer largometraje de ficción, 'Ciudad en rojo' (2008), está ambientado en Santiago de Cuba a finales de los años cincuenta y sigue a un grupo de jóvenes que conspiran contra la dictadura de Batista; la película conserva el interés por la reconstrucción histórica que había marcado su etapa documental.",
    activeYears: "1970-presente",
    awards: []
  },
  {
    id: "angelo-rizzo",
    name: "Angelo Rizzo",
    photo: angeloRizzoPhoto,
    birthYear: 1957,
    nationality: "Italiano",
    biography: "Director y guionista italiano de documentales y reportajes, con varios trabajos rodados en Cuba. Dirigió y escribió Cuando la verdad despierta, documental filmado en La Habana entre 2005 y 2006 que reconstruye el atentado con bomba en un hotel habanero en el que murió el italiano Fabio Di Celmo y la detención de sus autores, con escenas rodadas también en Washington, Guatemala y El Salvador. En el catálogo de CineCuba figuran Cuando la verdad despierta y El soñador (2004).",
    activeYears: "1990-presente",
    awards: []
  },
  {
    id: "vladimir-cruz",
    name: "Vladimir Cruz",
    photo: vladimirCruzPhoto,
    birthYear: 1965,
    nationality: "Cubano",
    biography: "Actor y director cubano nacido en Placetas en 1965. Se graduó en Artes Escénicas en el Instituto Superior de Arte en 1988 y alcanzó notoriedad con el papel de David en 'Fresa y chocolate' (1993), de Tomás Gutiérrez Alea y Juan Carlos Tabío. Ha desarrollado una larga carrera como actor en Cuba y España. Debutó en la dirección con 'Afinidades' (2010), codirigida con Jorge Perugorría, su compañero de reparto en 'Fresa y chocolate', un drama sobre dos parejas que pasan un fin de semana juntas.",
    activeYears: "1990-presente",
    awards: []
  },
  {
    id: "jorge-perugorria",
    name: "Jorge Perugorría",
    photo: jorgePerugorriaPhoto,
    birthYear: 1965,
    nationality: "Cubano",
    biography: "Actor y director cubano nacido en El Wajay (La Habana) en 1965, conocido como «Pichi». Empezó en el teatro en 1984 y en 1992 participó en la fundación de Teatro El Público. Su interpretación de Diego en 'Fresa y chocolate' (1993) le dio proyección internacional, y desde entonces ha intervenido en más de sesenta películas, entre ellas 'Lista de espera', 'Amor vertical' y 'Che'. Como director ha firmado 'Afinidades' (2010), junto a Vladimir Cruz, 'Se vende' (2012), 'Amor crónico' y 'Fátima o el parque de la Fraternidad'. En 2024 recibió el Premio Nacional de Cine de Cuba.",
    activeYears: "1990-presente",
    awards: ["Premio Nacional de Cine de Cuba (2024)"]
  },
  {
    id: "jorge-molina",
    name: "Jorge Molina",
    photo: jorgeMolinaPhoto,
    birthYear: 1966,
    nationality: "Cubano",
    biography: "Jorge Molina Enríquez (Palma Soriano, Santiago de Cuba, 5 de febrero de 1966) es uno de los cineastas más atípicos y de culto del cine cubano, además de actor. Estudió cine en la Unión Soviética y se graduó en la Escuela Internacional de Cine y Televisión de San Antonio de los Baños (EICTV), donde su película de tesis, Molina's Culpa, ganó un Premio Coral y fue a la vez denunciada por una organización católica por su supuesto contenido antirreligioso. Su cine, siempre de bajo presupuesto, irreverente y provocador, mezcla horror, sexo y violencia con un ecléctico universo de referencias que va de Juan Orol y Jesús Franco a Billy Wilder y Orson Welles. Debutó en el largometraje con Molina's Ferozz (2010), una versión sangrienta de Caperucita Roja que concursó en la categoría de ópera prima del 32.º Festival de La Habana y se reestrenó en 2024 en la Cineteca de Madrid. Entre sus cortos están Molina's Test, Molina's Mofo, Molina's Borealis (2013), Molina's Rebecca (2016) y Molina's Margarita (2018). Enseña dirección en el Instituto Superior de Arte.",
    activeYears: "1990-presente",
    awards: ["Premio Coral — por Molina's Culpa (película de tesis, EICTV)", "Mención Especial en festivales de cine fantástico"]
  },
  {
    id: "eduardo-moya",
    name: "Eduardo Moya",
    photo: eduardoMoyaPhoto,
    nationality: "Cubano",
    biography: "Director cubano. Dirigió la serie de televisión Algo más que soñar (1985), de nueve capítulos, producida por los Estudios de Cine y Televisión de las Fuerzas Armadas Revolucionarias (MINFAR), y la película Sumbe, producida por Audiovisuales ICAIC, que narra la defensa de la ciudad angolana de Sumbe por un grupo de colaboradores civiles cubanos.",
    activeYears: "1985-2011",
    awards: []
  },
  {
    id: "eduardo-del-llano",
    name: "Eduardo del Llano",
    photo: eduardoDelLlanoPhoto,
    birthYear: 1962,
    nationality: "Cubano",
    biography: "Escritor, guionista y director cubano nacido en Moscú en 1962. Se licenció en Historia del Arte en la Universidad de La Habana, donde fue profesor, y en 1982 fundó el grupo humorístico NOS-Y-OTROS. Como guionista coescribió con Daniel Díaz Torres Alicia en el pueblo de Maravillas (1991) y trabajó con Fernando Pérez en La vida es silbar y Madrigal. Desde 2004 dirigió la serie de cortometrajes satíricos protagonizados por Nicanor O'Donnell, iniciada con Monte Rouge, y firmó los largometrajes Vinci, sobre una supuesta visita de Leonardo da Vinci a Cuba, y Omega 3, considerada la primera película cubana de ciencia ficción. Como novelista recibió en 2018 el Premio Alejo Carpentier por El enemigo. En el catálogo de CineCuba figura Vinci.",
    activeYears: "1990-presente",
    awards: ["Premio Coral (como guionista)"]
  },
  {
    id: "tomas-piard",
    name: "Tomás Piard",
    photo: tomasPiardPhoto,
    birthYear: 1948,
    deathYear: 2019,
    nationality: "Cubano",
    biography: "Director, guionista y profesor cubano nacido en La Habana en 1948 y fallecido en la misma ciudad en 2019. Empezó en el cine aficionado en los años setenta, y su película Ecos (1987), rodada en 16 mm y sin diálogos, se considera el primer largometraje de ficción del cine aficionado cubano. Trabajó durante años en la televisión y desarrolló una obra de autor muy personal, marcada por la literatura cubana: El viajero inmóvil (2008), basada en Paradiso de José Lezama Lima, Si vas a comer, espera por Virgilio (2013), sobre Virgilio Piñera, y La ciudad (2015), su última película. Recibió premios de la UNEAC y del Festival de La Habana. Si vas a comer, espera por Virgilio forma parte del catálogo de CineCuba.",
    activeYears: "1970-2019",
    awards: ["Premios Caracol — UNEAC"]
  },
  {
    id: "roberto-fandino",
    name: "Roberto Fandiño",
    photo: robertoFandinoPhoto,
    birthYear: 1929,
    deathYear: 2009,
    nationality: "Cubano",
    biography: "Cineasta cubano nacido en Matanzas el 28 de septiembre de 1929. Se licenció en Filosofía y Letras por la Universidad de La Habana, fue profesor de Arte Dramático y Escenografía y empezó en el cine como ilustrador de animación comercial. A partir de 1960 trabajó como coordinador de producción y como director de documentales, entre ellos Ganaremos la paz (1961), Primero de Mayo socialista (1962), Tiempos de pioneros (1962), Gente de Moscú (1963) y María Cervantes (1968), además del cortometraje Alfredo va a la playa (1963). Su primer largometraje de ficción fue la comedia El bautizo, rodada en 1967 y estrenada en 1968. Después trabajó en España, donde dirigió para televisión y cine títulos como La mentira (1975), La espuela (1976), María, la santa (1977) y La antorcha (1979), y firmó el montaje de varias películas, entre ellas Manuela (1976), El buscón (1979) y Mi amigo el vagabundo (1984). Murió en Miami (Estados Unidos) el 26 de julio de 2009.",
    activeYears: "1960-1986",
    awards: []
  },
  {
    id: "eduardo-manet",
    name: "Eduardo Manet",
    photo: eduardoManetPhoto,
    birthYear: 1930,
    nationality: "Cubano (residente en Francia)",
    biography: "Escritor, dramaturgo y cineasta cubano nacido en Santiago de Cuba el 19 de junio de 1930. Vivió en París e Italia en los años cincuenta y en 1960 regresó a Cuba, donde dirigió el Conjunto Dramático Nacional del Teatro Nacional. Dirigió El huésped (1966). Se instaló en París en 1968 y desde entonces escribe sobre todo en francés. Es autor de novelas y obras de teatro traducidas a más de veinte idiomas, como Les Nonnes (1969), L'île du lézard vert (1992), Rhapsodie cubaine (1996), D'amour et d'exil (1999) y Mes années Cuba (2004).",
    activeYears: "1960-presente",
    awards: ["Premio Goncourt des lycéens (1992)"]
  },
  {
    id: "marilyn-solaya",
    name: "Marilyn Solaya",
    photo: marilynSolayaPhoto,
    birthYear: 1970,
    nationality: "Cubana",
    biography: "Directora, actriz, guionista y productora cubana, nacida en 1970. Debutó como actriz en 1993 en Fresa y chocolate, película que, según ha contado, marcó su vida. Dirigió Show Room (1996), Alegrías (1999), Hasta que la muerte nos separe (2001), Mírame mi amor (2002) y Retamar (2004), y el documental En el cuerpo equivocado (2010), premiado y polémico, sobre la diversidad de género. Su primer largometraje de ficción, Vestido de novia (2014), tardó cerca de diez años en llegar a la pantalla: cuenta la historia de dos mujeres trans en la Cuba de 1994 y de un matrimonio que debe afrontar la identidad de ella. Fue un éxito en Cuba, ganó el Premio Popularidad del Festival de La Habana de 2014 y Naciones Unidas en Cuba concedió a su directora el Premio Únete por su compromiso con la igualdad y la no violencia de género. En 2019 dirigió En busca de un espacio.",
    activeYears: "1993-presente",
    awards: ["Premio Únete del Sistema de las Naciones Unidas en Cuba (2015)", "Premio Popularidad del Festival de La Habana por Vestido de novia (2014)"]
  },
  {
    id: "steven-soderbergh",
    name: "Steven Soderbergh",
    photo: stevenSoderberghPhoto,
    birthYear: 1963,
    nationality: "Estadounidense",
    biography: "Director, guionista, productor y director de fotografía estadounidense, nacido en Atlanta en 1963. Con Sexo, mentiras y cintas de vídeo (1989) ganó la Palma de Oro de Cannes siendo muy joven y se convirtió en una figura central del cine independiente estadounidense. Después alternó proyectos de gran estudio, como la trilogía de Ocean's, con películas más personales y experimentales. Ganó el Óscar a la mejor dirección por Traffic (2000). Che, estrenada en 2008 en dos partes, El argentino y La guerrilla, es su retrato del Che Guevara, con Benicio del Toro en el papel protagonista, que obtuvo por él el premio a la mejor interpretación masculina en Cannes; rodada en español, repasa la campaña de la Revolución Cubana y la aventura boliviana. En el catálogo de CineCuba figuran las dos partes.",
    activeYears: "1989-presente",
    awards: ["Palma de Oro del Festival de Cannes por Sexo, mentiras y cintas de vídeo (1989)", "Óscar a la mejor dirección por Traffic (2000)"]
  },
  {
    id: "laurent-cantet",
    name: "Laurent Cantet",
    photo: laurentCantetPhoto,
    birthYear: 1961,
    deathYear: 2024,
    nationality: "Francés",
    biography: "Director y guionista francés, nacido en Melle en 1961 y fallecido en París en 2024. Su cine, de mirada social y humanista, ganó la Palma de Oro de Cannes en 2008 con Entre los muros (La clase). Ambientó en Cuba dos de sus trabajos: dirigió el episodio La fuente del colectivo 7 días en La Habana (2012) y Regreso a Ítaca (2014), con guion suyo y de Leonardo Padura a partir de un episodio de la novela La novela de mi vida, en la que cinco amigos se reúnen en una azotea de La Habana tras años de exilio y desencanto. En CineCuba figuran estas dos obras.",
    activeYears: "1994-2021",
    awards: ["Palma de Oro del Festival de Cannes por Entre los muros (2008)", "Premio Venice Days del Festival de Venecia por Regreso a Ítaca (2014)"]
  },
  {
    id: "jesus-diaz",
    name: "Jesús Díaz",
    photo: jesusDiazPhoto,
    birthYear: 1941,
    deathYear: 2002,
    nationality: "Cubano",
    biography: "Jesús Díaz (La Habana, 1941 — Madrid, 2 de mayo de 2002) fue un escritor y cineasta cubano. Su primer libro, Los años duros (1966), obtuvo el Premio Casa de las Américas. En el cine trabajó en el ICAIC como documentalista y guionista: entre sus documentales figuran La sexta parte del mundo (1977, en codirección), Cincuenta y cinco hermanos (1978) y En tierra de Sandino (1978), y fue autor del guion de Clandestinos (1987), la ópera prima de Fernando Pérez. Dirigió dos largometrajes de ficción: Polvo rojo (1982), ambientada en la planta de níquel de Moa, y Lejanía (1985). Como narrador publicó, entre otras obras, Las iniciales de la tierra (1987), Las palabras perdidas (1992) y La piel y la máscara (1996). En los años noventa dejó Cuba y se instaló en España, donde en 1996 fundó la revista Encuentro de la cultura cubana, que publicó textos de autores cubanos del exilio.",
    activeYears: "1966-2002",
    awards: ["Premio Casa de las Américas por Los años duros (1966)"]
  },
  {
    id: "jose-massip",
    name: "José Massip",
    photo: joseMassipPhoto,
    birthYear: 1926,
    deathYear: 2014,
    nationality: "Cubano",
    biography: "José Massip (La Habana, 1926 — 2014) fue cineasta y ensayista, una de las figuras fundadoras del cine cubano posterior a 1959. Estudió Filosofía y Letras en la Universidad de La Habana y Sociología en Harvard, y fue uno de los fundadores del ICAIC. En 1955 participó con Julio García Espinosa, Tomás Gutiérrez Alea y Alfredo Guevara en El Mégano, documental considerado un antecedente del cine de la Revolución. Buena parte de su obra mira a la historia y a la figura de José Martí, como el documental Los tiempos del joven Martí (1960), premiado en el Festival de Leipzig en 1961, y el largometraje Páginas del diario de José Martí (1971). Dirigió también La decisión (1964), Baraguá (1986), película histórica sobre la Protesta de Baraguá, y la serie En silencio ha tenido que ser (1979). En 2012 recibió el Premio Nacional de Cine.",
    awards: ["Premio Nacional de Cine de Cuba (2012)"]
  },
  {
    id: "carlos-lechuga",
    name: "Carlos Lechuga",
    photo: carlosLechugaPhoto,
    birthYear: 1983,
    nationality: "Cubano",
    biography: "Director y guionista cubano nacido en La Habana en 1983. Estudió en el Instituto Superior de Arte de La Habana y se especializó en guion en la Escuela Internacional de Cine y Televisión de San Antonio de los Baños. Su primer largometraje, Melaza (2012), ganó la Biznaga de Plata en el Festival de Málaga; después dirigió Santa y Andrés (2016) y Vicenta B (2022), ambas estrenadas en el Festival de Toronto. Entre sus cortometrajes están Cuca y el pollo y Los bañistas. Ha escrito además los guiones de películas como Club Habana (2010), El Edén perdido (2007) y Penumbras (2012).",
    awards: ["Biznaga de Plata, Festival de Málaga (2013) — Melaza", "Premio SGAE de Guion Julio Alejandro (2014)"]
  },
  {
    id: "iciar-bollain",
    name: "Icíar Bollaín",
    birthYear: 1967,
    nationality: "Española",
    biography: "Directora, guionista y actriz española nacida en Madrid en 1967. Debutó de adolescente como actriz en El sur (1983), de Víctor Erice, y pasó después a la dirección con Hola, ¿estás sola? (1995) y Flores de otro mundo (1999). Con Te doy mis ojos (2003) obtuvo siete premios Goya, entre ellos los de mejor dirección y mejor guion original. Dirigió después También la lluvia (2010) y Yuli (2018), que forma parte del catálogo de CineCuba.",
    awards: ["Goya a la Mejor Dirección — Academia de las Artes y las Ciencias Cinematográficas de España, por Te doy mis ojos"]
  },
  {
    id: "julio-medem",
    name: "Julio Medem",
    birthYear: 1958,
    nationality: "Español",
    biography: "Director español nacido en San Sebastián en 1958. Licenciado en Medicina, empezó rodando cortometrajes en super 8 y debutó en el largometraje con Vacas (1992), a la que siguieron La ardilla roja (1993), Tierra (1996), Los amantes del círculo polar (1998) y Lucía y el sexo (2001). En el catálogo de CineCuba figura su participación en la película colectiva 7 días en La Habana (2012).",
    awards: []
  },
  {
    id: "gaspar-noe",
    name: "Gaspar Noé",
    birthYear: 1963,
    nationality: "Argentino-Francés",
    biography: "Director argentino-francés nacido en Buenos Aires en 1963. Hijo del pintor Luis Felipe Noé, vive y trabaja en Francia desde la adolescencia. Entre sus películas están Seul contre tous, Irréversible, Enter the Void, Love, Climax, Lux Æterna y Vortex. En el catálogo de CineCuba figura su participación en la película colectiva 7 días en La Habana (2012).",
    awards: []
  },
  {
    id: "pablo-trapero",
    name: "Pablo Trapero",
    birthYear: 1971,
    nationality: "Argentino",
    biography: "Director argentino nacido en San Justo (provincia de Buenos Aires) en 1971. Debutó con Mundo grúa (1999) y firmó después El bonaerense, Leonera, Carancho y El clan (2015), por la que recibió el León de Plata a la mejor dirección en el Festival de Venecia. En el catálogo de CineCuba figura su participación en la película colectiva 7 días en La Habana (2012).",
    awards: ["León de Plata a la Mejor Dirección — Festival de Venecia, por El clan (2015)"]
  },
  {
    id: "elia-suleiman",
    name: "Elia Suleiman",
    birthYear: 1960,
    nationality: "Palestino",
    biography: "Director palestino nacido en Nazaret en 1960. Vivió en Nueva York entre 1981 y 1993; después se instaló en Jerusalén y trabajó en el Departamento de Cine y Medios de la Universidad de Birzeit. Dirigió Intervención divina (2002), que obtuvo el Premio del Jurado y el Premio FIPRESCI en Cannes, El tiempo que queda (2009) e It Must Be Heaven (2019). En el catálogo de CineCuba figura su participación en 7 días en La Habana (2012).",
    awards: ["Premio del Jurado — Festival de Cannes, por Intervención divina (2002)", "Premio FIPRESCI — Festival de Cannes, por Intervención divina (2002)"]
  },
  {
    id: "bigas-luna",
    name: "Bigas Luna",
    birthYear: 1946,
    deathYear: 2013,
    nationality: "Español",
    biography: "Director, diseñador industrial y de interiores español, nacido en Barcelona en 1946 y fallecido en 2013. En 1969 fundó con Carlos Riart el Estudio Gris, antes de dedicarse al cine. Con Jamón, jamón (1992), que obtuvo el León de Plata en Venecia, dio protagonismo a Javier Bardem y Penélope Cruz. En el catálogo de CineCuba figura Bámbola (1996).",
    awards: ["León de Plata — Festival de Venecia, por Jamón, jamón (1992)"]
  },
  {
    id: "fernando-colomo",
    name: "Fernando Colomo",
    birthYear: 1946,
    nationality: "Español",
    biography: "Director español nacido en Madrid en 1946. Arquitecto de formación, estudió en la Escuela Oficial de Cine e impulsó la comedia madrileña con títulos como Tigres de papel (1977). En el catálogo de CineCuba figura Cuarteto de La Habana (1999).",
    awards: []
  },
  {
    id: "paddy-breathnach",
    name: "Paddy Breathnach",
    birthYear: 1964,
    nationality: "Irlandés",
    biography: "Director irlandés nacido en Dublín en 1964. Empezó con documentales de naturaleza y firmó después Ailsa (1994), I Went Down (1997), Viva (2015) y Rosie (2018). Viva, ambientada en La Habana, forma parte del catálogo de CineCuba.",
    awards: ["Premio al Mejor Nuevo Director — Festival de San Sebastián, por I Went Down (1997)", "IFTA a la Mejor Dirección, por Rosie (2020)"]
  },
  {
    id: "fausto-canel",
    name: "Fausto Canel",
    birthYear: 1939,
    nationality: "Cubano",
    biography: "Director y escritor cubano nacido en La Habana en 1939. Fue crítico de cine en el periódico Revolución y estuvo vinculado al ICAIC desde su fundación, primero como asistente de dirección y después como realizador de cortometrajes documentales. Su primer largometraje, Desarraigo, recibió el Premio Especial del Jurado en el Festival de San Sebastián de 1965. Dirigió después Papeles son papeles (1966), comedia que forma parte del catálogo de CineCuba. En 1968 dejó Cuba y se instaló en París, donde realizó documentales para la televisión francesa; más tarde se estableció en Miami. Es autor de la novela Ni tiempo para pedir auxilio y del libro de memorias Sin pedir permiso.",
    awards: ["Premio Especial del Jurado — Festival de San Sebastián, por Desarraigo (1965)"]
  },
  {
    id: "miguel-torres",
    name: "Miguel Torres",
    nationality: "Cubano",
    biography: "Cineasta, crítico y profesor cubano. Empezó a trabajar en el cine en 1962 y en 1965 amplió estudios en Francia e Italia con una beca de la Unesco. Entre 1972 y 1977 dirigió buena parte de las ediciones del Noticiero ICAIC Latinoamericano, del que fue subdirector. Entre sus documentales destacan Introducción a Chile (1972) y Crónica de una infamia (1982), y en el cine de ficción dirigió Una casa colonial (1984), adaptación de la obra teatral de Nicolás Dorr que forma parte del catálogo de CineCuba. En sus últimos años dirigió la productora de documentales Octavio Cortázar de la UNEAC y escribió en Cubadebate.",
    awards: []
  },
  {
    id: "jorge-fuentes",
    name: "Jorge Fuentes",
    nationality: "Cubano",
    biography: "Director, guionista y escritor cubano nacido en La Habana. Trabajó como periodista en Radio Rebelde antes de llegar en 1971 a los Estudios Cinematográficos y de Televisión de las FAR, donde pasó unos veinte años. Allí dirigió la serie La gran rebelión (1982) y Cabinda (1988), sobre la guerra de Angola, que forma parte del catálogo de CineCuba. Más tarde realizó documentales sobre América Latina, como Volveré y seré millones (2009), sobre Evo Morales, y Ñancahuazú, sobre la guerrilla del Che en Bolivia. Ha sido profesor en la EICTV de San Antonio de los Baños, en la Facultad de Arte de los Medios de Comunicación Audiovisual y en el Instituto Superior de Arte.",
    awards: []
  },
  {
    id: "patricia-ramos",
    name: "Patricia Ramos",
    nationality: "Cubana",
    biography: "Directora y guionista cubana. Estudió flauta en el Conservatorio Guillermo Tomás, se licenció en la Universidad de La Habana y se graduó como guionista en la Escuela Internacional de Cine y Televisión de San Antonio de los Baños. Dirigió los cortometrajes NaNa (2004) y El patio de mi casa (2007), y el documental Ampárame, sobre música y religiosidad en Cuba. Su primer largometraje, El techo (2016), se presentó en el Festival Internacional del Nuevo Cine Latinoamericano de La Habana y forma parte del catálogo de CineCuba. Después dirigió Una noche con los Rolling Stones.",
    awards: []
  },
  {
    id: "magda-gonzalez-grau",
    name: "Magda González Grau",
    nationality: "Cubana",
    biography: "Directora, guionista y profesora cubana. Filóloga de formación, estudió en la Facultad de Artes y Letras de la Universidad de La Habana y entró en la televisión cubana en el departamento de subtitulado. Ha desarrollado casi toda su obra en televisión, con telefilmes y series como Calendario, y dirigió durante años la redacción de dramatizados de la Televisión Cubana. También ha sido vicepresidenta de la UNEAC y profesora de la Facultad de Arte de los Medios de Comunicación Audiovisual. Su primer largometraje de ficción, ¿Por qué lloran mis amigas? (2018), se estrenó en el cine Chaplin de La Habana y forma parte del catálogo de CineCuba.",
    awards: []
  },
  {
    id: "fina-torres",
    name: "Fina Torres",
    birthYear: 1951,
    nationality: "Venezolana",
    biography: "Directora y guionista venezolana nacida en Caracas en 1951. Trabajó como fotoperiodista, estudió diseño y comunicación social, y en 1974 se trasladó a París para estudiar cine en el IDHEC. Su primer largometraje, Oriana (1985), ganó la Cámara de Oro en el Festival de Cannes. Dirigió después Mecánicas celestes, Woman on Top (2000), presentada en la sección Un Certain Regard de Cannes, y Liz en septiembre (2014). En el catálogo de CineCuba figura Habana Eva (2010), comedia rodada en La Habana.",
    awards: ["Cámara de Oro — Festival de Cannes, por Oriana (1985)"]
  },
  {
    id: "abel-ponce",
    name: "Abel Ponce",
    nationality: "Cubano",
    biography: "Director de televisión cubano, considerado uno de los maestros del medio en la isla. Empezó en 1959 como camarógrafo y fue de los fundadores del actual Instituto Cubano de Radio y Televisión; en los años setenta pasó a dirigir programas. Durante catorce años estuvo al frente de Día y Noche, el espacio policíaco de la televisión cubana, y dirigió también Rosas a crédito, Vacaciones peligrosas y Cuando bajen las estrellas. Con José Andrés Torres dirigió las miniseries Su propia guerra (1990) y Su propia guerra 2 (1991), que forman parte del catálogo de CineCuba.",
    awards: []
  },
  {
    id: "alejandro-moya-iskander",
    name: "Alejandro Moya (Iskánder)",
    nationality: "Cubano",
    biography: "Realizador, guionista y poeta cubano, conocido como Iskánder. Hijo del director de televisión Eduardo Moya, trabajó en televisión y vídeo antes de dar el salto al largometraje. Escribió y dirigió Mañana (2006), una producción de muy bajo presupuesto con apoyo del ICAIC que se presentó en el Festival Internacional del Nuevo Cine Latinoamericano de La Habana de 2006 y forma parte del catálogo de CineCuba.",
    awards: []
  },
  {
    id: "felix-viscarret",
    name: "Félix Viscarret",
    nationality: "Español",
    biography: "Director y guionista español nacido en Pamplona. Estudió dirección de cine en la William Paterson University de Nueva Jersey y empezó con cortometrajes como Dreamers (1999) y Canciones de invierno (2004). Su primer largometraje, Bajo las estrellas (2007), adaptación de una novela de Fernando Aramburu, ganó la Biznaga de Oro a la mejor película y la Biznaga de Plata a la mejor dirección en el Festival de Málaga. Después dirigió Vientos de La Habana (2016), adaptación de una novela de Leonardo Padura protagonizada por el inspector Mario Conde, que forma parte del catálogo de CineCuba. También ha dirigido la serie Patria (2020) y las películas No mires a los ojos (2022) y Una vida no tan simple (2023).",
    awards: ["Biznaga de Plata a la Mejor Dirección — Festival de Málaga, por Bajo las estrellas (2007)"]
  },
  {
    id: "benicio-del-toro",
    name: "Benicio del Toro",
    birthYear: 1967,
    nationality: "Puertorriqueño",
    biography: "Actor y director puertorriqueño nacido en San Juan en 1967. Se dio a conocer con Sospechosos habituales (1995) y ganó el Óscar al mejor actor de reparto por Traffic (2000). Por su interpretación de Ernesto Guevara en Che (2008), de Steven Soderbergh, recibió el premio al mejor actor en el Festival de Cannes. Como director firmó el episodio El Yuma de la película colectiva 7 días en La Habana (2012), presentada en la sección Un Certain Regard de Cannes y que forma parte del catálogo de CineCuba.",
    awards: ["Óscar al Mejor Actor de Reparto, por Traffic (2001)", "Premio al Mejor Actor — Festival de Cannes, por Che (2008)"]
  },
  {
    id: "carlos-marcovich",
    name: "Carlos Marcovich",
    birthYear: 1963,
    nationality: "Argentino-Mexicano",
    biography: "Director, director de fotografía y montador nacido en Buenos Aires en 1963 y afincado en México desde 1976, país cuya nacionalidad adoptó. Estudió cine en el Centro Universitario de Estudios Cinematográficos de la UNAM y fue director de fotografía de películas como Ciudad de ciegos (1991) y Desiertos mares. Dirigió videoclips musicales, entre ellos Tonto corazón, de Benny Ibarra, origen de su primer largometraje, el documental ¿Quién diablos es Juliette? (1997), rodado en La Habana y México, que ganó el Ariel a la mejor ópera prima y forma parte del catálogo de CineCuba. Después dirigió Cuatro labios (2006) y La otra familia (2010).",
    awards: ["Ariel a la Mejor Ópera Prima — Academia Mexicana de Artes y Ciencias Cinematográficas, por ¿Quién diablos es Juliette? (1998)"]
  },
  {
    id: "alberto-lecchi",
    name: "Alberto Lecchi",
    birthYear: 1954,
    nationality: "Argentino",
    biography: "Director y guionista argentino nacido en 1954. Antes de dirigir trabajó como ayudante de dirección en más de cincuenta películas, con cineastas como Adolfo Aristarain, María Luisa Bemberg, Héctor Olivera y Fernando Ayala. Debutó en el largometraje con Perdido por perdido (1993) y dirigió después El dedo en la llaga (1996), Secretos compartidos (1998), Operación Fangio (1999), Apariencias (2000) y Una estrella y dos cafés (2006), entre otras. En televisión dirigió la serie Epitafios. En el catálogo de CineCuba figura Operación Fangio, sobre el secuestro del piloto Juan Manuel Fangio en La Habana en 1958.",
    awards: []
  },
  {
    id: "alvaro-curiel",
    name: "Álvaro Curiel",
    nationality: "Mexicano",
    biography: "Director y guionista mexicano. Estudió dirección en el Centro de Capacitación Cinematográfica de Ciudad de México y dramaturgia en el Centro Cultural Ricardo Rojas de Buenos Aires. Tras trabajar como ayudante de dirección y dirigir el cortometraje Si un instante (2003), debutó en el largometraje con Acorazado (2010), comedia sobre un sindicalista veracruzano que intenta llegar en balsa a Florida y acaba en Cuba, que forma parte del catálogo de CineCuba. Ha dirigido además series de televisión y la película Querido Carlos.",
    awards: []
  },
  {
    id: "laura-cazador",
    name: "Laura Cazador",
    nationality: "Suiza",
    biography: "Directora y guionista suiza nacida en Ginebra, que estudió cine en La Habana. Dirigió Lucía 21 (2013) y, junto a Fernando Pérez, codirigió y coescribió Insumisas (2018), sobre Enriqueta Faber, la cirujana suiza que a comienzos del siglo XIX ejerció en Cuba haciéndose pasar por hombre; la película forma parte del catálogo de CineCuba. Después codirigió con Amanda Cortés Autour du feu (2024), premiada en las Jornadas de Soleura.",
    awards: []
  },
  {
    id: "luis-oliveros",
    name: "Luis Oliveros",
    nationality: "Español",
    biography: "Director y guionista español. Debutó en el largometraje con Pata negra (2001), coproducción entre España y Cuba que coescribió con José María Sacristán y Manuel Pérez, sobre un empresario enviado a la isla para montar una granja de cerdos que acaba atrapado en un mundo de violencia y narcotráfico; la película forma parte del catálogo de CineCuba. Años después dirigió El jugador de ajedrez (2017) y La barrera (2020).",
    awards: []
  },
  {
    id: "francisco-rodriguez",
    name: "Francisco Rodríguez",
    nationality: "Español",
    biography: "Director y productor español. Dirigió, coprodujo con Miguel Ángel Derqui y protagonizó 90 millas, drama sobre una familia cubana que abandona la isla en una embarcación casera para cruzar el estrecho de Florida, que forma parte del catálogo de CineCuba.",
    awards: []
  },
  {
    id: "manuel-estudillo",
    name: "Manuel Estudillo",
    nationality: "Español",
    biography: "Director y guionista español de cine y televisión, con más de una veintena de películas, telefilmes y series. Dirigió El Edén perdido (2007), telefilme producido por Antena 3 con el ICAIC y escrito por Carlos Lechuga, que compitió en la primera edición del Festival de Televisión de Málaga y forma parte del catálogo de CineCuba.",
    awards: []
  },
  {
    id: "yosmani-acosta-martinez",
    name: "Yosmani Acosta Martínez",
    nationality: "Cubano",
    biography: "Director cubano nacido en Camagüey. Su primer largometraje de ficción, Pablo, se rodó en Camagüey en 2011, con música del dúo Buena Fe, y se presentó fuera de concurso en el Festival Internacional del Nuevo Cine Latinoamericano de La Habana de 2012. En 2013 la película ganó en el Festival Internacional de Cine de Nueva York los premios a la mejor dirección y al mejor actor de reparto, para Omar Franco. Pablo forma parte del catálogo de CineCuba.",
    awards: ["Mejor Dirección — Festival Internacional de Cine de Nueva York, por Pablo (2013)"]
  },
  {
    id: "blanca-rosa-blanco",
    name: "Blanca Rosa Blanco",
    birthYear: 1972,
    nationality: "Cubana",
    biography: "Actriz, guionista y directora cubana nacida en 1972. Estudió en la Facultad de Artes Escénicas del Instituto Superior de Arte, donde después fue profesora de actuación. Durante una década fue la mayor Mónica en la serie policíaca Tras la huella, uno de los papeles más populares de la televisión cubana, y trabajó en cine desde Kleines Tropicana, de Daniel Díaz Torres. Debutó como directora con El regreso (2018), que coescribió y codirigió con Alberto Luberta Martínez y que también protagoniza; la película forma parte del catálogo de CineCuba. En 2023 presentó el documental Retorno, sobre la emigración entre Cuba y Canarias.",
    awards: []
  },
  {
    id: "alberto-luberta-martinez",
    name: "Alberto Luberta Martínez",
    nationality: "Cubano",
    biography: "Director y guionista cubano de televisión, conocido como Albertico Luberta. Ha dirigido series como Lucha contra bandidos y El derecho de soñar, y codirigió la telenovela Ojo de agua (2025). Con Blanca Rosa Blanco escribió y dirigió El regreso (2018), policíaco ambientado en Matanzas que forma parte del catálogo de CineCuba.",
    awards: []
  },
  {
    id: "jonal-cosculluela",
    name: "Jonal Cosculluela",
    birthYear: 1977,
    deathYear: 2024,
    nationality: "Cubano",
    biography: "Director, montador y sonidista cubano nacido en La Habana en 1977. Empezó en la televisión cubana, donde entre 1999 y 2009 trabajó como sonidista y montador en series y documentales, y en 2010 se graduó en la Facultad de Arte de los Medios de Comunicación Audiovisual del Instituto Superior de Arte. Desde entonces dirigió series y telefilmes para la Televisión Cubana y producciones independientes. Su primer largometraje, Esteban (2016), sobre un niño que quiere estudiar piano, ganó el Premio del Jurado y el del Público en el Festival de Cine Iberoamericano de Huelva y los premios UNICEF y Vigía en el Festival de La Habana; forma parte del catálogo de CineCuba. Después codirigió con Maritza Ceballos el documental Volverán los abrazos. Murió en La Habana en 2024, a los 47 años.",
    awards: ["Premio del Jurado — Festival de Cine Iberoamericano de Huelva, por Esteban (2016)", "Premio del Público — Festival de Cine Iberoamericano de Huelva, por Esteban (2016)", "Premio Caracol a la Ópera Prima — UNEAC, por Esteban"]
  },
  {
    id: "alfredo-ureta",
    name: "Alfredo Ureta",
    nationality: "Cubano",
    biography: "Director y camarógrafo cubano. Se formó en el oficio como ayudante de cámara y después como camarógrafo, y dirigió videoclips musicales como ¿Quién fue?, de la cantante Haila. Su primer largometraje, La mirada (2010), road movie sobre un emigrante que vuelve a Cuba para la boda de su hermana, forma parte del catálogo de CineCuba. Después dirigió La guarida del topo (2011).",
    awards: []
  },
  {
    id: "santiago-alvarez",
    name: "Santiago Álvarez",
    photo: santiagoAlvarezPhoto,
    birthYear: 1919,
    deathYear: 1998,
    nationality: "Cubano",
    seoDescription: "Biografía y filmografía de Santiago Álvarez, documentalista cubano y director del Noticiero ICAIC Latinoamericano: Now, Hanoi, martes 13 y 79 primaveras.",
    biography: "Santiago Álvarez (8 de marzo de 1919 — La Habana, 20 de mayo de 1998) fue uno de los principales documentalistas cubanos. Estudió en Estados Unidos y en 1959 formó parte del grupo fundador del ICAIC. Desde 1960 dirigió el Noticiero ICAIC Latinoamericano, el informativo semanal de cine cuyos fondos la UNESCO inscribió después en el registro Memoria del Mundo. Trabajaba con material ajeno, como fotografías, recortes, fragmentos de películas y dibujos, y lo unía con un montaje rápido apoyado en la música. Con ese método hizo Now (1965), sobre la discriminación racial en Estados Unidos, que suele citarse como precursor del videoclip; Hanoi, martes 13 (1967), rodado en Vietnam; L.B.J. (1968); y 79 primaveras (1969), dedicado a Ho Chi Minh. En 1983 dirigió el largometraje de ficción Los refugiados de la Cueva del Muerto. El festival de documentales de Santiago de Cuba lleva su nombre.",
    filmography: [
      { title: "Ciclón", year: 1963 },
      { title: "Now", year: 1965 },
      { title: "Cerro Pelado", year: 1966 },
      { title: "Hanoi, martes 13", year: 1967 },
      { title: "L.B.J.", year: 1968 },
      { title: "79 primaveras", year: 1969 },
      { title: "El sueño del pongo", year: 1970 },
      { title: "De América soy hijo... y a ella me debo", year: 1972 },
      { title: "Y el cielo fue tomado por asalto", year: 1973 },
      { title: "El tigre saltó y mató, pero morirá... morirá...", year: 1973 },
      { title: "Abril de Vietnam en el año del gato", year: 1975 },
      { title: "Mi hermano Fidel", year: 1977 },
      { title: "Los refugiados de la Cueva del Muerto", year: 1983 }
    ],
    awards: []
  },
  {
    id: "nicolas-guillen-landrian",
    name: "Nicolás Guillén Landrián",
    birthYear: 1938,
    deathYear: 2003,
    nationality: "Cubano",
    seoDescription: "Biografía y filmografía de Nicolás Guillén Landrián, documentalista cubano censurado en su época: Coffea arábiga, Ociel del Toa y En un barrio viejo.",
    biography: "Nicolás Guillén Landrián (Camagüey, 1938 — Miami, 23 de julio de 2003) fue documentalista y pintor, y sobrino del poeta Nicolás Guillén. Estudió Ciencias Sociales en la Universidad de La Habana y entró en el ICAIC en 1962, donde se formó con el documentalista Joris Ivens. En un barrio viejo (1963) fue premiado en el Festival de Cracovia. Después rodó en el oriente de Cuba Ociel del Toa (1965), Retornar a Baracoa (1966) y Reportaje (1966). Coffea arábiga (1968), un encargo del ICAIC sobre el plan cafetalero, mezcla rótulos, música y montaje experimental, y acabó prohibida. Buena parte de su obra fue censurada y él sufrió prisión, internamientos psiquiátricos y electrochoques. Salió del ICAIC a comienzos de los años setenta. En 1989 se exilió en Estados Unidos y vivió en Miami, donde pintó y codirigió su último documental, Inside Downtown (2001). Sus películas volvieron a verse décadas después, y Ernesto Daranas le dedicó el documental Landrián.",
    filmography: [
      { title: "En un barrio viejo", year: 1963 },
      { title: "Ociel del Toa", year: 1965 },
      { title: "Los del baile", year: 1965 },
      { title: "Retornar a Baracoa", year: 1966 },
      { title: "Reportaje", year: 1966 },
      { title: "Coffea arábiga", year: 1968 },
      { title: "Taller de Línea y 18", year: 1971 },
      { title: "Inside Downtown", year: 2001 }
    ],
    awards: ["Premio en el Festival de Cine de Cracovia, por En un barrio viejo"]
  },
  {
    id: "victor-casaus",
    name: "Víctor Casaus",
    nationality: "Cubano",
    biography: "Poeta, cineasta y promotor cultural cubano. Estudió Letras, fue uno de los fundadores de la revista El Caimán Barbudo y se ha dedicado también al género testimonial. En el ICAIC escribió guiones y dirigió una quincena de documentales y dos largometrajes de ficción, entre ellos Bajo presión (1989), sobre un obrero veterano que, tras un accidente laboral, se replantea lo que ha sacrificado por el trabajo; la película forma parte del catálogo de CineCuba. Desde hace más de dos décadas dirige el Centro Cultural Pablo de la Torriente Brau, en La Habana.",
    awards: []
  }
];

// === FUNCIONES DE BÚSQUEDA ===

export const getDirectorById = (id: string): Director | undefined => {
  return directors.find((director) => director.id === id);
};

export const getDirectorByName = (name: string): Director | undefined => {
  if (!name) return undefined;
  // Búsqueda flexible: coincide si el nombre incluye la búsqueda o viceversa
  const normalizedSearch = name.toLowerCase().trim();
  return directors.find((director) => 
    director.name.toLowerCase().includes(normalizedSearch) || 
    normalizedSearch.includes(director.name.toLowerCase())
  );
};
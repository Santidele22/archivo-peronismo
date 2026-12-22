import { withBase } from '../utils/paths';

export interface PhilosophyBook {
  id: string;
  code: string;
  year: string;
  axis: string;
  title: string;
  origin: string;
  summary: string;
  concepts: { title: string; detail: string }[];
  quote: string;
  quoteSource: string;
  officialUrl: string;
  officialLabel: string;
}

export interface LocalVideoReel {
  id: string;
  title: string;
  year: string;
  src: string;
  poster: string;
  description: string;
  credit: string;
}

export interface DoctrineAudiovisual {
  id: string;
  year: string;
  title: string;
  repository: string;
  description: string;
  highlights: string[];
  url: string;
}

export interface DebatePosition {
  id: 'vigencia' | 'objeciones';
  label: string;
  attribution: string;
  summary: string;
  points: string[];
}

export interface DoctrineConcept {
  id: string;
  title: string;
  tag: string;
  definition: string;
  source: string;
  counterpoint: string;
}

export interface CuratedVideo {
  id: string;
  speaker: 'peron' | 'evita' | 'nestor' | 'cristina' | 'pigna';
  speakerLabel: string;
  year: string;
  title: string;
  repository: string;
  description: string;
  thumbnail: string;
  url: string;
  youtubeId?: string;
}

export interface LeaderDebate {
  id: string;
  leader: string;
  year: string;
  work: string;
  portrait: string;
  topic: string;
  question: string;
  thesis: string;
  counterpoint: string;
  source: string;
}

export interface DoctrineFlashcard {
  id: string;
  tag: string;
  year: string;
  quote: string;
  author: string;
  meaning: string;
  criticalNote: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  source: string;
}

export interface RecommendedReading {
  id: string;
  tag: string;
  title: string;
  author: string;
  focus: string;
  url: string;
}

export const PHILOSOPHY_BOOKS: PhilosophyBook[] = [
  {
    id: 'comunidad-organizada',
    code: '01 · 1949',
    year: '1949',
    axis: 'El por qué · Filosofía y humanismo',
    title: 'La Comunidad Organizada',
    origin: 'Conferencia de cierre del Primer Congreso Nacional de Filosofía (Mendoza, 9 de abril de 1949).',
    summary:
      'Perón formula el fundamento filosófico de la Tercera Posición: busca superar tanto el individualismo liberal extremo como el colectivismo totalitario mediante una sociedad solidaria.',
    concepts: [
      {
        title: 'Persona y comunidad',
        detail: 'Sostiene que el ser humano se realiza plenamente en comunidad, sin ser anulado por el Estado ni aislado por el mercado.',
      },
      {
        title: 'Crítica a ambos bloques',
        detail: 'Cuestiona al capitalismo individualista por desatender la justicia social y al colectivismo soviético por suprimir libertades.',
      },
      {
        title: 'Instituciones libres del pueblo',
        detail: 'Propone articular gremios, organizaciones sociales, familia y Estado en un equilibrio armónico.',
      },
    ],
    quote: '«Nuestra comunidad, a la que debemos aspirar, es aquella donde la libertad y la responsabilidad son causa y efecto.»',
    quoteSource: 'Juan D. Perón · La Comunidad Organizada (1949) · BCN / UNSAM',
    officialUrl: 'https://bcn.gob.ar/publicaciones',
    officialLabel: 'Catálogo BCN ↗',
  },
  {
    id: 'conduccion-politica',
    code: '02 · 1951',
    year: '1951',
    axis: 'El cómo · Estrategia y organización',
    title: 'Conducción Política',
    origin: 'Compilación de las clases dictadas por Perón en la Escuela Superior Peronista.',
    summary:
      'Manual práctico sobre táctica, estrategia y organización de movimientos de masas: distingue entre la conducción política y la mera administración burocrática.',
    concepts: [
      {
        title: 'Unidad de concepción y acción',
        detail: 'Plantea que una doctrina compartida permite actuar de forma coordinada sin caer en la improvisación.',
      },
      {
        title: 'Táctica y estrategia',
        detail: 'Diferencia los objetivos permanentes de largo plazo (estrategia) de las maniobras coyunturales (táctica).',
      },
      {
        title: 'Organización vence al tiempo',
        detail: 'Subraya la necesidad de formar cuadros con conocimiento de la realidad social y vínculo directo con la base.',
      },
    ],
    quote: '«La conducción política es un arte, y como todo arte tiene su teoría y su práctica.»',
    quoteSource: 'Juan D. Perón · Conducción Política (1951) · BCN',
    officialUrl: 'https://bcn.gob.ar/publicaciones',
    officialLabel: 'Catálogo BCN ↗',
  },
  {
    id: 'hora-de-los-pueblos',
    code: '03 · 1968',
    year: '1968',
    axis: 'La geopolítica · Continentalismo',
    title: 'La Hora de los Pueblos',
    origin: 'Libro redactado durante su exilio en Madrid (1968), reeditado por la Biblioteca del Congreso de la Nación.',
    summary:
      'Analiza el escenario de la Guerra Fría, la dependencia económica latinoamericana y la necesidad de integración regional frente a los centros de poder mundial.',
    concepts: [
      {
        title: 'Integración continental',
        detail: 'Sostiene que los países latinoamericanos solo pueden defender su soberanía actuando unidos en bloques regionales.',
      },
      {
        title: 'Tercer Mundo y liberación',
        detail: 'Ubica al proceso argentino dentro de los movimientos de descolonización y autonomía nacional de los años 60.',
      },
      {
        title: 'Soberanía tecnológica',
        detail: 'Advierte sobre el rol de la ciencia, el comercio exterior y la industrialización propia para evitar la dependencia.',
      },
    ],
    quote: '«El año 2000 nos encontrará unidos o dominados.»',
    quoteSource: 'Juan D. Perón · Síntesis geopolítica de su etapa de exilio · BCN',
    officialUrl: 'https://bcn.gob.ar/publicaciones',
    officialLabel: 'Catálogo BCN ↗',
  },
  {
    id: 'modelo-argentino',
    code: '04 · 1974',
    year: '1974',
    axis: 'El hacia dónde · Proyecto Nacional',
    title: 'Modelo Argentino para el Proyecto Nacional',
    origin: 'Documento presentado en 1974 ante el Congreso Nacional durante su tercera presidencia.',
    summary:
      'Considerado su testamento político: convoca a todos los sectores a acordar políticas de Estado sobre demografía, ciencia, ecología, economía y democracia social.',
    concepts: [
      {
        title: 'Democracia social',
        detail: 'Propone ampliar la participación institucional de trabajadores, empresarios y sectores científicos en las decisiones públicas.',
      },
      {
        title: 'Alerta ecológica temprana',
        detail: 'Retoma su mensaje ambiental de 1972 advirtiendo sobre la contaminación, el agotamiento de recursos y el cuidado del planeta.',
      },
      {
        title: 'Acuerdo nacional de largo plazo',
        detail: 'Plantea objetivos estratégicos que trasciendan a los gobiernos de turno y den estabilidad al desarrollo nacional.',
      },
    ],
    quote: '«Un país sin proyecto nacional es un barco sin timón expuesto a cualquier tempestad.»',
    quoteSource: 'Juan D. Perón · Modelo Argentino para el Proyecto Nacional (1974) · BCN / El Historiador',
    officialUrl: 'https://bcn.gob.ar/publicaciones',
    officialLabel: 'Catálogo BCN ↗',
  },
];

export const LOCAL_ARCHIVAL_REELS: LocalVideoReel[] = [
  {
    id: 'iame-1953',
    title: 'Presentación de vehículos nacionales IAME ante Perón',
    year: '1953',
    src: withBase('/videos/peron-archivo-1953.webm'),
    poster: withBase('/images/octubre-1945.jpg'),
    description:
      'Registro fílmico de época sobre el proyecto de industrialización estatal en Córdoba y la producción automotriz nacional.',
    credit: 'AGN · Wikimedia Commons (Dominio Público)',
  },
  {
    id: 'justicialista-1953',
    title: 'Perón conduciendo un automóvil INSTITEC Justicialista Sport',
    year: '1953',
    src: withBase('/videos/peron-justicialista-1953.webm'),
    poster: withBase('/images/juan-peron.jpg'),
    description:
      'Noticiario cinematográfico de 1953 que documenta el impulso al desarrollo industrial y técnico durante el Segundo Plan Quinquenal.',
    credit: 'AGN · Wikimedia Commons (Dominio Público)',
  },
];

export const DOCTRINE_AUDIOVISUALS: DoctrineAudiovisual[] = [
  {
    id: 'actualizacion-1971',
    year: '1971',
    title: 'Actualización política y doctrinaria para la toma del poder',
    repository: 'Archivo Histórico de RTA / Cine Liberación',
    description:
      'Histórica entrevista filmada en Madrid por Fernando "Pino" Solanas y Octavio Getino donde Perón explica la doctrina frente a cámara.',
    highlights: [
      'Parte 1: El justicialismo, la unidad y el movimiento nacional',
      'Parte 2: Conducción política y resistencia popular',
      'Parte 3: Trasvasamiento generacional y organización',
    ],
    url: 'https://www.archivorta.com.ar',
  },
  {
    id: 'congreso-filosofia-1949',
    year: '1949',
    title: 'Discurso de cierre en el Congreso de Filosofía (Mendoza)',
    repository: 'Biblioteca del Congreso / Archivo RTA',
    description:
      'Registro documental de la exposición que dio origen a «La Comunidad Organizada», base filosófica de la Tercera Posición.',
    highlights: [
      'Crítica filosófica al individualismo y al colectivismo',
      'Articulación entre libertad individual y justicia social',
    ],
    url: 'https://bcn.gob.ar',
  },
  {
    id: 'discursos-agn',
    year: '1946–1974',
    title: 'Discursos de Perón en Plaza de Mayo y el Congreso',
    repository: 'AGN Argentina (Canal Oficial)',
    description:
      'Piezas fílmicas digitalizadas y restauradas con la voz original de Perón exponiendo las Veinte Verdades, Planes Quinquenales y el Pacto Social.',
    highlights: [
      'Actos del 17 de Octubre y 1º de Mayo',
      'Mensajes sobre derechos laborales y desarrollo industrial',
    ],
    url: 'https://www.youtube.com/@AGNArgentina',
  },
];

export const CONTEMPORARY_DEBATE: DebatePosition[] = [
  {
    id: 'vigencia',
    label: 'Por qué se reivindica su vigencia',
    attribution: 'Lecturas justicialistas y análisis académicos (BCN / UNSAM)',
    summary:
      'Quienes defienden la actualidad de estos textos destacan que anticiparon debates del siglo XXI sobre trabajo, desigualdad, soberanía tecnológica y crisis ambiental.',
    points: [
      'La «Comunidad Organizada» ofrece un marco ético frente al individualismo extremo, la precarización laboral y la fragmentación social.',
      'El «Modelo Argentino» (1974) plantea acuerdos de Estado a largo plazo en ciencia, industria, energía y cuidado ecológico.',
      'La noción de integración continental de «La Hora de los Pueblos» anticipa la necesidad de bloques regionales ante la disputa geopolítica global.',
    ],
  },
  {
    id: 'objeciones',
    label: 'Objeciones filosóficas y políticas',
    attribution: 'Crítica liberal republicana y sociología política crítica',
    summary:
      'Sectores liberales, republicanos y de izquierda cuestionan aspectos estructurales de la doctrina formulada por Perón y su implementación histórica.',
    points: [
      'Crítica liberal: advierte rasgos corporativistas, verticalismo en la «Conducción Política» y subordinación del pluralismo institucional al liderazgo.',
      'Crítica económica: cuestiona que el rol expansivo del Estado y el cierre comercial derivaron en rigideces productivas y tensiones inflacionarias recurrentes.',
      'Crítica desde la izquierda: señala que la armonización entre capital y trabajo preserva las relaciones de propiedad capitalistas sin transformar la estructura de clases.',
    ],
  },
];

export const DOCTRINE_CONCEPTS: DoctrineConcept[] = [
  {
    id: 'tercera-posicion',
    title: 'Tercera Posición',
    tag: 'Doctrina · 1949',
    definition:
      'Planteada por Perón como una alternativa humanista frente al capitalismo individualista y al comunismo colectivista durante la Guerra Fría.',
    source: 'La Comunidad Organizada (1949)',
    counterpoint:
      'Críticos liberales e historiadores señalan que en la práctica osciló de manera pragmática según las necesidades geopolíticas y económicas de cada etapa.',
  },
  {
    id: 'comunidad-organizada',
    title: 'Comunidad Organizada',
    tag: 'Filosofía · 1949',
    definition:
      'Modelo social donde el individuo desarrolla su libertad en armonía con el interés colectivo a través de sindicatos, organizaciones intermedias y Estado.',
    source: 'Congreso Nacional de Filosofía (Mendoza, 1949)',
    counterpoint:
      'Sectores republicanos advierten que la representación corporativa de organizaciones intermedias puede tensionar la autonomía individual y el pluralismo partidario.',
  },
  {
    id: 'justicia-social',
    title: 'Justicia Social',
    tag: 'Bandera · 1945–1955',
    definition:
      'Principio que orienta la acción estatal hacia la redistribución del ingreso, la dignificación del trabajo, la seguridad social y la igualdad de oportunidades.',
    source: 'Veinte Verdades Peronistas (1950)',
    counterpoint:
      'Economistas críticos atribuyen a los esquemas distributivos expansivos riesgos de déficit fiscal, emisión monetaria y tensiones inflacionarias.',
  },
  {
    id: 'independencia-economica',
    title: 'Independencia Económica',
    tag: 'Bandera · 1946–1955',
    definition:
      'Capacidad nacional de decidir políticas industriales, financieras y comerciales sin subordinación a centros económicos o acreedores externos.',
    source: 'Planes Quinquenales / IAPI',
    counterpoint:
      'Analistas liberales cuestionan el cierre comercial y las estatizaciones por reducir la eficiencia productiva y desalentar la inversión privada.',
  },
  {
    id: 'soberania-politica',
    title: 'Soberanía Política',
    tag: 'Bandera · 1946–1974',
    definition:
      'Autodeterminación del Estado nacional en política exterior y en las decisiones estratégicas sobre recursos naturales e integración regional.',
    source: 'La Hora de los Pueblos (1968)',
    counterpoint:
      'Desde la izquierda se debate si la soberanía nacional sin ruptura con la propiedad privada alcanza para revertir la dependencia estructural.',
  },
  {
    id: 'trasvasamiento',
    title: 'Trasvasamiento Generacional',
    tag: 'Conducción · 1971',
    definition:
      'Idea formulada por Perón en el exilio para incorporar a las nuevas generaciones en la conducción política y renovar cuadros manteniendo la doctrina.',
    source: 'Actualización Política y Doctrinaria (1971)',
    counterpoint:
      'La historiografía de los años 70 documenta que el trasvasamiento derivó en fuertes conflictos entre la juventud radicalizada y el sindicalismo ortodoxo.',
  },
];

export const CURATED_VIDEOS: CuratedVideo[] = [
  {
    id: 'peron-actualizacion-1971',
    speaker: 'peron',
    speakerLabel: 'Juan D. Perón',
    year: '1971',
    title: 'Actualización política y doctrinaria para la toma del poder',
    repository: 'Archivo RTA / Cine Liberación',
    description:
      'Entrevista filmada en Madrid por Pino Solanas y Octavio Getino donde Perón explica en 3 partes la doctrina, la conducción y el trasvasamiento.',
    thumbnail: withBase('/images/peron-1973.png'),
    youtubeId: 'K5qj3y9D1EM',
    url: 'https://www.youtube.com/watch?v=K5qj3y9D1EM',
  },
  {
    id: 'peron-veinte-verdades',
    speaker: 'peron',
    speakerLabel: 'Juan D. Perón',
    year: '1946–1955',
    title: 'Discursos originales de Perón sobre trabajo y doctrina',
    repository: 'AGN Argentina / Registro histórico',
    description:
      'Registros fílmicos de archivo con discursos de Perón en Plaza de Mayo sobre trabajo, organización y contexto político.',
    thumbnail: withBase('/images/juan-peron.jpg'),
    youtubeId: 'OvqLY52ja-0',
    url: 'https://www.youtube.com/watch?v=OvqLY52ja-0',
  },
  {
    id: 'evita-voto-femenino',
    speaker: 'evita',
    speakerLabel: 'Eva Perón',
    year: '1947–1951',
    title: 'Eva Perón: voto femenino, justicia social y renunciamiento',
    repository: 'Archivo Prisma RTA / TV Pública',
    description:
      'Discursos históricos de Eva Perón conservados en Archivo Prisma sobre los derechos políticos de la mujer y el rol social del Estado.',
    thumbnail: withBase('/images/eva-peron.jpg'),
    youtubeId: 'i8ZvCVheBEE',
    url: 'https://www.youtube.com/watch?v=i8ZvCVheBEE',
  },
  {
    id: 'nestor-asuncion-2003',
    speaker: 'nestor',
    speakerLabel: 'Néstor Kirchner',
    year: '2003',
    title: 'Discurso de asunción ante la Asamblea Legislativa (25 de mayo de 2003)',
    repository: 'Archivo Prisma RTA',
    description:
      'Exposición programática tras la crisis de 2001 sobre el rol del Estado, el trabajo, los derechos humanos y la reconstrucción nacional.',
    thumbnail: withBase('/images/nestor-kirchner.jpg'),
    youtubeId: 'JI5F3kR8gPc',
    url: 'https://www.youtube.com/watch?v=JI5F3kR8gPc',
  },
  {
    id: 'nestor-onu-fmi',
    speaker: 'nestor',
    speakerLabel: 'Néstor Kirchner',
    year: '2003–2006',
    title: 'Intervenciones sobre desendeudamiento y modelo productivo',
    repository: 'Archivo Histórico RTA / TV Pública',
    description:
      'Registros audiovisuales sobre la negociación de la deuda externa, la cancelación al FMI y la reapertura de paritarias.',
    thumbnail: withBase('/images/plaza-de-mayo.jpg'),
    youtubeId: 'lyndoJNH-hM',
    url: 'https://www.youtube.com/watch?v=lyndoJNH-hM',
  },
  {
    id: 'cristina-bicentenario-ypf',
    speaker: 'cristina',
    speakerLabel: 'Cristina Fernández',
    year: '2010–2015',
    title: 'Discursos sobre soberanía energética (YPF), AUH y ampliación de derechos',
    repository: 'TV Pública / Archivo RTA',
    description:
      'Intervenciones institucionales explicando la recuperación de YPF, el sistema previsional público y las leyes de derechos civiles.',
    thumbnail: withBase('/images/cristina-kirchner.jpg'),
    youtubeId: '5tm0ikrq7Uk',
    url: 'https://www.youtube.com/watch?v=5tm0ikrq7Uk',
  },
  {
    id: 'pigna-ver-la-historia-1943-1955',
    speaker: 'pigna',
    speakerLabel: 'Felipe Pigna',
    year: '1943–1955',
    title: 'Ver la Historia: El Peronismo (1943–1955)',
    repository: 'Canal Encuentro / TV Pública',
    description:
      'Documental completo conducido por Felipe Pigna que explica de forma clara el origen del peronismo, el 17 de Octubre, Evita y el golpe de 1955.',
    thumbnail: withBase('/images/octubre-1945.jpg'),
    youtubeId: 'g4pZIU3eLos',
    url: 'https://www.youtube.com/watch?v=g4pZIU3eLos',
  },
  {
    id: 'pigna-ver-la-historia-1955-1966',
    speaker: 'pigna',
    speakerLabel: 'Felipe Pigna',
    year: '1955–1966',
    title: 'Ver la Historia: De la Resistencia Peronista al Golpe de Onganía',
    repository: 'Canal Encuentro / TV Pública',
    description:
      'Capítulo documental sobre la proscripción, el Decreto 4161, la Resistencia Peronista y los conflictos políticos posteriores a 1955.',
    thumbnail: withBase('/images/john-william-cooke.jpg'),
    youtubeId: 'n64fDZyy7dU',
    url: 'https://www.youtube.com/watch?v=n64fDZyy7dU',
  },
  {
    id: 'pigna-evita-mitos',
    speaker: 'pigna',
    speakerLabel: 'Felipe Pigna',
    year: '1945–1955',
    title: 'Felipe Pigna sobre Evita, los mitos del peronismo y el debate actual',
    repository: 'El Historiador / Entrevistas',
    description:
      'Charlas y análisis donde Pigna recorre la vida política de Eva Perón, el bombardeo de 1955 y los mitos históricos para nuevas generaciones.',
    thumbnail: withBase('/images/eva-y-juan.jpg'),
    youtubeId: 'wzRwL-YvMuw',
    url: 'https://www.youtube.com/watch?v=wzRwL-YvMuw',
  },
];

export const LEADER_DEBATES: LeaderDebate[] = [
  {
    id: 'peron-ecologia',
    leader: 'Juan Domingo Perón',
    year: '1972',
    work: 'Mensaje Ambiental a los Pueblos y Gobiernos del Mundo',
    portrait: withBase('/images/juan-peron.jpg'),
    topic: 'Ecología y límites del crecimiento',
    question: '¿Puede sostenerse un modelo industrial infinito sobre recursos naturales finitos?',
    thesis:
      'Desde Madrid en 1972, Perón advirtió que el derroche energético y la contaminación de los países centrales amenazaban la supervivencia humana, proponiendo planificación ecológica global.',
    counterpoint:
      'Historiadores y analistas económicos señalan la tensión entre esa temprana conciencia ambiental y las metas desarrollistas e industriales de la Argentina de los años 70.',
    source: 'Mensaje Ambiental (1972) · BCN / Archivo documental',
  },
  {
    id: 'evita-justicia-vs-limosna',
    leader: 'Eva Perón',
    year: '1951',
    work: 'La Razón de mi Vida',
    portrait: withBase('/images/eva-peron.jpg'),
    topic: 'Justicia social frente a beneficencia',
    question: '¿La asistencia social es caridad privada o un derecho exigible al Estado?',
    thesis:
      'Eva Perón contrapuso la acción de la Fundación a la beneficencia tradicional de élites: sostuvo que la ayuda social debía reparar una desigualdad estructural como derecho.',
    counterpoint:
      'Críticos contemporáneos y posteriores cuestionaron la falta de controles institucionales autónomos sobre los fondos de la Fundación Eva Perón y su uso político-partidario.',
    source: 'La Razón de mi Vida (1951) · Archivo histórico',
  },
  {
    id: 'carrillo-salud',
    leader: 'Ramón Carrillo',
    year: '1946–1954',
    work: 'Teoría del Hospital / Plan Analítico de Salud Pública',
    portrait: withBase('/images/ramon-carrillo.jpg'),
    topic: 'La salud como determinante social',
    question: '¿Alcanza con curar enfermedades individuales sin transformar el salario y la vivienda?',
    thesis:
      'Carrillo planteó que frente a la miseria y la falta de agua potable la medicina meramente curativa es insuficiente: propuso medicina preventiva, hospitales públicos y saneamiento.',
    counterpoint:
      'Los debates posteriores en políticas sanitarias discutieron el grado de centralización estatal frente a la autonomía de las obras sociales sindicales y el sistema privado.',
    source: 'Ministerio de Salud Pública (1946–1954) · Archivo sanitario',
  },
  {
    id: 'jauretche-cultura',
    leader: 'Arturo Jauretche',
    year: '1957–1968',
    work: 'Los profetas del odio / Manual de zonceras argentinas',
    portrait: withBase('/images/arturo-jauretche.jpg'),
    topic: 'Colonización pedagógica e identidad',
    question: '¿Las categorías culturales importadas explican la realidad social argentina?',
    thesis:
      'Jauretche criticó lo que llamó «colonización pedagógica»: la adopción acrítica de modelos intelectuales europeos para desvalorizar lo popular y nacional.',
    counterpoint:
      'Intelectuales liberales y de izquierda replicaron que su enfoque tendía al anti-intelectualismo y a deslegitimar críticas legítimas bajo la etiqueta de «cipayismo».',
    source: 'Manual de zonceras argentinas (1968)',
  },
  {
    id: 'cooke-estructura',
    leader: 'John William Cooke',
    year: '1956–1968',
    work: 'Correspondencia Perón–Cooke / Apuntes para la militancia',
    portrait: withBase('/images/john-william-cooke.jpg'),
    topic: 'Conciliación de clases vs. ruptura',
    question: '¿El peronismo debía armonizar capital y trabajo o avanzar hacia el socialismo nacional?',
    thesis:
      'Cooke sostuvo que tras 1955 el movimiento no podía limitarse a reformas distributivas dentro del capitalismo dependiente, sino radicalizarse junto a la clase obrera.',
    counterpoint:
      'El sindicalismo ortodoxo y el propio Perón en 1973–1974 rechazaron esa lectura revolucionaria, defendiendo la alianza policlasista y el Pacto Social.',
    source: 'Correspondencia Perón–Cooke · Historiografía de los 60–70',
  },
  {
    id: 'kirchner-siglo-xxi',
    leader: 'Néstor Kirchner y Cristina Fernández',
    year: '2003–2015',
    work: 'Discursos ante la Asamblea Legislativa y la ONU',
    portrait: withBase('/images/nestor-kirchner.jpg'),
    topic: 'Estado, deuda y democracia en el siglo XXI',
    question: '¿Cómo se ejerce la soberanía económica frente al sistema financiero global?',
    thesis:
      'Plantearon que sin desendeudamiento, paritarias, recuperación de empresas estratégicas y memoria de derechos humanos, la democracia queda vaciada de contenido social.',
    counterpoint:
      'Críticos liberales e institucionalistas objetaron el crecimiento del gasto público, la inflación persistente, el cepo cambiario y las tensiones con organismos de control.',
    source: 'Archivo Histórico de RTA / Casa Rosada (2003–2015)',
  },
];

export const DOCTRINE_FLASHCARDS: DoctrineFlashcard[] = [
  {
    id: 'fc-tres-banderas',
    tag: 'Verdad Nº 18',
    year: '1950',
    quote: '«Queremos una Argentina socialmente justa, económicamente libre y políticamente soberana.»',
    author: 'Juan D. Perón · Plaza de Mayo',
    meaning:
      'Sintetiza las tres banderas históricas del justicialismo: redistribución social, autonomía productiva e independencia diplomática.',
    criticalNote:
      'Analistas económicos debaten hasta qué punto el cierre comercial y el rol estatal de los años 40–50 fueron sostenibles tras 1950.',
  },
  {
    id: 'fc-trabajo',
    tag: 'Verdad Nº 4',
    year: '1950',
    quote: '«No existe para el Peronismo más que una sola clase de hombres: los que trabajan.»',
    author: 'Juan D. Perón · Veinte Verdades',
    meaning:
      'Ubica al trabajo como eje de dignidad social y busca integrar a obreros, técnicos y empresarios nacionales en una comunidad organizada.',
    criticalNote:
      'Desde la izquierda marxista se objetó que esta idea buscaba conciliar clases en lugar de suprimir la propiedad privada del capital.',
  },
  {
    id: 'fc-necesidad-derecho',
    tag: 'Derechos Sociales',
    year: '1948–1952',
    quote: '«Donde existe una necesidad nace un derecho.»',
    author: 'Atribuida a Eva Perón · Tradición justicialista',
    meaning:
      'Resume la transición desde la beneficencia privada hacia la asistencia social y la cobertura estatal como derechos exigibles.',
    criticalNote:
      'Sectores liberales cuestionaron la falta de controles autónomos sobre los fondos de la Fundación Eva Perón y su vínculo partidario.',
  },
  {
    id: 'fc-organizacion',
    tag: 'Conducción',
    year: '1951',
    quote: '«La organización vence al tiempo.»',
    author: 'Juan D. Perón · Conducción Política',
    meaning:
      'Sostiene que las ideas políticas solo perduran cuando se traducen en instituciones, sindicatos y cuadros organizados.',
    criticalNote:
      'Críticos republicanos señalan que el énfasis en la disciplina y la verticalidad puede reducir el debate interno y el pluralismo.',
  },
  {
    id: 'fc-carrillo',
    tag: 'Salud Pública',
    year: '1946–1954',
    quote: '«Frente a las enfermedades que genera la miseria, los microbios son unas pobres causas.»',
    author: 'Ramón Carrillo · Ministerio de Salud',
    meaning:
      'Plantea que la salud depende de las condiciones sociales (agua potable, vivienda, salario) y requiere prevención estatal.',
    criticalNote:
      'Los debates sanitarios posteriores discutieron el balance entre centralización estatal, obras sociales sindicales y sector privado.',
  },
  {
    id: 'fc-unidad',
    tag: 'Geopolítica',
    year: '1968–1973',
    quote: '«El año 2000 nos encontrará unidos o dominados.»',
    author: 'Juan D. Perón · Síntesis continentalista',
    meaning:
      'Expresa la necesidad de integración regional sudamericana para negociar con autonomía frente a las potencias globales.',
    criticalNote:
      'Historiadores de las relaciones internacionales observan que la integración regional chocó recurrentemente con asimetrías e inestabilidad política.',
  },
  {
    id: 'fc-evita-jirones',
    tag: 'Biografía · Mito y Polarización',
    year: '1919–1955',
    quote: '«Volveré y seré millones.»',
    author: 'Tradición popular · Estudiada en «Evita» (Felipe Pigna)',
    meaning:
      'Desde Los Toldos y el radioteatro hasta convertirse en puente directo entre Perón y los descamisados, Evita encarnó la ampliación de derechos y la figura política más amada y odiada de su tiempo.',
    criticalNote:
      'Tras el golpe de 1955 su cadáver fue secuestrado y ocultado durante años; Pigna documenta cómo su figura quedó partida entre la devoción popular y el rechazo visceral antiperonista.',
  },
  {
    id: 'fc-jauretche',
    tag: 'Pensamiento Nacional',
    year: '1968',
    quote: '«La colonización pedagógica consiste en hacernos pensar nuestros problemas con categorías ajenas.»',
    author: 'Arturo Jauretche · Manual de zonceras argentinas',
    meaning:
      'Plantea que analizar la economía y la cultura argentina copiando recetas pensadas para las potencias centrales impide ver los intereses reales en juego.',
    criticalNote:
      'Críticos liberales y de izquierda señalaron que este enfoque puede derivar en anti-intelectualismo o en descalificar cualquier objeción técnica como extranjerizante.',
  },
  {
    id: 'fc-convicciones',
    tag: 'Siglo XXI · Legitimidad',
    year: '2003',
    quote: '«No voy a dejar mis convicciones en la puerta de la Casa Rosada.»',
    author: 'Néstor Kirchner · Asamblea Legislativa (25 de mayo de 2003)',
    meaning:
      'Tras el colapso de 2001, propuso reconstruir la autoridad democrática del Estado frente al poder financiero y reabrir la agenda de derechos humanos y paritarias.',
    criticalNote:
      'Analistas institucionales y economistas críticos objetaron la alta polarización política posterior, la intervención del INDEC y los desequilibrios fiscales e inflacionarios.',
  },
];

export const HISTORY_QUIZ: QuizQuestion[] = [
  {
    id: 'q-comunidad',
    question: '¿En qué congreso presentó Juan Domingo Perón la conferencia que dio origen a «La Comunidad Organizada»?',
    options: [
      'Primer Congreso Nacional de Filosofía en Mendoza (1949)',
      'Congreso Constituyente de Santa Fe (1957)',
      'Asamblea Legislativa de Buenos Aires (1973)',
    ],
    correctIndex: 0,
    explanation:
      'Perón pronunció la conferencia el 9 de abril de 1949 en el cierre del Primer Congreso Nacional de Filosofía en Mendoza.',
    source: 'Biblioteca del Congreso de la Nación (BCN)',
  },
  {
    id: 'q-universidad',
    question: '¿Qué medida histórica sobre la educación superior se estableció en noviembre de 1949?',
    options: [
      'La creación de universidades exclusivamente privadas',
      'La supresión de aranceles universitarios (gratuidad)',
      'La eliminación del ingreso a carreras técnicas',
    ],
    correctIndex: 1,
    explanation:
      'El Decreto 29.337 de 1949 suprimió los aranceles en las universidades nacionales, complementado por la creación de la Universidad Obrera (hoy UTN).',
    source: 'InfoLEG / Historia universitaria argentina',
  },
  {
    id: 'q-carrillo',
    question: '¿Qué rol cumplió Ramón Carrillo durante el primer peronismo (1946–1954)?',
    options: [
      'Ministro de Hacienda y Comercio Exterior',
      'Primer Ministro de Salud Pública de la Nación',
      'Secretario General de la CGT',
    ],
    correctIndex: 1,
    explanation:
      'El neurocirujano Ramón Carrillo organizó el primer Ministerio de Salud Pública, duplicó las camas hospitalarias y lideró campañas sanitarias.',
    source: 'Archivo General de la Nación (AGN)',
  },
  {
    id: 'q-ambiental',
    question: '¿Sobre qué tema global advirtió Perón en su documento de 1972 desde Madrid?',
    options: [
      'La crisis ecológica, la contaminación y el agotamiento de recursos',
      'La regulación de las redes de telecomunicaciones',
      'La adopción del patrón oro internacional',
    ],
    correctIndex: 0,
    explanation:
      'En el «Mensaje Ambiental a los Pueblos y Gobiernos del Mundo» (1972), Perón alertó sobre el deterioro ambiental y el consumo desmedido.',
    source: 'BCN / Archivo documental (1972)',
  },
  {
    id: 'q-banderas',
    question: '¿Cuáles son las «tres banderas» clásicas formuladas por la doctrina justicialista?',
    options: [
      'Libre comercio, desregulación y privatización',
      'Justicia social, independencia económica y soberanía política',
      'Industrialización agraria, federalismo fiscal y neutralidad',
    ],
    correctIndex: 1,
    explanation:
      'Las tres banderas —justicia social, independencia económica y soberanía política— sintetizan el programa clásico presentado entre 1946 y 1950.',
    source: 'Veinte Verdades Peronistas (1950)',
  },
  {
    id: 'q-bombardeo-1955',
    question: '¿Qué hecho violento ocurrió el 16 de junio de 1955 en la Ciudad de Buenos Aires, meses antes del golpe contra Perón?',
    options: [
      'El bombardeo aéreo a Plaza de Mayo y Casa Rosada contra población civil',
      'La sanción de la Ley 13.010 de Sufragio Femenino',
      'La firma del Pacto Social entre la CGT y las cámaras empresarias',
    ],
    correctIndex: 0,
    explanation:
      'Aviones de la Marina y la Fuerza Aérea bombardearon Plaza de Mayo dejando más de 300 muertos civiles en un intento de asesinar a Perón, anticipo del golpe de septiembre de 1955.',
    source: 'AGN / El Historiador (Felipe Pigna)',
  },
];

export const RECOMMENDED_READINGS: RecommendedReading[] = [
  {
    id: 'mitos-3-4-5',
    tag: 'Divulgación / Revisión',
    title: 'Los mitos de la historia argentina (Tomos 3, 4 y 5)',
    author: 'Felipe Pigna',
    focus:
      'De la Década Infame y el 17 de Octubre hasta la Argentina peronista (1943–1955), el bombardeo del 55, la proscripción y la Resistencia.',
    url: 'https://www.elhistoriador.com.ar',
  },
  {
    id: 'evita-pigna',
    tag: 'Biografía Documentada',
    title: 'Evita. Jirones de su vida',
    author: 'Felipe Pigna',
    focus:
      'Recorre su origen en Los Toldos, su paso por la radio, su rol político junto a los trabajadores y la construcción de su mito.',
    url: 'https://www.elhistoriador.com.ar',
  },
  {
    id: 'cavarozzi-deriz',
    tag: 'Análisis Político',
    title: 'Autoritarismo y democracia / El peronismo en la política argentina',
    author: 'Marcelo Cavarozzi y Liliana De Riz',
    focus:
      'Lectura politológica sobre las tensiones institucionales, la proscripción y la mutación pragmática del PJ hacia los años 90.',
    url: 'https://bcn.gob.ar',
  },
  {
    id: 'decada-ganada',
    tag: 'Balance Crítico 2003–2015',
    title: '¿Década ganada? Evaluando el legado del kirchnerismo',
    author: 'Carlos Gervasoni y Enrique Peruzzotti (eds.)',
    focus:
      'Compilación académica que contrasta logros sociales con objeciones económicas (inflación, cepo, INDEC) e institucionales.',
    url: 'https://bcn.gob.ar',
  },
  {
    id: 'esta-entre-nosotros',
    tag: 'Pandemia y Juventud · 2023',
    title: 'Está entre nosotros',
    author: 'Pablo Semán (coord.) · Siglo XXI',
    focus:
      'Investiga cómo la pandemia, la inflación y el auge del trabajo en plataformas/informalidad moldearon a una generación que desconfía del Estado tradicional y explicó el giro de 2023.',
    url: 'https://sigloxxieditores.com.ar',
  },
];

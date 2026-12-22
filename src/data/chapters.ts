import { withBase } from '../utils/paths';

export interface MilestonePhoto {
  src: string;
  alt: string;
  caption: string;
  credit: string;
}

export interface Milestone {
  year: string;
  title: string;
  detail: string;
  photo: MilestonePhoto;
  founded?: string[];
}

export interface KeyQuote {
  label: string;
  text: string;
  source: string;
}

export interface PrimarySource {
  title: string;
  repository: string;
  format: 'Audiovisual' | 'Documento' | 'Sonoro' | 'Educativo';
  description: string;
  url: string;
}

export interface Perspective {
  id: 'doctrinaria' | 'liberal' | 'izquierda';
  label: string;
  attribution: string;
  summary: string;
  points: string[];
}

export interface HeroImage {
  src: string;
  alt: string;
  credit: string;
  objectPosition?: string;
}

export interface PortraitCard {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  speed: number;
}

export interface Chapter {
  id: string;
  catalogCode: string;
  eraLabel: string;
  years: string;
  displayYear: string;
  title: string;
  hook: string;
  accentHex: string;
  heroImage: HeroImage;
  portraits: PortraitCard[];
  editorialNote?: string;
  doctrinalTakeaway?: string;
  milestones: Milestone[];
  primaryQuote: KeyQuote;
  keyQuotes?: KeyQuote[];
  sources: PrimarySource[];
  perspectives: Perspective[];
}

export interface ArchivePortal {
  id: string;
  name: string;
  institution: string;
  focus: string;
  materials: string[];
  url: string;
}

export interface HeroPortrait {
  name: string;
  years: string;
  src: string;
  alt: string;
  credit: string;
  speed: number;
  targetChapter: string;
}

export interface HistoricalFigure {
  id: string;
  name: string;
  role: string;
  years: string;
  eraId: '1930-1955' | '1955-1976' | '1983-2002' | '2003-2015' | '2015-presente';
  eraLabel: string;
  bio: string;
  src: string;
  credit: string;
  chapterHref: string;
}

export const HISTORICAL_FIGURES: HistoricalFigure[] = [
  {
    id: 'juan-peron',
    name: 'Juan Domingo Perón',
    role: 'Fundador del Justicialismo · Tres veces Presidente',
    years: '1895 — 1974',
    eraId: '1930-1955',
    eraLabel: '1930–1955',
    bio: 'Desde la Secretaría de Trabajo y Previsión (1943) articuló con los sindicatos e impulsó la legislación laboral y las tres presidencias justicialistas.',
    src: withBase('/images/juan-peron.jpg'),
    credit: 'AGN · Wikimedia Commons',
    chapterHref: '#gestacion',
  },
  {
    id: 'eva-peron',
    name: 'Eva Perón',
    role: 'Impulsora del Voto Femenino · Fundación Eva Perón',
    years: '1919 — 1952',
    eraId: '1930-1955',
    eraLabel: '1930–1955',
    bio: 'Encabezó la sanción de la Ley 13.010 de sufragio femenino, fundó el Partido Peronista Femenino y dirigió la red de asistencia social de la Fundación.',
    src: withBase('/images/eva-peron.jpg'),
    credit: 'AGN · Wikimedia Commons',
    chapterHref: '#primer-peronismo',
  },
  {
    id: 'ramon-carrillo',
    name: 'Ramón Carrillo',
    role: 'Primer Ministro de Salud Pública de la Nación',
    years: '1906 — 1956',
    eraId: '1930-1955',
    eraLabel: '1930–1955',
    bio: 'Neurocirujano y sanitarista, duplicó las camas hospitalarias del país y erradicó endemias mediante campañas de medicina preventiva.',
    src: withBase('/images/ramon-carrillo.jpg'),
    credit: 'AGN · Wikimedia Commons',
    chapterHref: '#primer-peronismo',
  },
  {
    id: 'arturo-jauretche',
    name: 'Arturo Jauretche',
    role: 'Ensayista · Cofundador de FORJA',
    years: '1901 — 1974',
    eraId: '1930-1955',
    eraLabel: '1930–1955',
    bio: 'Pensador nacional y autor de «El medio pelo en la sociedad argentina»; desde FORJA aportó bases teóricas previas al 17 de Octubre.',
    src: withBase('/images/arturo-jauretche.jpg'),
    credit: 'AGN · Wikimedia Commons',
    chapterHref: '#gestacion',
  },
  {
    id: 'john-william-cooke',
    name: 'John William Cooke',
    role: 'Delegado de Perón · Referente de la Resistencia',
    years: '1919 — 1968',
    eraId: '1955-1976',
    eraLabel: '1955–1976',
    bio: 'Diputado nacional y representante personal de Perón tras el golpe de 1955, organizó la resistencia clandestina y el ala revolucionaria del movimiento.',
    src: withBase('/images/john-william-cooke.jpg'),
    credit: 'Wikimedia Commons',
    chapterHref: '#proscripcion-resistencia',
  },
  {
    id: 'hector-campora',
    name: 'Héctor J. Cámpora',
    role: 'Presidente de la Nación (1973)',
    years: '1909 — 1980',
    eraId: '1955-1976',
    eraLabel: '1955–1976',
    bio: 'Triunfó en marzo de 1973 poniendo fin a 18 años de proscripción y abrió paso al retorno definitivo de Perón a la presidencia.',
    src: withBase('/images/hector-campora.png'),
    credit: 'AGN · Wikimedia Commons',
    chapterHref: '#proscripcion-retorno',
  },
  {
    id: 'jose-ignacio-rucci',
    name: 'José Ignacio Rucci',
    role: 'Secretario General de la CGT (1970–1973)',
    years: '1924 — 1973',
    eraId: '1955-1976',
    eraLabel: '1955–1976',
    bio: 'Dirigente metalúrgico clave en el regreso de Perón y en la firma del Pacto Social de 1973; fue asesinado en septiembre de ese año.',
    src: withBase('/images/jose-ignacio-rucci.jpg'),
    credit: 'Wikimedia Commons',
    chapterHref: '#proscripcion-retorno',
  },
  {
    id: 'saul-ubaldini',
    name: 'Saúl Ubaldini',
    role: 'Secretario General de la CGT · Resistencia Sindical',
    years: '1936 — 2006',
    eraId: '1983-2002',
    eraLabel: '1983–2002',
    bio: 'Dirigente cervecero que encabezó las movilizaciones obreras contra la dictadura en 1982 y lideró trece paros generales durante los años ochenta.',
    src: withBase('/images/saul-ubaldini.png'),
    credit: 'Wikimedia Commons',
    chapterHref: '#nota-transicion',
  },
  {
    id: 'antonio-cafiero',
    name: 'Antonio Cafiero',
    role: 'Gobernador de Buenos Aires · Renovación Peronista',
    years: '1922 — 2014',
    eraId: '1983-2002',
    eraLabel: '1983–2002',
    bio: 'Ministro de Comercio en el primer peronismo y referente de la Renovación Peronista que democratizó las internas del partido tras 1983.',
    src: withBase('/images/antonio-cafiero.jpg'),
    credit: 'Wikimedia Commons',
    chapterHref: '#nota-transicion',
  },
  {
    id: 'nestor-kirchner',
    name: 'Néstor Kirchner',
    role: 'Presidente de la Nación (2003–2007)',
    years: '1950 — 2010',
    eraId: '2003-2015',
    eraLabel: '2003–2015',
    bio: 'Asumió tras la crisis de 2001, impulsó la cancelación de la deuda con el FMI, la reapertura de paritarias y los juicios de lesa humanidad.',
    src: withBase('/images/nestor-kirchner.jpg'),
    credit: 'Casa Rosada · Wikimedia Commons',
    chapterHref: '#ciclo-2003-2015',
  },
  {
    id: 'cristina-kirchner',
    name: 'Cristina Fernández de Kirchner',
    role: 'Presidenta (2007–2015) · Vicepresidenta (2019–2023)',
    years: '1953 — Presente',
    eraId: '2003-2015',
    eraLabel: '2003–2015',
    bio: 'Dos veces electa presidenta; encabezó la estatización previsional, la AUH, el 51% de YPF y leyes de derechos civiles. Luego fue vicepresidenta (2019–2023) y siguió siendo la figura central del espacio en el debate político actual.',
    src: withBase('/images/cristina-kirchner.jpg'),
    credit: 'Casa Rosada · Wikimedia Commons',
    chapterHref: '#ciclo-2003-2015',
  },
  {
    id: 'alberto-fernandez',
    name: 'Alberto Fernández',
    role: 'Presidente de la Nación (2019–2023)',
    years: '1959 — Presente',
    eraId: '2015-presente',
    eraLabel: '2015–Hoy',
    bio: 'Encabezó la coalición del Frente de Todos tras el ciclo 2015–2019. Su gestión atravesó la pandemia con IFE y ATP y renegoció la deuda externa, pero quedó marcada por la interna oficialista, el desgaste institucional y la escalada inflacionaria.',
    src: withBase('/images/alberto-fernandez.jpg'),
    credit: 'Casa Rosada · Wikimedia Commons',
    chapterHref: '#pendulo-actual',
  },
  {
    id: 'sergio-massa',
    name: 'Sergio Massa',
    role: 'Ministro de Economía (2022–2023) · Candidato presidencial',
    years: '1972 — Presente',
    eraId: '2015-presente',
    eraLabel: '2015–Hoy',
    bio: 'Asumió Economía en medio de la crisis cambiaria de 2022 para estabilizar las reservas sin lograr frenar la inflación de tres dígitos; fue el candidato del peronismo en el balotaje de 2023.',
    src: withBase('/images/sergio-massa.jpg'),
    credit: 'Ministerio de Economía · Wikimedia Commons',
    chapterHref: '#pendulo-actual',
  },
  {
    id: 'axel-kicillof',
    name: 'Axel Kicillof',
    role: 'Gobernador de Buenos Aires (2019–Presente)',
    years: '1971 — Presente',
    eraId: '2015-presente',
    eraLabel: '2015–Hoy',
    bio: 'Exministro de Economía y dos veces electo gobernador bonaerense; hoy concentra gestión territorial en la provincia más poblada y es una de las voces centrales en el debate sobre la renovación del peronismo.',
    src: withBase('/images/axel-kicillof.jpg'),
    credit: 'Wikimedia Commons',
    chapterHref: '#pendulo-actual',
  },
];

export const HERO_PORTRAITS: HeroPortrait[] = [
  {
    name: 'Juan D. Perón',
    years: '1945 · 1955 · 1973',
    src: withBase('/images/juan-peron.jpg'),
    alt: 'Retrato de Juan Domingo Perón',
    credit: 'AGN / Wikimedia Commons',
    speed: -38,
    targetChapter: '#gestacion',
  },
  {
    name: 'Eva Perón',
    years: '1946 — 1952',
    src: withBase('/images/eva-peron.jpg'),
    alt: 'Retrato de Eva Perón',
    credit: 'AGN / Wikimedia Commons',
    speed: 32,
    targetChapter: '#primer-peronismo',
  },
  {
    name: 'Néstor Kirchner',
    years: '2003 — 2007',
    src: withBase('/images/nestor-kirchner.jpg'),
    alt: 'Retrato oficial de Néstor Kirchner',
    credit: 'Casa Rosada / Wikimedia Commons',
    speed: -28,
    targetChapter: '#ciclo-2003-2015',
  },
  {
    name: 'Cristina Fernández',
    years: '2007 — 2015',
    src: withBase('/images/cristina-kirchner.jpg'),
    alt: 'Cristina Fernández de Kirchner en mensaje oficial (2010)',
    credit: 'Casa Rosada / Wikimedia Commons',
    speed: 40,
    targetChapter: '#ciclo-2003-2015',
  },
];

export const ARCHIVE_PORTALS: ArchivePortal[] = [
  {
    id: 'archivo-rta',
    name: 'Archivo Histórico de RTA (Archivo Prisma)',
    institution: 'Radio y Televisión Argentina (Canal 7 y Radio Nacional)',
    focus: 'Registros audiovisuales, sonoros y noticiarios cinematográficos de época.',
    materials: [
      'Discursos originales de Juan Domingo Perón y Eva Perón',
      'Noticiarios Sucesos Argentinos y Emelco (1945–1955)',
      'Cadenas nacionales, actos del 17 de Octubre y regresos del exilio',
    ],
    url: 'https://www.archivorta.com.ar',
  },
  {
    id: 'agn-portal',
    name: 'Archivo General de la Nación (AGN)',
    institution: 'Ministerio del Interior de la Nación',
    focus: 'Documentos escritos, fondos fotográficos y rollos fílmicos originales.',
    materials: [
      'Rollos fílmicos de los primeros gobiernos peronistas',
      'Negativos de la Secretaría de Trabajo y Previsión y Fundación Eva Perón',
      'Expedientes administrativos y actas oficiales del Estado',
    ],
    url: 'https://www.argentina.gob.ar/interior/archivo-general-de-la-nacion',
  },
  {
    id: 'agn-youtube',
    name: 'AGN Argentina (Canal Oficial)',
    institution: 'Archivo General de la Nación',
    focus: 'Material fílmico digitalizado y ciclos documentales históricos.',
    materials: [
      'Series documentales históricas en colaboración con Canal Encuentro',
      'Registros fílmicos restaurados de actos y obras públicas',
      'Conversatorios historiográficos con especialistas',
    ],
    url: 'https://www.youtube.com/@AGNArgentina',
  },
  {
    id: 'canal-encuentro',
    name: 'Canal Encuentro & Educ.ar',
    institution: 'Educación y Medios Públicos',
    focus: 'Series documentales contextualizadas y secuencias didácticas.',
    materials: [
      'Ciclo documental Ver la Historia y especiales sobre 1943–1955',
      'Análisis de políticas laborales, voto femenino y procesos económicos',
      'Material pedagógico sobre la historia argentina reciente hasta 2015',
    ],
    url: 'https://www.educ.ar',
  },
  {
    id: 'encuentro-youtube',
    name: 'Canal Encuentro (Archivo Audiovisual)',
    institution: 'Canal Encuentro',
    focus: 'Documentales completos sobre historia política y social argentina.',
    materials: [
      'Capítulos históricos sobre el primer peronismo y la proscripción',
      'Documentales sobre movimientos obreros y transformaciones del siglo XX',
      'Entrevistas a historiadores e investigadores argentinos',
    ],
    url: 'https://www.youtube.com/@canalencuentro',
  },
  {
    id: 'bcn',
    name: 'Biblioteca del Congreso de la Nación (BCN)',
    institution: 'Congreso de la Nación Argentina',
    focus: 'Obras Completas, estudios críticos y reediciones patrimoniales.',
    materials: [
      'La Comunidad Organizada (1949) y Conducción Política (1951)',
      'La Hora de los Pueblos (1968) con apéndices documentales',
      'Modelo Argentino para el Proyecto Nacional (1974)',
    ],
    url: 'https://bcn.gob.ar',
  },
  {
    id: 'infoleg',
    name: 'InfoLEG — Información Legislativa',
    institution: 'Ministerio de Justicia de la Nación',
    focus: 'Textos oficiales de leyes, decretos y reformas constitucionales.',
    materials: [
      'Normativa laboral y previsional sancionada desde 1944 en adelante',
      'Ley 13.010 de Sufragio Femenino (1947)',
      'Leyes y decretos económicos, sociales y de derechos civiles (2003–2015)',
    ],
    url: 'https://www.argentina.gob.ar/normativa',
  },
  {
    id: 'el-historiador',
    name: 'El Historiador (Felipe Pigna)',
    institution: 'Portal de Divulgación Histórica',
    focus: 'Artículos documentales, fuentes de época y análisis sobre el peronismo y la historia argentina.',
    materials: [
      'Sección «Ascenso y auge del peronismo (1943–1955)» y «El bombardeo de 1955»',
      'Fragmentos de «Los mitos de la historia argentina» (Tomos 3, 4 y 5) y «Evita»',
      'Documentos primarios sobre el 17 de Octubre, Braden o Perón y la proscripción',
    ],
    url: 'https://www.elhistoriador.com.ar',
  },
];

export const CHAPTERS: Chapter[] = [
  {
    id: 'gestacion',
    catalogCode: 'ACTO 01',
    eraLabel: 'La Gestación',
    years: '1880 — 1945',
    displayYear: '1945',
    title: 'Cuando laburar no te garantizaba nada',
    hook: 'Antes de 1945 no había aguinaldo, vacaciones pagas ni descanso asegurado. Hasta que las fábricas del conurbano salieron a la calle.',
    accentHex: '#f0b94a',
    doctrinalTakeaway:
      'El peronismo no nació de un capricho ideológico ni vino a «arruinar» una potencia: nació porque el modelo agroexportador colapsó en 1929 y dejó a millones de laburantes sin derechos. El 17 de octubre fue el ingreso definitivo del pueblo trabajador a la historia política argentina.',
    heroImage: {
      src: withBase('/images/octubre-1945.jpg'),
      alt: 'Trabajadores en la fuente de Plaza de Mayo el 17 de octubre de 1945',
      credit: 'Archivo General de la Nación (AGN) · Wikimedia Commons',
      objectPosition: 'center 42%',
    },
    portraits: [
      {
        src: withBase('/images/juan-peron.jpg'),
        alt: 'Juan Domingo Perón en los años cuarenta',
        caption: 'Juan D. Perón · Secretaría de Trabajo y Previsión',
        credit: 'AGN · Wikimedia Commons',
        speed: -48,
      },
      {
        src: withBase('/images/octubre-1945.jpg'),
        alt: '17 de octubre de 1945 en Plaza de Mayo',
        caption: '17 de Octubre · Movilización obrera en Plaza de Mayo',
        credit: 'AGN · Wikimedia Commons',
        speed: 36,
      },
      {
        src: withBase('/images/arturo-jauretche.jpg'),
        alt: 'Retrato de Arturo Jauretche',
        caption: 'Arturo Jauretche · FORJA y pensamiento nacional',
        credit: 'AGN · Wikimedia Commons',
        speed: -34,
      },
    ],
    milestones: [
      {
        year: '1880–1930',
        title: 'El mito de la «Argentina potencia» y la crisis del 29',
        detail: 'Suele decirse que Argentina era potencia mundial en 1900 hasta que llegó Perón. Como muestran Pablo Gerchunoff y Lucas Llach («El ciclo de la ilusión y el desencanto»), el modelo agroexportador ubicó al país entre los de mayor PBI per cápita hacia 1910 por abundancia de tierras y baja población, pero con escasa industria, fuerte dependencia externa y sin derechos laborales modernos. Ese esquema ya había colapsado con la Gran Depresión de 1929–1930 —quince años antes de Perón—, abriendo paso al golpe de 1930 y la Década Infame.',
        photo: {
          src: withBase('/images/plaza-de-mayo.jpg'),
          alt: 'Plaza de Mayo a comienzos del siglo XX',
          caption: '1880–1930 · Auge agroexportador, crisis de 1929 y golpe de 1930',
          credit: 'AGN · Wikimedia Commons',
        },
        founded: ['Modelo agroexportador', 'Crisis mundial de 1929', 'Golpe de 1930 y Década Infame'],
      },
      {
        year: '1935–1942',
        title: 'FORJA y el pensamiento nacional',
        detail: 'Mientras el país se caía en la Década Infame, Arturo Jauretche y FORJA empezaron a decir en voz alta lo que nadie quería ver: sin industria ni soberanía económica, la democracia era una cáscara.',
        photo: {
          src: withBase('/images/arturo-jauretche.jpg'),
          alt: 'Retrato de Arturo Jauretche',
          caption: 'Arturo Jauretche · FORJA y pensamiento nacional',
          credit: 'AGN · Wikimedia Commons',
        },
        founded: ['FORJA', 'Crítica al modelo agroexportador'],
      },
      {
        year: '1943–1944',
        title: 'Secretaría de Trabajo y Derechos Laborales',
        detail: 'Si hoy cobrás aguinaldo, tenés vacaciones pagas o convenio colectivo, nació acá: desde Trabajo y Previsión se sentó a los gremios a la mesa y se volvió ley lo que antes era un favor del patrón.',
        photo: {
          src: withBase('/images/juan-peron.jpg'),
          alt: 'Juan Domingo Perón en los años cuarenta',
          caption: 'Juan D. Perón · Secretaría de Trabajo y Previsión',
          credit: 'AGN · Wikimedia Commons',
        },
        founded: [
          'Secretaría de Trabajo y Previsión',
          'Estatuto del Peón Rural',
          'Tribunales Laborales',
          'Aguinaldo y vacaciones pagas',
        ],
      },
      {
        year: '17 OCT 1945',
        title: 'El 17 de Octubre en Plaza de Mayo',
        detail: 'Cuando detuvieron a Perón y quisieron frenar esos derechos, miles de laburantes caminaron kilómetros desde el conurbano hasta Plaza de Mayo. Ese día la gente común dejó de mirar la política desde afuera.',
        photo: {
          src: withBase('/images/octubre-1945.jpg'),
          alt: '17 de octubre de 1945 en Plaza de Mayo',
          caption: '17 de Octubre · Movilización obrera en Plaza de Mayo',
          credit: 'AGN · Wikimedia Commons',
        },
        founded: ['Movilización obrera', 'Nacimiento del movimiento'],
      },
      {
        year: 'FEB 1946',
        title: 'Elecciones de 1946: «Braden o Perón»',
        detail: 'Tras años de fraude en la Década Infame, la campaña de 1946 tuvo un actor inesperado: el embajador de EE.UU., Spruille Braden, hizo campaña abierta contra Perón. El peronismo convirtió esa presión externa en la consigna «Braden o Perón» y ganó en las urnas.',
        photo: {
          src: withBase('/images/juan-peron.jpg'),
          alt: 'Juan Domingo Perón en 1946',
          caption: 'Febrero de 1946 · Elecciones libres y consigna «Braden o Perón»',
          credit: 'AGN · Wikimedia Commons',
        },
        founded: ['Elecciones libres 1946', 'Consigna «Braden o Perón»'],
      },
    ],
    primaryQuote: {
      label: 'Discurso del 17 de octubre de 1945',
      text: '«Trabajadores: únanse; sean hoy más hermanos que nunca. Sobre la hermandad de los que trabajan ha de levantarse en esta hermosa tierra la unidad de todos los argentinos.»',
      source: 'Plaza de Mayo, 1945 — Archivo Histórico de RTA / AGN',
    },
    sources: [
      {
        title: 'Noticiarios y audio del 17 de Octubre',
        repository: 'Archivo RTA',
        format: 'Audiovisual',
        description: 'Registros fílmicos de época y discurso nocturno desde Casa Rosada.',
        url: 'https://www.archivorta.com.ar',
      },
      {
        title: 'Fondos de la Secretaría de Trabajo',
        repository: 'AGN',
        format: 'Documento',
        description: 'Negativos y actas de convenios colectivos (1943–1945).',
        url: 'https://www.argentina.gob.ar/interior/archivo-general-de-la-nacion',
      },
    ],
    perspectives: [
      {
        id: 'doctrinaria',
        label: 'Nacional-popular',
        attribution: 'Historiografía afín y archivo sindical (El Historiador)',
        summary: 'Ve en 1943–1945 la incorporación ciudadana y social de los trabajadores excluidos durante la Década Infame.',
        points: [
          'El 17 de octubre marcó la autonomía política del movimiento obrero.',
          'La Secretaría de Trabajo convirtió reclamos históricos en derechos por ley.',
        ],
      },
      {
        id: 'liberal',
        label: 'Crítica liberal',
        attribution: 'Oposición política de época y análisis republicanos',
        summary: 'Señala el origen militar del ascenso de Perón y el uso del aparato estatal para construir hegemonía.',
        points: [
          'Cuestionamiento a la concentración de poder desde un régimen de facto.',
          'Crítica a la cooptación estatal de sindicatos y libertades públicas.',
        ],
      },
      {
        id: 'izquierda',
        label: 'Crítica marxista',
        attribution: 'Corrientes socialistas y análisis marxistas clásicos',
        summary: 'Interpreta la alianza como conciliación de clases bajo tutela estatal sin abolir el capitalismo.',
        points: [
          'Caracterización como bonapartismo o arbitraje estatal entre capital y trabajo.',
          'Desplazamiento de las conducciones sindicales clasistas previas a 1943.',
        ],
      },
    ],
  },
  {
    id: 'primer-peronismo',
    catalogCode: 'ACTO 02',
    eraLabel: 'El Primer Peronismo',
    years: '1946 — 1955',
    displayYear: '1946—55',
    title: 'Lo que hoy das por sentado se construyó acá',
    hook: 'Hospitales públicos, voto femenino, universidad gratuita y la UTN. Diez años que cambiaron la vida cotidiana hasta el golpe de 1955.',
    accentHex: '#5cc0ff',
    doctrinalTakeaway:
      'Cuando te digan «populismo», mirá el dato duro: entre 1946 y 1955 la participación de los trabajadores llegó al 50% del ingreso, se creó la universidad gratuita y se duplicaron las camas hospitalarias. Ni siquiera las tensiones de 1952 borran que fue la mayor ola de ascenso social del país.',
    heroImage: {
      src: withBase('/images/eva-y-juan.jpg'),
      alt: 'Eva Perón y Juan Domingo Perón saludando',
      credit: 'Archivo General de la Nación (AGN) · Wikimedia Commons',
      objectPosition: 'center 25%',
    },
    portraits: [
      {
        src: withBase('/images/eva-peron.jpg'),
        alt: 'Eva Perón en retrato de época',
        caption: 'Eva Perón · Sufragio Femenino y Fundación Eva Perón',
        credit: 'AGN · Wikimedia Commons',
        speed: -52,
      },
      {
        src: withBase('/images/ramon-carrillo.jpg'),
        alt: 'Retrato de Ramón Carrillo',
        caption: 'Ramón Carrillo · Primer Ministro de Salud Pública',
        credit: 'AGN · Wikimedia Commons',
        speed: 38,
      },
      {
        src: withBase('/images/eva-y-juan.jpg'),
        alt: 'Juan Domingo Perón y Eva Perón juntos',
        caption: 'Perón y Evita · Las Tres Banderas y el 17 de Octubre de 1950',
        credit: 'AGN · Wikimedia Commons',
        speed: -36,
      },
    ],
    milestones: [
      {
        year: '1946–1954',
        title: 'Salud Pública y Red Hospitalaria',
        detail: 'Ramón Carrillo entendió algo simple: la medicina sin acceso es privilegio. Creó el primer Ministerio de Salud Pública, duplicó las camas del país y barrió epidemias que mataban en silencio.',
        photo: {
          src: withBase('/images/ramon-carrillo.jpg'),
          alt: 'Retrato de Ramón Carrillo',
          caption: 'Ramón Carrillo · Primer Ministro de Salud Pública',
          credit: 'AGN · Wikimedia Commons',
        },
        founded: [
          'Ministerio de Salud Pública',
          'Red Hospitalaria Nacional',
          'Erradicación del paludismo',
        ],
      },
      {
        year: '1947–1951',
        title: 'Voto Femenino y Fundación Eva Perón',
        detail: 'Hasta 1947 la mitad del país no podía votar. Evita empujó la Ley 13.010 de sufragio femenino y armó una red de hospitales, escuelas y hogares que llegó adonde el Estado nunca había entrado.',
        photo: {
          src: withBase('/images/eva-peron.jpg'),
          alt: 'Eva Perón en retrato de época',
          caption: 'Eva Perón · Sufragio Femenino y Fundación Eva Perón',
          credit: 'AGN · Wikimedia Commons',
        },
        founded: [
          'Ley 13.010 de Voto Femenino',
          'Fundación Eva Perón',
          'Partido Peronista Femenino',
        ],
      },
      {
        year: '1948–1949',
        title: 'Educación Gratuita, UTN y Constitución del 49',
        detail: 'Si hoy podés estudiar en una universidad pública sin pagar cuota o cursar en la UTN, es por el decreto de gratuidad de 1949: los hijos de los laburantes entraron por primera vez a las aulas.',
        photo: {
          src: withBase('/images/eva-y-juan.jpg'),
          alt: 'Juan Domingo Perón y Eva Perón juntos',
          caption: 'Perón y Evita · Derechos sociales y educación técnica',
          credit: 'AGN · Wikimedia Commons',
        },
        founded: [
          'Universidad Obrera (hoy UTN)',
          'Gratuidad Universitaria (1949)',
          'Constitución de 1949',
        ],
      },
      {
        year: '1946–1955',
        title: 'Industria, Energía y Transporte Nacional',
        detail: 'Con los Planes Quinquenales la Argentina pasó de exportar solo granos a fabricar trenes, aviones, gasoductos y autos propios. Esa apuesta industrial terminó interrumpida por el golpe militar de 1955.',
        photo: {
          src: withBase('/images/juan-peron.jpg'),
          alt: 'Retrato de Juan Domingo Perón',
          caption: 'Juan D. Perón · Planes Quinquenales e industria nacional',
          credit: 'AGN · Wikimedia Commons',
        },
        founded: [
          'Aerolíneas Argentinas (1950)',
          'Gas del Estado y Gasoducto del Sur',
          'IAME (Córdoba)',
          'Ferrocarriles Argentinos',
        ],
      },
      {
        year: '1952–1955',
        title: 'Plan de Emergencia de 1952, productividad y tensiones',
        detail: 'Ante dos sequías históricas y el agotamiento de reservas de posguerra, Perón no recurrió al gasto infinito: en febrero de 1952 lanzó el Plan de Emergencia Económica (Alfredo Gómez Morales), congeló precios y salarios, convocó al Congreso de la Productividad (1955) y fijó la consigna «cada argentino debe producir por lo menos lo que consume». Al mismo tiempo, las tensiones por el control de prensa («La Prensa»), el adoctrinamiento escolar y el conflicto con la Iglesia escalaron antes del golpe.',
        photo: {
          src: withBase('/images/juan-peron.jpg'),
          alt: 'Retrato de Juan Domingo Perón',
          caption: '1952–1955 · Estabilización económica, productividad y tensiones políticas',
          credit: 'AGN · Wikimedia Commons',
        },
        founded: ['Plan de Emergencia (1952)', 'Congreso de la Productividad (1955)', 'Tensiones con prensa e Iglesia'],
      },
      {
        year: 'JUN–SEP 1955',
        title: 'Bombardeo a Plaza de Mayo y golpe de 1955',
        detail: 'El 16 de junio de 1955, aviones de la Marina y la Fuerza Aérea bombardearon Plaza de Mayo contra población civil para intentar matar a Perón, dejando más de 300 muertos. Como documenta Felipe Pigna en «Los mitos 4», fue la antesala violenta del golpe de septiembre.',
        photo: {
          src: withBase('/images/plaza-de-mayo.jpg'),
          alt: 'Vista de Plaza de Mayo y Casa Rosada',
          caption: '16 de junio de 1955 · Bombardeo a Plaza de Mayo y golpe posterior',
          credit: 'AGN · Wikimedia Commons',
        },
        founded: ['16 de junio de 1955', 'Golpe militar de septiembre', 'Inicio de la proscripción'],
      },
    ],
    primaryQuote: {
      label: 'Verdad Nº 18 — Plaza de Mayo, 17 de octubre de 1950',
      text: '«Queremos una Argentina socialmente justa, económicamente libre y políticamente soberana.»',
      source: 'Las Veinte Verdades del Justicialismo — El Historiador / Archivo documental',
    },
    keyQuotes: [
      {
        label: 'Verdad Nº 1',
        text: '«La verdadera democracia es aquella donde el gobierno hace lo que el pueblo quiere y defiende un solo interés: el del pueblo.»',
        source: '1950',
      },
      {
        label: 'Verdad Nº 4',
        text: '«No existe para el Peronismo más que una sola clase de hombres: los que trabajan.»',
        source: '1950',
      },
      {
        label: 'Verdad Nº 8',
        text: '«Primero la Patria, después el Movimiento y luego los Hombres.»',
        source: '1950',
      },
      {
        label: 'Verdad Nº 20',
        text: '«Somos lo que las veinte verdades peronistas dicen.»',
        source: '1950',
      },
    ],
    sources: [
      {
        title: 'Discursos de Perón y Eva Perón (1946–1955)',
        repository: 'AGN Argentina',
        format: 'Audiovisual',
        description: 'Rollos fílmicos restaurados de actos del 1º de Mayo y voto femenino.',
        url: 'https://www.youtube.com/@AGNArgentina',
      },
      {
        title: 'Ley 13.010 y legislación social',
        repository: 'InfoLEG',
        format: 'Documento',
        description: 'Normativa laboral, previsional y derechos políticos del período.',
        url: 'https://www.argentina.gob.ar/normativa',
      },
    ],
    perspectives: [
      {
        id: 'doctrinaria',
        label: 'Lectura social',
        attribution: 'Tradición justicialista e historiografía social',
        summary: 'Destaca la redistribución del ingreso, la expansión de salud y educación técnica y la ampliación ciudadana.',
        points: [
          'Las tres banderas redefinieron el contrato social argentino.',
          'Inclusión irreversible de las mujeres y los trabajadores rurales.',
        ],
      },
      {
        id: 'liberal',
        label: 'Crítica institucional',
        attribution: 'Historiografía liberal y análisis económicos críticos',
        summary: 'Cuestiona el personalismo, el control de prensa y universidades, y las distorsiones del IAPI.',
        points: [
          'Presiones sobre la Corte Suprema, partidos opositores y medios independientes.',
          'Adoctrinamiento en textos escolares y conflicto con universidades y la Iglesia (documentado también en El Historiador).',
          'Emisión monetaria y estancamiento exportador hacia 1950–1952.',
        ],
      },
      {
        id: 'izquierda',
        label: 'Desde la izquierda',
        attribution: 'Análisis marxistas y revisionismo crítico',
        summary: 'Reconoce mejoras materiales pero señala que la verticalidad partidaria limitó la autonomía obrera.',
        points: [
          'Armonización capital-trabajo sin alterar la gran propiedad privada.',
          'Conflictos con huelgas autónomas durante el ajuste de 1950–1952.',
        ],
      },
    ],
  },
  {
    id: 'proscripcion-resistencia',
    catalogCode: 'ACTO 03',
    eraLabel: 'Proscripción y Resistencia',
    years: '1955 — 1972',
    displayYear: '1955—72',
    title: 'Prohibido por decreto, unido desde abajo',
    hook: 'Dieciocho años sin poder votar al peronismo ni nombrar a Perón o a Evita. Ni el secuestro de su cuerpo ni los fusilamientos lograron quebrar la unidad de la Resistencia.',
    accentHex: '#d97757',
    doctrinalTakeaway:
      'Si el peronismo hubiera sido solo propaganda o clientelismo, habría desaparecido en 1955. Lo proscribieron 18 años, fusilaron militantes y secuestraron el cuerpo de Evita, y aun así sobrevivió porque vivía en la memoria material de cada fábrica y cada barrio.',
    heroImage: {
      src: withBase('/images/plaza-de-mayo.jpg'),
      alt: 'Plaza de Mayo durante los años de proscripción',
      credit: 'Archivo General de la Nación · Wikimedia Commons',
      objectPosition: 'center 35%',
    },
    portraits: [
      {
        src: withBase('/images/eva-peron.jpg'),
        alt: 'Retrato de Eva Perón',
        caption: 'Eva Perón · Secuestro y ocultamiento de su cuerpo (1955–1971)',
        credit: 'AGN · Wikimedia Commons',
        speed: -44,
      },
      {
        src: withBase('/images/john-william-cooke.jpg'),
        alt: 'Retrato de John William Cooke',
        caption: 'John William Cooke · Delegado de la Resistencia Peronista',
        credit: 'Wikimedia Commons',
        speed: 38,
      },
      {
        src: withBase('/images/plaza-de-mayo.jpg'),
        alt: 'Plaza de Mayo en la etapa de proscripción',
        caption: '1955–1972 · Dieciocho años de proscripción y movilización obrera',
        credit: 'AGN · Wikimedia Commons',
        speed: -34,
      },
    ],
    milestones: [
      {
        year: 'NOV 1955 – MAR 1956',
        title: 'El robo del cuerpo de Evita y el Decreto 4161',
        detail: 'El 22 de noviembre de 1955, un comando militar al mando del teniente coronel Carlos Eugenio Moori Koenig secuestró el cadáver embalsamado de Eva Perón de la CGT. Como documentan Felipe Pigna («Lo pasado, pensado» / «El Historiador») y Tomás Eloy Martínez («Santa Evita»), el cuerpo permaneció oculto durante 16 años y fue enterrado bajo el nombre falso de «María Maggi de Magistris» en Milán hasta su devolución en 1971. En paralelo, el Decreto-Ley 4161 de marzo de 1956 prohibió hasta pronunciar los nombres de Perón y Evita.',
        photo: {
          src: withBase('/images/eva-peron.jpg'),
          alt: 'Retrato de Eva Perón',
          caption: 'Eva Perón · Secuestro de su cuerpo (1955) y Decreto 4161 (1956)',
          credit: 'AGN · Wikimedia Commons',
        },
        founded: ['Secuestro del cuerpo de Evita (1955)', 'Decreto-Ley 4161 (1956)', '16 años de ocultamiento'],
      },
      {
        year: 'JUN 1956',
        title: 'Los fusilamientos de 1956 y «Operación Masacre»',
        detail: 'Tras el levantamiento cívico-militar del general Juan José Valle contra la dictadura de Aramburu, fuerzas policiales ejecutaron clandestinamente a civiles en los basurales de José León Suárez la noche del 9 al 10 de junio de 1956 —antes de regir la ley marcial— y fusilaron a Valle el 12 de junio. Rodolfo Walsh inmortalizó esa trama en «Operación Masacre» (1957), y tanto Felipe Pigna como Norberto Galasso señalan ese episodio como el debut de la violencia estatal sistemática contra el peronismo proscrito.',
        photo: {
          src: withBase('/images/plaza-de-mayo.jpg'),
          alt: 'Vista de Plaza de Mayo y Casa Rosada',
          caption: 'Junio de 1956 · Levantamiento del Gral. Valle y José León Suárez',
          credit: 'AGN · Wikimedia Commons',
        },
        founded: ['Levantamiento del Gral. Valle', 'José León Suárez (jun. 1956)', 'Operación Masacre (R. Walsh)'],
      },
      {
        year: '1956–1968',
        title: 'La Resistencia Peronista: unidad desde las fábricas',
        detail: 'Sin partido legal ni conducción local unificada, la unidad se sostuvo desde abajo: comisiones internas fabriles, voto en blanco masivo, huelgas, sabotajes y la organización clandestina encabezada por John William Cooke. Como analiza el historiador británico Daniel James en «Resistencia e integración», esa base obrera forjó programas propios como La Falda (1957) y Huerta Grande (1962), defendiendo su identidad social frente a la proscripción.',
        photo: {
          src: withBase('/images/john-william-cooke.jpg'),
          alt: 'Retrato de John William Cooke',
          caption: 'John William Cooke · Resistencia en fábricas y comisiones internas',
          credit: 'Wikimedia Commons',
        },
        founded: ['Comisiones internas fabriles', 'La Falda (1957) y Huerta Grande (1962)', 'Voto en blanco'],
      },
      {
        year: '1969–1972',
        title: 'Del Cordobazo al «Luche y Vuelve»',
        detail: 'El Cordobazo de mayo de 1969 aceleró el desgaste del régimen militar y abrió paso a la campaña «Luche y Vuelve», coronada con el regreso transitorio de Perón el 17 de noviembre de 1972. Durante 18 años, la proscripción funcionó como un paraguas de unidad entre el sindicalismo ortodoxo y la juventud radicalizada —un equilibrio que se rompería apenas el movimiento volvió al poder en 1973.',
        photo: {
          src: withBase('/images/plaza-de-mayo.jpg'),
          alt: 'Plaza de Mayo en movilización popular',
          caption: '1969–1972 · Cordobazo, «Luche y Vuelve» y retorno de 1972',
          credit: 'AGN · Wikimedia Commons',
        },
        founded: ['Cordobazo (1969)', 'Consigna «Luche y Vuelve»', '17 de noviembre de 1972'],
      },
    ],
    primaryQuote: {
      label: 'Rodolfo Walsh — Operación Masacre (1957)',
      text: '«Hay un fusilado que vive.»',
      source: 'Investigación sobre los fusilamientos clandestinos de José León Suárez (junio de 1956)',
    },
    sources: [
      {
        title: 'El robo del cuerpo de Evita, el Decreto 4161 y 1956',
        repository: 'El Historiador (Felipe Pigna)',
        format: 'Educativo',
        description: 'Artículos y fuentes documentales sobre el secuestro del cadáver de Eva Perón y los fusilamientos de junio de 1956.',
        url: 'https://www.elhistoriador.com.ar',
      },
      {
        title: 'Registros de la proscripción y el retorno de 1972',
        repository: 'Archivo RTA',
        format: 'Audiovisual',
        description: 'Material de época sobre la proscripción política y la llegada de Perón a Ezeiza en noviembre de 1972.',
        url: 'https://www.archivorta.com.ar',
      },
      {
        title: 'Documentales sobre Resistencia Peronista y Cordobazo',
        repository: 'Canal Encuentro',
        format: 'Educativo',
        description: 'Ciclos históricos sobre proscripción, movimiento obrero y puebladas de fines de los sesenta.',
        url: 'https://www.youtube.com/@canalencuentro',
      },
    ],
    perspectives: [
      {
        id: 'doctrinaria',
        label: 'Identidad y resistencia popular',
        attribution: 'Norberto Galasso, Felipe Pigna y memorias sindicales',
        summary: 'Destaca que ni el secuestro del cuerpo de Evita, ni el Decreto 4161, ni los fusilamientos lograron borrar la identidad popular sostenida en fábricas y barrios.',
        points: [
          'La proscripción convirtió al peronismo en una cultura de resistencia más allá de las estructuras partidarias.',
          'La unidad bajo «Luche y Vuelve» permitió imponer la salida electoral sin vetos en 1973.',
        ],
      },
      {
        id: 'liberal',
        label: 'Inestabilidad y empate hegemónico',
        attribution: 'Daniel James («Resistencia e integración») y Juan Carlos Torre',
        summary: 'Analiza cómo la exclusión del partido mayoritario deslegitimó al sistema político argentino entre 1955 y 1973, generando un empate entre proscripción militar y veto sindical.',
        points: [
          'Sin el peronismo en las urnas, ningún gobierno civil ni militar logró estabilidad duradera.',
          'El sindicalismo alternó entre la resistencia combativa de base y la negociación pragmática con el poder.',
        ],
      },
      {
        id: 'izquierda',
        label: 'Radicalización obrera y juvenil',
        attribution: 'Programas de La Falda (1957), Huerta Grande (1962) y análisis clasistas',
        summary: 'Subraya la autonomía de las comisiones internas y el giro clasista y antiimperialista de los programas obreros, que luego chocarían con la conducción ortodoxa.',
        points: [
          'La Falda y Huerta Grande plantearon control obrero y nacionalizaciones por fuera de la burocracia sindical.',
          'Tras el Cordobazo, la confluencia obrera y estudiantil desbordó los límites de la conciliación de clases.',
        ],
      },
    ],
  },
  {
    id: 'proscripcion-retorno',
    catalogCode: 'ACTO 04',
    eraLabel: 'Retorno, Ruptura y Triple A',
    years: '1973 — 1976',
    displayYear: '1973—76',
    title: 'El regreso del exilio y la fractura más oscura',
    hook: 'Cuando cayó la proscripción en 1973, la unidad forjada en la Resistencia estalló por dentro: Ezeiza, el giro autoritario, la Triple A y la antesala del golpe de 1976.',
    accentHex: '#e07a5f',
    doctrinalTakeaway:
      'La doctrina no exige esconder los capítulos oscuros: Ezeiza y la Triple A muestran el costo trágico de la fractura interna y del aparato paraestatal cuando faltó conducción. Hacerse cargo de esa herida es lo que nos permite defender la democracia y el Pacto Social sin hipocresía.',
    heroImage: {
      src: withBase('/images/peron-1973.png'),
      alt: 'Asunción presidencial de Juan Domingo Perón en 1973',
      credit: 'Archivo General de la Nación · Wikimedia Commons',
      objectPosition: 'center 30%',
    },
    portraits: [
      {
        src: withBase('/images/john-william-cooke.jpg'),
        alt: 'Retrato de John William Cooke',
        caption: 'John William Cooke · Delegado de la Resistencia Peronista',
        credit: 'Wikimedia Commons',
        speed: -44,
      },
      {
        src: withBase('/images/peron-1973.png'),
        alt: 'Juan Domingo Perón asumiendo su tercera presidencia en 1973',
        caption: '12 de octubre de 1973 · Tercera presidencia de Perón',
        credit: 'AGN · Wikimedia Commons',
        speed: 38,
      },
      {
        src: withBase('/images/jose-ignacio-rucci.jpg'),
        alt: 'José Ignacio Rucci en 1972',
        caption: 'José Ignacio Rucci · Secretario General de la CGT',
        credit: 'Wikimedia Commons',
        speed: -36,
      },
    ],
    milestones: [
      {
        year: 'MAR 1973',
        title: 'Fin de 18 años de proscripción',
        detail: 'Después de casi dos décadas de prohibición y elecciones tuteladas, Héctor J. Cámpora gana en marzo de 1973 y abre la puerta para que la mayoría vuelva a elegir sin proscripciones.',
        photo: {
          src: withBase('/images/hector-campora.png'),
          alt: 'Retrato de Héctor José Cámpora',
          caption: 'Héctor J. Cámpora · Presidente de la Nación (1973)',
          credit: 'AGN · Wikimedia Commons',
        },
        founded: ['Triunfo del FREJULI', 'Retorno a la legalidad'],
      },
      {
        year: 'MAY–SEP 1973',
        title: 'Pacto Social, Ezeiza y el asesinato de Rucci',
        detail: 'Con José Ignacio Rucci en la CGT se firma el Pacto Social para frenar la inflación sin destruir el salario. Pero el 20 de junio de 1973 la Masacre de Ezeiza rompe el regreso definitivo de Perón, y el asesinato de Rucci en septiembre quiebra el equilibrio interno del movimiento.',
        photo: {
          src: withBase('/images/jose-ignacio-rucci.jpg'),
          alt: 'José Ignacio Rucci en 1972',
          caption: 'José Ignacio Rucci · Pacto Social, Ezeiza y septiembre de 1973',
          credit: 'Wikimedia Commons',
        },
        founded: ['Pacto Social (1973)', 'Masacre de Ezeiza', 'Asesinato de Rucci'],
      },
      {
        year: 'OCT 1973 – 1974',
        title: 'Tercera presidencia, «Documento Reservado» y Estado dual',
        detail: 'Perón gana con el 62% de los votos e impulsa la Ley de Contrato de Trabajo y el Modelo Argentino. Pero tras el crimen de Rucci, el Consejo Superior difunde el «Documento Reservado» declarando la guerra contra la «infiltración marxista», reforma el Código Penal e interviene provincias. Como analiza Marina Franco, se consolidó un «Estado dual» donde convivieron herramientas legales de represión con estructuras clandestinas y consentimiento tácito desde la cúpula.',
        photo: {
          src: withBase('/images/peron-1973.png'),
          alt: 'Juan Domingo Perón asumiendo su tercera presidencia en 1973',
          caption: '12 de octubre de 1973 · Tercera presidencia y giro autoritario',
          credit: 'AGN · Wikimedia Commons',
        },
        founded: ['Documento Reservado (1973)', 'Reforma del Código Penal', 'Ley de Contrato de Trabajo', 'Estado dual'],
      },
      {
        year: '1973–1974',
        title: 'López Rega, la Triple A y la ruptura del 1º de Mayo',
        detail: 'Desde el Ministerio de Bienestar Social, José López Rega montó la Alianza Anticomunista Argentina (Triple A) con fondos públicos y jefes policiales para perseguir militantes, artistas, curas y sindicalistas; el 1º de mayo de 1974 Perón rompió abiertamente con la Juventud Peronista en Plaza de Mayo. Felipe Pigna («Lo pasado, pensado») sostiene que, más allá de López Rega, la responsabilidad política última fue de Perón por darle semejante poder, mientras Marcelo Larraquy («López Rega: El peronismo y la Triple A») documenta ese aparato parapolicial como prólogo directo del terrorismo de Estado.',
        photo: {
          src: withBase('/images/plaza-de-mayo.jpg'),
          alt: 'Plaza de Mayo el 1º de mayo de 1974',
          caption: '1º de mayo de 1974 · Ruptura en Plaza de Mayo y avance de la Triple A',
          credit: 'AGN · Wikimedia Commons',
        },
        founded: ['Triple A (Bienestar Social)', '1º de Mayo de 1974', 'Depuración ideológica'],
      },
      {
        year: '1974–1976',
        title: 'Muerte de Perón, Isabel y la antesala del golpe',
        detail: 'Tras la muerte de Perón el 1º de julio de 1974, el gobierno de Isabel Perón y López Rega sin frenos desató la escalada masiva de la Triple A y la crisis económica del «Rodrigazo» (1975). Mientras Norberto Galasso («Perón: Exilio, resistencia, retorno y muerte») atribuye ese salto criminal a la autonomía del loperegismo tras la muerte del líder, María Seoane, Marcelo Larraquy y Marina Franco señalan cómo la espiral entre violencia parapolicial y organizaciones armadas naturalizó los métodos del terrorismo de Estado y allanó el terreno hacia el golpe del 24 de marzo de 1976.',
        photo: {
          src: withBase('/images/plaza-de-mayo.jpg'),
          alt: 'Plaza de Mayo entre 1974 y 1976',
          caption: '1974–1976 · Presidencia de Isabel Perón, Rodrigazo y antesala de 1976',
          credit: 'Wikimedia Commons',
        },
        founded: ['Muerte de Perón (jul. 1974)', 'Escalada de la Triple A', 'Rodrigazo (1975)', 'Antesala del 24 de marzo'],
      },
    ],
    primaryQuote: {
      label: 'Mensaje ante el Congreso Nacional — 1º de mayo de 1974',
      text: '«El Modelo Argentino precisa la naturaleza de la democracia a la cual aspiramos, concibiendo a nuestra Argentina como una democracia social.»',
      source: 'Proyecto Nacional, 1974 — Archivo Histórico de RTA',
    },
    sources: [
      {
        title: 'Regreso de 1973 y discursos de 1974',
        repository: 'Archivo RTA',
        format: 'Audiovisual',
        description: 'Coberturas de Canal 7 sobre el retorno, el Pacto Social y el 12 de junio de 1974.',
        url: 'https://www.archivorta.com.ar',
      },
      {
        title: 'Documentales sobre Resistencia y Cordobazo',
        repository: 'Canal Encuentro',
        format: 'Educativo',
        description: 'Ciclos históricos sobre proscripción y movimiento obrero.',
        url: 'https://www.youtube.com/@canalencuentro',
      },
      {
        title: 'El regreso de 1973, el Documento Reservado y la Triple A',
        repository: 'El Historiador (Felipe Pigna)',
        format: 'Educativo',
        description: 'Artículos y documentos sobre Ezeiza, el tercer gobierno de Perón y el accionar parapolicial de López Rega.',
        url: 'https://www.elhistoriador.com.ar',
      },
    ],
    perspectives: [
      {
        id: 'doctrinaria',
        label: 'Resistencia y lectura matizada',
        attribution: 'Norberto Galasso («Perón: Exilio, resistencia, retorno y muerte») y memorias sindicales',
        summary: 'Destaca que la proscripción fortaleció la identidad popular, el Pacto Social y el Modelo Argentino, y sostiene que el salto criminal masivo de la Triple A ocurrió tras la muerte de Perón por autonomía del loperegismo y sectores policiales.',
        points: [
          'Sin el peronismo, el sistema político careció de legitimidad estable durante 18 años.',
          'El volumen principal de crímenes de la Triple A se desató bajo Isabel Perón, ya sin el freno político del líder.',
        ],
      },
      {
        id: 'liberal',
        label: 'Responsabilidad política y Estado dual',
        attribution: 'Felipe Pigna («Lo pasado, pensado»), Marcelo Larraquy y Marina Franco',
        summary: 'Señala que la responsabilidad política última fue de Perón por avalar el «Documento Reservado» y darle poder estatal a López Rega, consolidando un «Estado dual» cuya violencia parapolicial funcionó como prólogo del terrorismo de Estado.',
        points: [
          'El Ministerio de Bienestar Social financió y cubrió la Triple A con fondos públicos y jefes policiales.',
          'Convivieron reformas legales represivas con impunidad para los escuadrones parapoliciales.',
        ],
      },
      {
        id: 'izquierda',
        label: 'Ruptura y espiral de violencia',
        attribution: 'María Seoane y debates historiográficos de los años 70',
        summary: 'Analiza el choque frontal entre la Tendencia Revolucionaria y la ortodoxia sindical (consumado el 1º de mayo de 1974) y cómo la espiral cruzada entre organizaciones armadas, Triple A y crisis económica del «Rodrigazo» despejó el camino al golpe de 1976.',
        points: [
          'Ruptura abierta en Plaza de Mayo el 1º de mayo de 1974 y expulsión de la juventud combativa.',
          'La naturalización de secuestros y listas negras anticipó la metodología de la dictadura militar.',
        ],
      },
    ],
  },
  {
    id: 'nota-transicion',
    catalogCode: 'ACTO 05',
    eraLabel: 'Dictadura y Giro de los 90',
    years: '1976 — 2002',
    displayYear: '1976—02',
    title: 'De la deuda de la dictadura al giro de los 90',
    hook: 'La dictadura de 1976 multiplicó casi por seis la deuda externa y desmanteló la industria; luego, el propio PJ aplicó la Convertibilidad y privatizaciones que estallaron en 2001.',
    accentHex: '#94a3b8',
    doctrinalTakeaway:
      'La deuda externa que condicionó décadas no la inventó el peronismo: la multiplicó la dictadura de 1976 para disciplinar a la clase obrera. Y los años 90 dejan una lección doctrinaria clara: usar el sello del PJ para privatizar y desindustrializar es traicionar las tres banderas.',
    heroImage: {
      src: withBase('/images/plaza-de-mayo.jpg'),
      alt: 'Vista histórica de Plaza de Mayo y Casa Rosada',
      credit: 'Wikimedia Commons',
      objectPosition: 'center 50%',
    },
    portraits: [
      {
        src: withBase('/images/saul-ubaldini.png'),
        alt: 'Retrato de Saúl Ubaldini',
        caption: 'Saúl Ubaldini · Conducción de la CGT en dictadura y democracia',
        credit: 'Wikimedia Commons',
        speed: -42,
      },
      {
        src: withBase('/images/antonio-cafiero.jpg'),
        alt: 'Antonio Cafiero, Gobernador de Buenos Aires',
        caption: 'Antonio Cafiero · Referente de la Renovación Peronista',
        credit: 'Wikimedia Commons',
        speed: 38,
      },
    ],
    milestones: [
      {
        year: '1976–1983',
        title: 'Dictadura, Martínez de Hoz y el salto de la deuda',
        detail: 'Bajo el terrorismo de Estado, el ministro José Alfredo Martínez de Hoz aplicó la reforma financiera de 1977 («bicicleta financiera») y una apertura importadora que desindustrializó el país. Como documentan Eduardo Basualdo y Mario Rapoport, la deuda externa saltó de ~US$ 7.800 millones en 1976 a más de US$ 45.000 millones en 1983, agravada por la estatización de la deuda privada en 1982.',
        photo: {
          src: withBase('/images/plaza-de-mayo.jpg'),
          alt: 'Plaza de Mayo durante la última dictadura militar',
          caption: '1976–1983 · Valorización financiera, desindustrialización y deuda externa',
          credit: 'AGN · Wikimedia Commons',
        },
        founded: ['Terrorismo de Estado', 'Deuda: US$ 7.800M → 45.000M', 'Estatización deuda privada (1982)'],
      },
      {
        year: '1982–1989',
        title: 'CGT y lucha sindical en los 80',
        detail: 'En plena salida de la dictadura, Saúl Ubaldini puso el cuerpo en la calle bajo la consigna «Paz, Pan y Trabajo» y encabezó trece paros generales para defender el salario y las paritarias.',
        photo: {
          src: withBase('/images/saul-ubaldini.png'),
          alt: 'Retrato de Saúl Ubaldini',
          caption: 'Saúl Ubaldini · Conducción de la CGT en dictadura y democracia',
          credit: 'Wikimedia Commons',
        },
        founded: ['Marchas Paz, Pan y Trabajo', 'Defensa de paritarias y salario'],
      },
      {
        year: '1985–1989',
        title: 'La Renovación Peronista',
        detail: 'Antonio Cafiero impulsó el voto directo de los afiliados y democratizó el partido por dentro, demostrando que el peronismo también sabía renovarse en democracia.',
        photo: {
          src: withBase('/images/antonio-cafiero.jpg'),
          alt: 'Antonio Cafiero, Gobernador de Buenos Aires',
          caption: 'Antonio Cafiero · Referente de la Renovación Peronista',
          credit: 'Wikimedia Commons',
        },
        founded: ['Elecciones internas directas', 'Renovación institucional del PJ'],
      },
      {
        year: '1989–1995',
        title: 'Carlos Menem, Convertibilidad y privatizaciones',
        detail: 'Tras las hiperinflaciones de 1989–1990, Carlos Menem (electo por el PJ) y Domingo Cavallo sancionaron la Ley de Convertibilidad (1991, 1 peso = 1 dólar) y privatizaron ENTel, YPF, Aerolíneas y el sistema previsional (AFJP). La inflación cayó de golpe, pero la desindustrialización y el «Efecto Tequila» llevaron el desempleo al 18,4% en mayo de 1995.',
        photo: {
          src: withBase('/images/plaza-de-mayo.jpg'),
          alt: 'Plaza de Mayo durante los años noventa',
          caption: '1989–1995 · Convertibilidad, privatizaciones y desempleo récord',
          credit: 'Wikimedia Commons',
        },
        founded: ['Convertibilidad (1991)', 'Privatizaciones (YPF, ENTel, AFJP)', 'Desempleo 18,4% (may. 1995)'],
      },
      {
        year: '1998–2001',
        title: 'Recesión, «corralito» y estallido de diciembre de 2001',
        detail: 'Atrapada en un tipo de cambio fijo tras las crisis de Rusia y Brasil, la economía entró en recesión crónica y endeudamiento creciente entre el final de Menem y el gobierno de Fernando de la Rúa, desembocando en el «corralito» y el estallido social del 19 y 20 de diciembre de 2001.',
        photo: {
          src: withBase('/images/plaza-de-mayo.jpg'),
          alt: 'Plaza de Mayo en la crisis de 2001',
          caption: '1998–2001 · Agotamiento de la Convertibilidad y estallido de 2001',
          credit: 'Wikimedia Commons',
        },
        founded: ['Recesión crónica (1998–2001)', 'Corralito bancario', 'Estallido de diciembre de 2001'],
      },
    ],
    primaryQuote: {
      label: 'Síntesis politológica',
      text: '«El peronismo demostró ser una cultura política de enorme plasticidad pragmática, capaz de albergar programas antagónicos bajo una misma estructura territorial.»',
      source: 'Lectura comparada de Marcelo Cavarozzi y Liliana De Riz',
    },
    sources: [
      {
        title: 'Archivo de la transición democrática y 2001',
        repository: 'Archivo RTA',
        format: 'Audiovisual',
        description: 'Coberturas públicas desde 1983 hasta la crisis de diciembre de 2001.',
        url: 'https://www.archivorta.com.ar',
      },
      {
        title: 'Secuencias sobre historia reciente',
        repository: 'Educ.ar',
        format: 'Educativo',
        description: 'Material pedagógico sobre reforma del Estado y crisis social.',
        url: 'https://www.educ.ar',
      },
    ],
    perspectives: [
      {
        id: 'doctrinaria',
        label: 'Ruptura doctrinaria',
        attribution: 'Peronismo ortodoxo, sindicalismo disidente y progresismo',
        summary: 'Considera las privatizaciones y la desregulación laboral una ruptura con las tres banderas históricas.',
        points: [
          'Desmantelamiento de empresas creadas en el primer peronismo.',
          'Desempleo estructural y fragmentación obrera.',
        ],
      },
      {
        id: 'liberal',
        label: 'Mutación pragmática',
        attribution: 'Marcelo Cavarozzi y Liliana De Riz',
        summary: 'Explica los 90 como adaptación pragmática de la maquinaria partidaria frente a la hiperinflación de 1989.',
        points: [
          'Sostén electoral en sectores populares y gobernadores provinciales.',
          'Continuidad del liderazgo presidencial fuerte y redes del PJ.',
        ],
      },
      {
        id: 'izquierda',
        label: 'Valorización financiera (1976–2001)',
        attribution: 'Eduardo Basualdo y Mario Rapoport',
        summary: 'Analiza el ciclo completo desde Martínez de Hoz hasta 2001 como un patrón de valorización financiera, endeudamiento y desindustrialización que quebró el tejido laboral.',
        points: [
          'La estatización de la deuda privada en 1982 y las privatizaciones de los 90 transfirieron recursos públicos al capital concentrado.',
          'Emergencia de movimientos territoriales y piqueteros fuera de los sindicatos clásicos.',
        ],
      },
    ],
  },
  {
    id: 'ciclo-2003-2015',
    catalogCode: 'ACTO 06',
    eraLabel: 'Ciclo 2003–2015',
    years: '2003 — 2015',
    displayYear: '2003—15',
    title: 'Néstor, Cristina y la pelea por el siglo XXI',
    hook: 'Del país quebrado de 2001 a satélites propios, universidades nuevas y paritarias — sin esconder la inflación, el cepo y el debate que divide aguas hoy.',
    accentHex: '#5cc0ff',
    doctrinalTakeaway:
      'Después del estallido de 2001, el ciclo 2003–2015 probó que la doctrina sigue funcionando en el siglo XXI: desendeudamiento con el FMI, paritarias, AUH, moratoria previsional, CONICET y ARSAT. Reconocer sus límites del tramo final no anula que volvió a poner al Estado del lado del trabajo.',
    heroImage: {
      src: withBase('/images/plaza-de-mayo.jpg'),
      alt: 'Plaza de Mayo y Casa Rosada en el ciclo 2003-2015',
      credit: 'Wikimedia Commons',
      objectPosition: 'center 62%',
    },
    portraits: [
      {
        src: withBase('/images/nestor-kirchner.jpg'),
        alt: 'Néstor Kirchner en retrato presidencial oficial',
        caption: 'Néstor Kirchner · Presidencia 2003–2007',
        credit: 'Casa Rosada · Wikimedia Commons',
        speed: -50,
      },
      {
        src: withBase('/images/cristina-kirchner.jpg'),
        alt: 'Cristina Fernández de Kirchner en cadena nacional de 2010',
        caption: 'Cristina Fernández de Kirchner · Presidencias 2007–2015',
        credit: 'Casa Rosada · Wikimedia Commons',
        speed: 48,
      },
    ],
    milestones: [
      {
        year: '2003–2006',
        title: 'Salida de 2001, Desendeudamiento y Paritarias',
        detail: 'En 2003 la Argentina venía de su peor colapso económico. Se reestructuró la deuda, se le pagó al FMI para recuperar margen de decisión y volvieron las paritarias libres para que el salario discutiera de igual a igual.',
        photo: {
          src: withBase('/images/nestor-kirchner.jpg'),
          alt: 'Néstor Kirchner en retrato presidencial oficial',
          caption: 'Néstor Kirchner · Presidencia 2003–2007',
          credit: 'Casa Rosada · Wikimedia Commons',
        },
        founded: [
          'Canje de deuda 2005',
          'Pago total al FMI (2006)',
          'Paritarias libres',
          'Recuperación del empleo',
        ],
      },
      {
        year: '2003–2007',
        title: 'Memoria, Verdad, Justicia y Corte Suprema',
        detail: 'Se renovó la Corte Suprema con audiencias públicas, cayeron las leyes de impunidad y el Estado volvió a juzgar los crímenes de la dictadura: la memoria dejó de ser un reclamo solitario para volverse política pública.',
        photo: {
          src: withBase('/images/nestor-kirchner.jpg'),
          alt: 'Néstor Kirchner en retrato presidencial oficial',
          caption: 'Néstor Kirchner · Derechos Humanos e instituciones',
          credit: 'Casa Rosada · Wikimedia Commons',
        },
        founded: [
          'Espacio Memoria (ex ESMA)',
          'Juicios de Lesa Humanidad',
          'Renovación de la Corte Suprema',
        ],
      },
      {
        year: '2008–2009',
        title: 'AUH, Jubilaciones Públicas y Aerolíneas',
        detail: 'La AUH garantizó un piso de ingresos para millones de chicos, se recuperó el sistema previsional público para jubilar a quienes trabajaron toda su vida sin aportes y se creó el Ministerio de Ciencia.',
        photo: {
          src: withBase('/images/cristina-kirchner.jpg'),
          alt: 'Cristina Fernández de Kirchner en cadena nacional de 2010',
          caption: 'Cristina Fernández de Kirchner · Presidencias 2007–2015',
          credit: 'Casa Rosada · Wikimedia Commons',
        },
        founded: [
          'Asignación Universal por Hijo (AUH)',
          'Fin de las AFJP (SIPA) y moratorias',
          'Recuperación de Aerolíneas',
          'Ministerio de Ciencia y Tecnología',
        ],
      },
      {
        year: '2010–2015',
        title: 'ARSAT, Conectar Igualdad, YPF y Derechos Civiles',
        detail: 'Argentina puso dos satélites propios en órbita, repartió netbooks en escuelas públicas, abrió universidades en el conurbano, recuperó el 51% de YPF y aprobó el Matrimonio Igualitario y la Identidad de Género.',
        photo: {
          src: withBase('/images/cristina-kirchner.jpg'),
          alt: 'Cristina Fernández de Kirchner en mensaje oficial',
          caption: 'Ciclo 2010–2015 · Ciencia, energía y derechos civiles',
          credit: 'Casa Rosada · Wikimedia Commons',
        },
        founded: [
          'Satélites ARSAT-1 y ARSAT-2',
          'Conectar Igualdad',
          '51% de YPF y nuevas universidades',
          'Matrimonio Igualitario e Identidad de Género',
        ],
      },
      {
        year: '2011–2015',
        title: 'Tensiones económicas, corrupción y balance en disputa',
        detail: 'Pero el ciclo también dejó deudas reales que explican muchas críticas de hoy: inflación persistente, cepo cambiario, déficit energético, intervención del INDEC y causas de corrupción en obra pública (como Vialidad), donde chocan el reclamo de rendición de cuentas y las denuncias de «lawfare». Entender esa tensión completa es clave para no comprar ningún relato cerrado.',
        photo: {
          src: withBase('/images/plaza-de-mayo.jpg'),
          alt: 'Vista histórica de Plaza de Mayo y Casa Rosada',
          caption: 'Plaza de Mayo · Balance económico e institucional 2003–2015',
          credit: 'Wikimedia Commons',
        },
        founded: [
          'Inflación y cepo cambiario',
          'Litigio con fondos buitre',
          'Causas de corrupción y debate judicial',
        ],
      },
    ],
    primaryQuote: {
      label: 'Discurso de asunción — 25 de mayo de 2003',
      text: '«Vengo a proponerles un sueño: reconstruir nuestra propia identidad como pueblo y como Nación; vengo a proponerles un sueño que es la construcción de la verdad y la justicia.»',
      source: 'Asamblea Legislativa, 2003 — Archivo Histórico de RTA / Casa Rosada',
    },
    sources: [
      {
        title: 'Mensajes ante la Asamblea (2003–2015)',
        repository: 'Archivo RTA',
        format: 'Audiovisual',
        description: 'Discursos oficiales de Néstor y Cristina Kirchner en medios públicos.',
        url: 'https://www.archivorta.com.ar',
      },
      {
        title: 'Leyes de AUH, YPF y derechos civiles',
        repository: 'InfoLEG',
        format: 'Documento',
        description: 'Textos sancionados por el Congreso Nacional entre 2003 y 2015.',
        url: 'https://www.argentina.gob.ar/normativa',
      },
    ],
    perspectives: [
      {
        id: 'doctrinaria',
        label: 'Década ganada',
        attribution: 'Intelectuales afines y relato oficial del ciclo kirchnerista',
        summary: 'Plantea el cierre del neoliberalismo vía recuperación del Estado, empleo registrado, paritarias, inclusión previsional y ampliación de derechos.',
        points: [
          'Descenso de pobreza e indigencia frente al pico de 2002 y recomposición del salario real vía paritarias.',
          'Política de memoria, verdad y justicia, nuevas universidades, ARSAT, AUH y derechos civiles.',
          'Desendeudamiento externo y recuperación de empresas y fondos estratégicos (YPF, Aerolíneas, SIPA).',
        ],
      },
      {
        id: 'liberal',
        label: 'Balance crítico',
        attribution: '¿Década ganada? (Carlos Gervasoni y Enrique Peruzzotti, eds.)',
        summary: 'Atribuye el auge inicial al boom de precios de la soja y señala inflación crónica, cepo cambiario, intervención del INDEC y debilidad institucional.',
        points: [
          'Inflación persistente, cepo cambiario, estancamiento del empleo privado y déficit energético.',
          'Intervención del INDEC y deterioro de infraestructura ferroviaria y de transporte.',
          'Causas de corrupción en obra pública (como Vialidad) frente a la defensa oficialista que denuncia persecución judicial («lawfare»).',
          'Hiperpresidencialismo, discrecionalidad fiscal y tensiones con la división de poderes.',
        ],
      },
      {
        id: 'izquierda',
        label: 'Crítica de izquierda',
        attribution: 'Análisis marxistas y sociología del trabajo',
        summary: 'Reconoce mejoras frente a los 90 pero señala continuidad del extractivismo y cerca de un tercio de informalidad laboral al cierre del ciclo.',
        points: [
          'Dependencia de la renta agraria (soja) y megaminería sin cambio estructural profundo.',
          'Persistencia de la precarización laboral no registrada hacia 2015.',
          'Límites del neodesarrollismo para revertir la concentración económica.',
        ],
      },
    ],
  },
  {
    id: 'pendulo-actual',
    catalogCode: 'ACTO 07',
    eraLabel: 'El Péndulo Actual',
    years: '2015 — Presente',
    displayYear: '2015—26',
    title: 'La década que viviste vos',
    hook: 'De Cambiemos y la vuelta al FMI a la pandemia, la inflación de tres dígitos y el giro libertario: la historia reciente sin filtros ni excusas.',
    accentHex: '#a78bfa',
    doctrinalTakeaway:
      'No se puede peronizar el futuro escondiendo la inflación y los errores de 2019–2023, ni fingiendo que la deuda de 2018 o el ajuste actual son la salida. El desafío de hoy es volver a representar al laburante real —formal, informal y de plataformas— con estabilidad, producción y justicia social.',
    heroImage: {
      src: withBase('/images/plaza-de-mayo.jpg'),
      alt: 'Plaza de Mayo en la historia reciente argentina',
      credit: 'Wikimedia Commons',
      objectPosition: 'center 45%',
    },
    portraits: [
      {
        src: withBase('/images/alberto-fernandez.jpg'),
        alt: 'Retrato oficial de Alberto Fernández',
        caption: 'Alberto Fernández · Presidencia 2019–2023',
        credit: 'Casa Rosada · Wikimedia Commons',
        speed: -44,
      },
      {
        src: withBase('/images/sergio-massa.jpg'),
        alt: 'Sergio Massa en acto oficial',
        caption: 'Sergio Massa · Economía y Balotaje 2023',
        credit: 'Ministerio de Economía · Wikimedia Commons',
        speed: 36,
      },
      {
        src: withBase('/images/axel-kicillof.jpg'),
        alt: 'Axel Kicillof, Gobernador de Buenos Aires',
        caption: 'Axel Kicillof · Gobernador de Buenos Aires',
        credit: 'Wikimedia Commons',
        speed: -34,
      },
    ],
    milestones: [
      {
        year: '2015–2019',
        title: 'Giro de Cambiemos y vuelta al FMI',
        detail: 'Mauricio Macri gana el balotaje de 2015, levanta el cepo y apuesta a la apertura financiera. Tras la crisis cambiaria de 2018 vuelve al FMI con el préstamo más grande de su historia; la caída del salario real abre paso al regreso del peronismo unido en 2019.',
        photo: {
          src: withBase('/images/plaza-de-mayo.jpg'),
          alt: 'Plaza de Mayo y Casa Rosada en la historia reciente',
          caption: '2015–2019 · Alternancia política y retorno al FMI',
          credit: 'Wikimedia Commons',
        },
        founded: ['Balotaje 2015', 'Acuerdo con el FMI (2018)', 'Frente de Todos (2019)'],
      },
      {
        year: 'MAR 2020 · DNU 297',
        title: 'Pandemia sobre un país sin crédito',
        detail: 'Como documenta Felipe Pigna en «El Historiador» al repasar la fiebre amarilla de 1871 y la gripe española de 1918, las pandemias siempre aceleran crisis sociales y políticas. En marzo de 2020, el COVID-19 golpeó sobre dos años de recesión (2018–2019), deuda récord con el FMI, inflación del 53% y sin acceso al crédito externo: con el ASPO, Argentina casi solo pudo emitir pesos.',
        photo: {
          src: withBase('/images/alberto-fernandez.jpg'),
          alt: 'Retrato oficial de Alberto Fernández',
          caption: 'Marzo de 2020 · Decreto del ASPO y parate global',
          credit: 'Casa Rosada · Wikimedia Commons',
        },
        founded: ['DNU 297/2020 (ASPO)', 'Sin crédito externo', 'Emisión de emergencia'],
      },
      {
        year: '2020–2021',
        title: 'Salud pública, IFE, ATP y vacunación',
        detail: 'Para evitar el colapso sanitario y social, el Estado amplió más de 45% las camas de terapia intensiva, levantó hospitales modulares, alcanzó a ~9 millones de informales con el IFE y pagó parte del salario de ~2,5 millones de trabajadores privados vía ATP. En 2021 desplegó una de las campañas de vacunación gratuita más masivas de la región.',
        photo: {
          src: withBase('/images/plaza-de-mayo.jpg'),
          alt: 'Plaza de Mayo y Casa Rosada en la historia reciente',
          caption: '2020–2021 · Red sanitaria, IFE/ATP y vacunación masiva',
          credit: 'Ministerio de Salud / Wikimedia Commons',
        },
        founded: ['+45% camas UTI', 'IFE (~9M personas)', 'ATP (~2,5M salarios)', 'Vacunación masiva 2021'],
      },
      {
        year: '2020–2021',
        title: 'El espejo generacional y la fractura moral',
        detail: 'El PBI cayó 9,9% en 2020 (INDEC), cerraron miles de comercios y las escuelas pasaron casi todo el año sin presencialidad. Como analizan Pablo Semán y Nicolás Welschinger en «Está entre nosotros», la pandemia aceleró el auge del laburo en apps y reparto (Rappi, Uber) y la idea de salir adelante solo, mientras el vacunatorio VIP y la foto de Olivos quebraban la confianza en la dirigencia.',
        photo: {
          src: withBase('/images/alberto-fernandez.jpg'),
          alt: 'Retrato oficial de Alberto Fernández',
          caption: '2020–2021 · Caída del PBI (-9,9%), cierre escolar y quiebre de confianza',
          credit: 'Casa Rosada · Wikimedia Commons',
        },
        founded: ['PBI -9,9% (INDEC)', 'Escuelas cerradas', 'Auge de apps y reparto', 'Vacunatorio VIP y Olivos'],
      },
      {
        year: '2022–2023',
        title: 'Interna oficialista, Massa e inflación de tres dígitos',
        detail: 'El acuerdo con el FMI de 2022 parte la coalición entre presidente y vicepresidenta. Sergio Massa asume Economía para evitar el default, pero la inflación supera el 100% anual y más del 40% del empleo queda en la informalidad: el quiebre con buena parte de la juventud.',
        photo: {
          src: withBase('/images/sergio-massa.jpg'),
          alt: 'Sergio Massa en actividad oficial',
          caption: 'Sergio Massa · Crisis inflacionaria y balotaje 2023',
          credit: 'Ministerio de Economía · Wikimedia Commons',
        },
        founded: ['Inflación >100%', '+40% trabajo informal', 'Interna del Frente de Todos'],
      },
      {
        year: '2023–HOY',
        title: 'Giro libertario y el futuro abierto del peronismo',
        detail: 'Javier Milei gana el balotaje de 2023 con fuerte apoyo joven prometiendo dolarización y ajuste del Estado. La desaceleración inflacionaria convive con caída del consumo y disputas por la universidad pública y el trabajo. Desde Buenos Aires (Axel Kicillof) y nuevas camadas, el peronismo discute si logra dar respuestas a laburantes de apps, monotributistas y pymes.',
        photo: {
          src: withBase('/images/axel-kicillof.jpg'),
          alt: 'Axel Kicillof, Gobernador de Buenos Aires',
          caption: 'Axel Kicillof · El debate por el peronismo que viene',
          credit: 'Wikimedia Commons',
        },
        founded: ['Balotaje 2023', 'Debate laboral y universitario', 'Renovación pendiente'],
      },
    ],
    primaryQuote: {
      label: 'Balance contemporáneo · 2015–Presente',
      text: '«El desafío del siglo XXI ya no es repetir fórmulas de 1945 ni de 2003, sino construir respuestas reales para una generación que creció con inflación e informalidad.»',
      source: 'Síntesis del debate contemporáneo (Pablo Semán / Juan Carlos Torre)',
    },
    sources: [
      {
        title: 'Series de inflación, pobreza y empleo (2016–actualidad)',
        repository: 'INDEC',
        format: 'Documento',
        description: 'Informes oficiales de IPC, Cuentas Nacionales (PBI 2020), EPH (informalidad laboral) e incidencia de la pobreza.',
        url: 'https://www.indec.gob.ar',
      },
      {
        title: 'Sala de Situación COVID-19 y Campaña de Vacunación',
        repository: 'Ministerio de Salud',
        format: 'Documento',
        description: 'Datos oficiales de ampliación de camas UTI, evolución epidemiológica y cobertura de vacunación 2020–2021.',
        url: 'https://www.argentina.gob.ar/salud/coronavirus-COVID-19',
      },
      {
        title: 'Normativa de pandemia y reformas recientes',
        repository: 'InfoLEG',
        format: 'Documento',
        description: 'Decretos de IFE/ATP, leyes económicas y reformas laborales sancionadas.',
        url: 'https://www.argentina.gob.ar/normativa',
      },
      {
        title: 'Debates presidenciales 2015, 2019 y 2023',
        repository: 'Archivo RTA',
        format: 'Audiovisual',
        description: 'Registros públicos de los debates presidenciales y mensajes institucionales.',
        url: 'https://www.archivorta.com.ar',
      },
      {
        title: 'Historia de las pandemias y crisis sanitarias en Argentina',
        repository: 'El Historiador (Felipe Pigna)',
        format: 'Educativo',
        description: 'Artículos y análisis sobre la fiebre amarilla de 1871, la gripe española de 1918 y el rol del Estado frente a las pestes.',
        url: 'https://www.elhistoriador.com.ar',
      },
    ],
    perspectives: [
      {
        id: 'doctrinaria',
        label: 'Balance y autocrítica',
        attribution: 'Pablo Semán, Nicolás Welschinger («Está entre nosotros») y Juan Carlos Torre',
        summary: 'Señala el condicionamiento de la deuda de 2018 y la pandemia, pero reconoce que la interna oficialista y la inflación erosionaron el contrato con trabajadores y jóvenes.',
        points: [
          'El IFE/ATP amortiguó el parate de 2020, pero la emisión y los precios licuaron el salario real.',
          'Sin un programa para trabajadores informales, de plataformas y monotributistas, el movimiento perdió representación juvenil.',
        ],
      },
      {
        id: 'liberal',
        label: 'Crítica liberal-libertaria',
        attribution: 'Análisis de mercado y voto libertario de 2023',
        summary: 'Atribuye la crisis al déficit fiscal crónico, la emisión monetaria, el cepo y el tamaño del Estado, viendo el voto de 2023 como un rechazo a ese modelo.',
        points: [
          'Décadas de gasto público financiado con deuda o emisión destruyeron la moneda y el ahorro.',
          'La regulación laboral clásica encareció el empleo formal y empujó a millones a la informalidad.',
        ],
      },
      {
        id: 'izquierda',
        label: 'Crítica de izquierda',
        attribution: 'Análisis clasistas y movimientos sociales',
        summary: 'Cuestiona el acuerdo de 2022 con el FMI, la caída del salario real bajo gobiernos peronistas y no peronistas, y la persistencia de la precarización.',
        points: [
          'Tanto Cambiemos como el Frente de Todos terminaron administrando metas del FMI sobre los ingresos populares.',
          'La economía popular creció sin lograr revertir la pérdida de poder adquisitivo desde 2017.',
        ],
      },
    ],
  },
];

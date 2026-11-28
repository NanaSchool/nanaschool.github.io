// DATOS DE EJEMPLO / EXAMPLE DATA. Grade 7, learner Antonia.
// Course, unit and session names are examples. DBA numbers come from the
// official MEN documents; which unit uses which DBA is a proposal.
// Piano and Chelo titles are placeholders (`titlePlaceholder`).

export type Bilingual = { es: string; en: string };
export type ContentLanguage = "es" | "en";
export type MentorLabel = "mentor" | "maestro";

export type Source = {
  type: "DBA" | "orientación";
  doc: string;
  url: string;
  note?: string;
};

export type Session = {
  id: string;
  unitId: string;
  number: number;
  title: string;
  goal: string;
  evidence: string;
  status: "Not started";
};

export type Unit = {
  id: string;
  courseId: string;
  subjectId: string;
  number: number;
  title: string;
  status: "Idea";
  /** DBA numbers for this unit. null means none (yet). */
  dba: readonly number[] | null;
  dbaSource?: string;
  sessions: readonly Session[];
};

export type Course = {
  id: string;
  subjectId: string;
  /** "taller" = exactly one unit, no prerequisites. */
  kind: "curso" | "taller";
  title: string;
  titlePlaceholder: boolean;
  syllabusStatus: "Idea";
  units: readonly Unit[];
};

export type Subject = {
  id: string;
  name: Bilingual;
  /** Brand name, shown next to the official one. */
  friendlyName?: string;
  officialName?: Bilingual;
  /** Person ids. Empty means "Sin mentor todavía". */
  mentors: readonly string[];
  mentorLabel: MentorLabel;
  /** Language of the subject's content (titles, goals, guides). */
  contentLanguage: ContentLanguage;
  source: Source;
  dbaTotal: number;
  titlePlaceholder: boolean;
  courses: readonly Course[];
};

export const subjects: readonly Subject[] = [
  {
    id: "mat",
    name: { es: "Matemáticas", en: "Math" },
    mentors: ["nana", "patricia"],
    mentorLabel: "mentor",
    contentLanguage: "es",
    source: {
      type: "DBA",
      doc: "DBA Matemáticas V.2 (MEN, 2016)",
      url: "https://www.colombiaaprende.edu.co/sites/default/files/files_public/2022-06/DBA_Matematicas-min.pdf",
    },
    dbaTotal: 9,
    titlePlaceholder: false,
    courses: [
      {
        id: "mat-7",
        subjectId: "mat",
        kind: "curso",
        title: "Matemáticas 7: números racionales y proporcionalidad",
        titlePlaceholder: false,
        syllabusStatus: "Idea",
        units: [
          {
            id: "mat-7-u1",
            courseId: "mat-7",
            subjectId: "mat",
            number: 1,
            title: "Números enteros y racionales en la recta",
            status: "Idea",
            dba: [1, 2],
            dbaSource: "DBA Matemáticas V.2, grado 7º",
            sessions: [],
          },
          {
            id: "mat-7-u2",
            courseId: "mat-7",
            subjectId: "mat",
            number: 2,
            title: "Razones, proporciones y porcentajes",
            status: "Idea",
            dba: [1],
            dbaSource: "DBA Matemáticas V.2, grado 7º",
            sessions: [
              {
                id: "mat-7-u2-s1",
                unitId: "mat-7-u2",
                number: 1,
                title: "Recetas a escala",
                goal: "Ajustar una receta familiar para 2, 6 y 9 personas",
                evidence: "Tabla de cantidades y la razón que usó, con su explicación",
                status: "Not started",
              },
              {
                id: "mat-7-u2-s2",
                unitId: "mat-7-u2",
                number: 2,
                title: "¿Cuál sale más barato?",
                goal: "Comparar precios por unidad de tres tamaños de un mismo producto",
                evidence: "Cálculos de precio unitario y su conclusión",
                status: "Not started",
              },
              {
                id: "mat-7-u2-s3",
                unitId: "mat-7-u2",
                number: 3,
                title: "Descuentos en la vitrina",
                goal: "Calcular porcentajes de descuento y precios finales",
                evidence: "Ejercicios de porcentaje y un problema inventado por ella",
                status: "Not started",
              },
            ],
          },
          {
            id: "mat-7-u3",
            courseId: "mat-7",
            subjectId: "mat",
            number: 3,
            title: "Ángulos, triángulos y construcciones con regla y compás",
            status: "Idea",
            dba: null,
            sessions: [],
          },
        ],
      },
    ],
  },
  {
    id: "len",
    name: { es: "Lenguaje", en: "Language Arts (Spanish)" },
    mentors: [],
    mentorLabel: "mentor",
    contentLanguage: "es",
    source: {
      type: "DBA",
      doc: "DBA Lenguaje V.2 (MEN, 2016)",
      url: "https://www.colombiaaprende.edu.co/sites/default/files/files_public/2022-06/DBA_Lenguaje-min.pdf",
    },
    dbaTotal: 8,
    titlePlaceholder: false,
    courses: [
      {
        id: "len-7",
        subjectId: "len",
        kind: "curso",
        title: "Lengua castellana 7: leer y escribir el mundo",
        titlePlaceholder: false,
        syllabusStatus: "Idea",
        units: [
          {
            id: "len-7-u1",
            courseId: "len-7",
            subjectId: "len",
            number: 1,
            title: "El cuento latinoamericano",
            status: "Idea",
            dba: [4, 8],
            dbaSource: "DBA Lenguaje V.2, grado 7º",
            sessions: [
              {
                id: "len-7-u1-s1",
                unitId: "len-7-u1",
                number: 1,
                title: "Leer como escritora",
                goal: "Leer un cuento corto y marcar narrador, conflicto y desenlace",
                evidence: "Mapa del cuento dibujado a mano",
                status: "Not started",
              },
              {
                id: "len-7-u1-s2",
                unitId: "len-7-u1",
                number: 2,
                title: "El narrador cambia todo",
                goal: "Reescribir una escena desde otro personaje",
                evidence: "Borrador de la escena reescrita",
                status: "Not started",
              },
              {
                id: "len-7-u1-s3",
                unitId: "len-7-u1",
                number: 3,
                title: "Mi cuento",
                goal: "Escribir la versión final de un cuento propio de una página",
                evidence: "Versión final en limpio",
                status: "Not started",
              },
            ],
          },
          {
            id: "len-7-u2",
            courseId: "len-7",
            subjectId: "len",
            number: 2,
            title: "Textos argumentativos: opinar con razones",
            status: "Idea",
            dba: [6, 8],
            dbaSource: "DBA Lenguaje V.2, grado 7º",
            sessions: [],
          },
          {
            id: "len-7-u3",
            courseId: "len-7",
            subjectId: "len",
            number: 3,
            title: "La infografía como texto",
            status: "Idea",
            dba: [2],
            dbaSource: "DBA Lenguaje V.2, grado 7º",
            sessions: [],
          },
        ],
      },
    ],
  },
  {
    id: "ing",
    name: { es: "Inglés", en: "English" },
    mentors: [],
    mentorLabel: "mentor",
    contentLanguage: "en",
    source: {
      type: "DBA",
      doc: "DBA Inglés 6º a 11º (MEN, 2016); grado 7º ↔ nivel A2.1 del Esquema Curricular Sugerido",
      url: "https://eco.colombiaaprende.edu.co/wp-content/uploads/2021/09/Esquema-Curricular-Espa_RevMEN.pdf",
      note: "El texto de los DBA de Inglés se verificó en una copia del PDF del MEN alojada por un tercero; el Esquema Curricular oficial confirma los mismos enunciados. Falta localizar el PDF oficial directo.",
    },
    dbaTotal: 7,
    titlePlaceholder: false,
    courses: [
      {
        id: "ing-7",
        subjectId: "ing",
        kind: "curso",
        title: "English 7: Stories and Ideas",
        titlePlaceholder: false,
        syllabusStatus: "Idea",
        units: [
          {
            id: "ing-7-u1",
            courseId: "ing-7",
            subjectId: "ing",
            number: 1,
            title: "Reading a novel: character and voice",
            status: "Idea",
            dba: [3, 4],
            dbaSource: "DBA Inglés 6º-11º, grado 7º",
            sessions: [
              {
                id: "ing-7-u1-s1",
                unitId: "ing-7-u1",
                number: 1,
                title: "Meet the narrator",
                goal: "Read chapter 1 and describe the narrator's voice",
                evidence: "Character card with three quotes",
                status: "Not started",
              },
              {
                id: "ing-7-u1-s2",
                unitId: "ing-7-u1",
                number: 2,
                title: "Vocabulary in context",
                goal: "Guess the meanings of eight new words from context",
                evidence: "Word log with her guesses and the real definitions",
                status: "Not started",
              },
              {
                id: "ing-7-u1-s3",
                unitId: "ing-7-u1",
                number: 3,
                title: "Letter to a character",
                goal: "Write a letter to a character giving advice",
                evidence: "Handwritten letter",
                status: "Not started",
              },
            ],
          },
          {
            id: "ing-7-u2",
            courseId: "ing-7",
            subjectId: "ing",
            number: 2,
            title: "Persuasive speaking: a two-minute talk",
            status: "Idea",
            dba: [2],
            dbaSource: "DBA Inglés 6º-11º, grado 7º",
            sessions: [],
          },
          {
            id: "ing-7-u3",
            courseId: "ing-7",
            subjectId: "ing",
            number: 3,
            title: "Writing instructions for a build",
            status: "Idea",
            dba: [6],
            dbaSource: "DBA Inglés 6º-11º, grado 7º",
            sessions: [],
          },
        ],
      },
    ],
  },
  {
    id: "nat",
    name: { es: "Ciencias Naturales", en: "Natural Sciences" },
    mentors: ["nana"],
    mentorLabel: "mentor",
    contentLanguage: "es",
    source: {
      type: "DBA",
      doc: "DBA Ciencias Naturales V.1 (MEN, 2016)",
      url: "https://www.colombiaaprende.edu.co/sites/default/files/files_public/2026-05/dba_c.naturales-min.pdf",
    },
    dbaTotal: 4,
    titlePlaceholder: false,
    courses: [
      {
        id: "nat-7",
        subjectId: "nat",
        kind: "curso",
        title: "Ciencias 7: materia, energía y vida",
        titlePlaceholder: false,
        syllabusStatus: "Idea",
        units: [
          {
            id: "nat-7-u1",
            courseId: "nat-7",
            subjectId: "nat",
            number: 1,
            title: "La célula y los niveles de organización",
            status: "Idea",
            dba: null,
            sessions: [],
          },
          {
            id: "nat-7-u2",
            courseId: "nat-7",
            subjectId: "nat",
            number: 2,
            title: "Mezclas y cómo separarlas",
            status: "Idea",
            dba: null,
            sessions: [
              {
                id: "nat-7-u2-s1",
                unitId: "nat-7-u2",
                number: 1,
                title: "¿Mezcla o sustancia?",
                goal: "Clasificar 10 materiales de la cocina",
                evidence: "Tabla de clasificación con su justificación",
                status: "Not started",
              },
              {
                id: "nat-7-u2-s2",
                unitId: "nat-7-u2",
                number: 2,
                title: "Filtrar, decantar, evaporar",
                goal: "Separar agua, arena y sal paso a paso",
                evidence: "Diagrama del montaje y sus observaciones",
                status: "Not started",
              },
              {
                id: "nat-7-u2-s3",
                unitId: "nat-7-u2",
                number: 3,
                title: "Diseña tu filtro",
                goal: "Construir un filtro de agua con materiales caseros y probarlo",
                evidence: "Boceto del filtro, resultados y mejoras",
                status: "Not started",
              },
            ],
          },
          {
            id: "nat-7-u3",
            courseId: "nat-7",
            subjectId: "nat",
            number: 3,
            title: "Fuerzas y máquinas simples",
            status: "Idea",
            dba: null,
            sessions: [],
          },
        ],
      },
    ],
  },
  {
    id: "soc",
    name: { es: "Geografía y Sociales", en: "Geography and Social Studies" },
    mentors: ["nana"],
    mentorLabel: "mentor",
    contentLanguage: "es",
    source: {
      type: "DBA",
      doc: "DBA Ciencias Sociales V.1 (MEN, 2016)",
      url: "https://www.colombiaaprende.edu.co/sites/default/files/files_public/2022-06/DBA_C.Sociales-V2.pdf",
    },
    dbaTotal: 8,
    titlePlaceholder: false,
    courses: [
      {
        id: "soc-7",
        subjectId: "soc",
        kind: "curso",
        title: "Sociales 7: Colombia y el mundo",
        titlePlaceholder: false,
        syllabusStatus: "Idea",
        units: [
          {
            id: "soc-7-u1",
            courseId: "soc-7",
            subjectId: "soc",
            number: 1,
            title: "Regiones naturales de Colombia",
            status: "Idea",
            dba: null,
            sessions: [
              {
                id: "soc-7-u1-s1",
                unitId: "soc-7-u1",
                number: 1,
                title: "Mapa en blanco",
                goal: "Ubicar las seis regiones naturales y sus relieves",
                evidence: "Mapa de Colombia coloreado a mano",
                status: "Not started",
              },
              {
                id: "soc-7-u1-s2",
                unitId: "soc-7-u1",
                number: 2,
                title: "Clima y altura",
                goal: "Relacionar pisos térmicos con cultivos de cada región",
                evidence: "Perfil de pisos térmicos dibujado",
                status: "Not started",
              },
              {
                id: "soc-7-u1-s3",
                unitId: "soc-7-u1",
                number: 3,
                title: "Postal de una región",
                goal: "Investigar una región y presentarla como una postal",
                evidence: "Postal ilustrada con cinco datos",
                status: "Not started",
              },
            ],
          },
          {
            id: "soc-7-u2",
            courseId: "soc-7",
            subjectId: "soc",
            number: 2,
            title: "La Edad Media y el encuentro de dos mundos",
            status: "Idea",
            dba: [4, 6],
            dbaSource: "DBA Ciencias Sociales V.1, grado 7º",
            sessions: [],
          },
          {
            id: "soc-7-u3",
            courseId: "soc-7",
            subjectId: "soc",
            number: 3,
            title: "Normas, derechos y convivencia",
            status: "Idea",
            dba: [7, 8],
            dbaSource: "DBA Ciencias Sociales V.1, grado 7º",
            sessions: [],
          },
        ],
      },
    ],
  },
  {
    id: "tl",
    name: { es: "Diseño de Producto Digital", en: "Digital Product Design" },
    friendlyName: "Tinker Lab",
    officialName: {
      es: "Diseño de Producto Digital / Cultura Tecnológica",
      en: "Digital Product Design / Tech Literacy",
    },
    mentors: ["mauro"],
    mentorLabel: "mentor",
    contentLanguage: "en",
    source: {
      type: "orientación",
      doc: "Guía 30 MEN, «Ser competente en tecnología» (grados 6º a 7º). Orientación MEN, no DBA.",
      url: "https://www.mineducacion.gov.co/1621/articles-340033_archivo_pdf_Orientaciones_grales_educacion_tecnologia.pdf",
    },
    dbaTotal: 0,
    titlePlaceholder: false,
    courses: [
      {
        id: "tl-7",
        subjectId: "tl",
        kind: "curso",
        title: "Tinker Lab 1: From Terminal to First Product",
        titlePlaceholder: false,
        syllabusStatus: "Idea",
        units: [
          {
            id: "tl-7-u1",
            courseId: "tl-7",
            subjectId: "tl",
            number: 1,
            title: "Talking to the computer: terminal basics",
            status: "Idea",
            dba: null,
            sessions: [
              {
                id: "tl-7-u1-s1",
                unitId: "tl-7-u1",
                number: 1,
                title: "Where am I?",
                goal: "Explore folders with pwd, ls and cd",
                evidence: "Hand-drawn map of the folder tree",
                status: "Not started",
              },
              {
                id: "tl-7-u1-s2",
                unitId: "tl-7-u1",
                number: 2,
                title: "Make and break",
                goal: "Create, copy, move and delete files with touch, mkdir, cp, mv and rm",
                evidence: "Command cheat sheet in her own words",
                status: "Not started",
              },
              {
                id: "tl-7-u1-s3",
                unitId: "tl-7-u1",
                number: 3,
                title: "Treasure hunt",
                goal: "Find hidden clues across folders using only the terminal",
                evidence: "Clue log and the path to each clue",
                status: "Not started",
              },
            ],
          },
          {
            id: "tl-7-u2",
            courseId: "tl-7",
            subjectId: "tl",
            number: 2,
            title: "Git as a time machine",
            status: "Idea",
            dba: null,
            sessions: [],
          },
          {
            id: "tl-7-u3",
            courseId: "tl-7",
            subjectId: "tl",
            number: 3,
            title: "Design a tiny product: sketch, build, test",
            status: "Idea",
            dba: null,
            sessions: [],
          },
        ],
      },
    ],
  },
  {
    id: "pia",
    name: { es: "Piano", en: "Piano" },
    mentors: ["kenny"],
    mentorLabel: "maestro",
    contentLanguage: "es",
    source: {
      type: "orientación",
      doc: "Documento 16 MEN, Orientaciones pedagógicas para la educación artística (grados 6º y 7º; competencias: sensibilidad, apreciación estética, comunicación). Orientación MEN, no DBA.",
      url: "https://www.mineducacion.gov.co/1621/articles-340033_archivo_pdf_Orientaciones_Edu_Artistica_Basica_Media.pdf",
    },
    dbaTotal: 0,
    titlePlaceholder: true,
    courses: [
      {
        id: "pia-7",
        subjectId: "pia",
        kind: "curso",
        title: "Piano: repertorio y técnica",
        titlePlaceholder: true,
        syllabusStatus: "Idea",
        units: [
          {
            id: "pia-7-u1",
            courseId: "pia-7",
            subjectId: "pia",
            number: 1,
            title: "Escalas mayores y menores con arpegios",
            status: "Idea",
            dba: null,
            sessions: [
              {
                id: "pia-7-u1-s1",
                unitId: "pia-7-u1",
                number: 1,
                title: "Digitación",
                goal: "Practicar dos escalas con digitación correcta, manos separadas",
                evidence: "Escala escrita en pentagrama con digitación",
                status: "Not started",
              },
              {
                id: "pia-7-u1-s2",
                unitId: "pia-7-u1",
                number: 2,
                title: "Manos juntas",
                goal: "Unir manos a tempo lento con metrónomo",
                evidence: "Registro de práctica con tempos alcanzados",
                status: "Not started",
              },
              {
                id: "pia-7-u1-s3",
                unitId: "pia-7-u1",
                number: 3,
                title: "Arpegios",
                goal: "Tocar los arpegios de las mismas tonalidades",
                evidence: "Reflexión: qué salió bien y qué ajustar",
                status: "Not started",
              },
            ],
          },
          {
            id: "pia-7-u2",
            courseId: "pia-7",
            subjectId: "pia",
            number: 2,
            title: "Obra del periodo barroco",
            status: "Idea",
            dba: null,
            sessions: [],
          },
          {
            id: "pia-7-u3",
            courseId: "pia-7",
            subjectId: "pia",
            number: 3,
            title: "Lectura a primera vista",
            status: "Idea",
            dba: null,
            sessions: [],
          },
        ],
      },
    ],
  },
  {
    id: "che",
    name: { es: "Chelo", en: "Cello" },
    mentors: ["andres"],
    mentorLabel: "maestro",
    contentLanguage: "es",
    source: {
      type: "orientación",
      doc: "Documento 16 MEN, Orientaciones pedagógicas para la educación artística (grados 6º y 7º). Orientación MEN, no DBA.",
      url: "https://www.mineducacion.gov.co/1621/articles-340033_archivo_pdf_Orientaciones_Edu_Artistica_Basica_Media.pdf",
    },
    dbaTotal: 0,
    titlePlaceholder: true,
    courses: [
      {
        id: "che-7",
        subjectId: "che",
        kind: "curso",
        title: "Chelo: sonido y repertorio",
        titlePlaceholder: true,
        syllabusStatus: "Idea",
        units: [
          {
            id: "che-7-u1",
            courseId: "che-7",
            subjectId: "che",
            number: 1,
            title: "Arco y sonido: cuerdas al aire y cambios de cuerda",
            status: "Idea",
            dba: null,
            sessions: [
              {
                id: "che-7-u1-s1",
                unitId: "che-7-u1",
                number: 1,
                title: "Sonido limpio",
                goal: "Hacer notas largas en cuerdas al aire, cuidando el punto de contacto",
                evidence: "Dibujo del punto de contacto y notas de la sesión",
                status: "Not started",
              },
              {
                id: "che-7-u1-s2",
                unitId: "che-7-u1",
                number: 2,
                title: "Cruces de cuerda",
                goal: "Hacer ejercicios de cruce de cuerda con detaché",
                evidence: "Registro de práctica y dificultades",
                status: "Not started",
              },
              {
                id: "che-7-u1-s3",
                unitId: "che-7-u1",
                number: 3,
                title: "Escuchar y comparar",
                goal: "Escuchar una grabación de referencia y compararla con la suya",
                evidence: "Tabla de comparación con lo escuchado",
                status: "Not started",
              },
            ],
          },
          {
            id: "che-7-u2",
            courseId: "che-7",
            subjectId: "che",
            number: 2,
            title: "Primera posición y extensiones",
            status: "Idea",
            dba: null,
            sessions: [],
          },
          {
            id: "che-7-u3",
            courseId: "che-7",
            subjectId: "che",
            number: 3,
            title: "Pieza para el recital",
            status: "Idea",
            dba: null,
            sessions: [],
          },
        ],
      },
    ],
  },
];

/** Old Tinker Lab ids (u1..u5) still work in URLs. */
export const legacyUnitIds: Readonly<Record<string, string>> = {
  u1: "tl-7-u1",
  u2: "tl-7-u1",
  u3: "tl-7-u2",
  u4: "tl-7-u3",
  u5: "tl-7-u3",
};

export function getSubject(id: string): Subject | undefined {
  return subjects.find((subject) => subject.id === id);
}

export function getUnit(id: string): Unit | undefined {
  const resolved = legacyUnitIds[id] ?? id;
  for (const subject of subjects) {
    for (const course of subject.courses) {
      const unit = course.units.find((candidate) => candidate.id === resolved);
      if (unit) return unit;
    }
  }
  return undefined;
}

export function getSessionsForUnit(id: string): readonly Session[] {
  return getUnit(id)?.sessions ?? [];
}

export function subjectsForPerson(personId: string): readonly Subject[] {
  return subjects.filter((subject) => subject.mentors.includes(personId));
}

export type TinkerItem = {
  id: string;
  label: string;
};

export type TinkerActivity = {
  id: string;
  title: string;
  detail: string;
  photo: string;
  items: readonly TinkerItem[];
};

export type TinkerProject = {
  id: string;
  title: string;
  lede: string;
  materials: readonly string[];
  activities: readonly TinkerActivity[];
};

export const tinkerProjects: readonly TinkerProject[] = [
  {
    id: "marble-run",
    title: "Cardboard marble run",
    lede: "A sample workshop. Check the activities as you go. The checks stay in this browser.",
    materials: ["Cardboard", "Tape", "Scissors", "One marble", "Pencil"],
    activities: [
      {
        id: "sketch",
        title: "Sketch the path",
        detail: "Draw the whole path, including the corner that needs a wall.",
        photo: "Placeholder for a photo of the sketch.",
        items: [
          { id: "draw-path", label: "Draw the whole path on one page" },
          { id: "mark-corner", label: "Mark the corner that needs a wall" },
        ],
      },
      {
        id: "build",
        title: "Build two pieces",
        detail: "Cut two chutes and tape the corner wall on.",
        photo: "Placeholder for a photo of the taped corner.",
        items: [
          { id: "cut-chutes", label: "Cut two cardboard chutes" },
          { id: "tape-wall", label: "Tape the corner wall on" },
        ],
      },
      {
        id: "try",
        title: "Try one marble",
        detail: "Send one marble through and write where it fell off.",
        photo: "Placeholder for a photo of the first try.",
        items: [
          { id: "send-marble", label: "Send one marble through" },
          { id: "write-note", label: "Write one sentence about where it fell off" },
        ],
      },
    ],
  },
  {
    id: "paper-switch",
    title: "Paper-clip switch",
    lede: "A sample circuit made from things already in a drawer. No photo is stored.",
    materials: ["Paper clip", "Foil", "Tape", "A battery from the drawer", "A small bulb"],
    activities: [
      {
        id: "switch-lay",
        title: "Lay out the loop",
        detail: "Tape the foil into a loop that is open in one place.",
        photo: "Placeholder for a photo of the open loop.",
        items: [
          { id: "foil-loop", label: "Tape a foil loop that does not quite close" },
          { id: "clip-hinge", label: "Bend the paper clip into a hinge" },
        ],
      },
      {
        id: "switch-try",
        title: "Close it once",
        detail: "Press the clip onto the foil. The bulb should light once.",
        photo: "Placeholder for a photo of the closed switch.",
        items: [
          { id: "press-once", label: "Press the clip so the bulb lights once" },
          { id: "draw-hinge", label: "Draw the hinge before you rebuild it" },
        ],
      },
    ],
  },
  {
    id: "balance",
    title: "A balance from a ruler",
    lede: "A sample way to compare two handfuls of small objects.",
    materials: ["Ruler", "Pencil", "Tape", "Two paper cups", "Small objects"],
    activities: [
      {
        id: "balance-build",
        title: "Balance the ruler",
        detail: "Tape a cup to each end and rest the middle on a pencil.",
        photo: "Placeholder for a photo of the balanced ruler.",
        items: [
          { id: "tape-cups", label: "Tape one cup to each end" },
          { id: "rest-pencil", label: "Rest the middle on a pencil" },
        ],
      },
      {
        id: "balance-compare",
        title: "Compare two handfuls",
        detail: "Put objects in each cup until the ruler sits level.",
        photo: "Placeholder for a photo of the two cups.",
        items: [
          { id: "fill-cups", label: "Fill the cups until the ruler is level" },
          { id: "write-count", label: "Write how many objects were in each cup" },
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// v1 Tinker Lab course. Example data. The course, unit and session names come
// from grade7.ts (subject "tl"). Page codes read TL-<unit>-<session>-<page>,
// for example TL-U1-S1-P1. Unit 1 is filled out; units 2 and 3 are shells.
// ---------------------------------------------------------------------------

import { getUnit } from "@/content/demo/grade7";
import type { Lang } from "@/content/demo/users";

export const tinkerSubjectId = "tl";
export const tinkerCourseId = "tl-7";

export type UnitStatus = "Idea" | "Drafted" | "Approved" | "Printed";
export type PackState = "Ready" | "Draft" | "Missing";
export type SessionStatus =
  | "Not started"
  | "In progress"
  | "Reviewed"
  | "Mastered";
export type PlaceholderScene = "terminal" | "folder";

export type GuidePage = {
  code: string;
  title: string;
  lines: readonly string[];
};

export type CourseSession = {
  id: string;
  number: number;
  title: string;
  minutes: number;
  goal: string;
  /** What the child guide asks her to produce. */
  evidence: string;
  status: SessionStatus;
  pages: readonly GuidePage[];
};

export type CourseUnit = {
  id: string;
  title: string;
  /** Shells have no summary or length yet. */
  summary?: string;
  /** Rough length of the unit in weeks. An estimate, not a date. */
  weeks?: number;
  status: UnitStatus;
  mentorGuide: PackState;
  childGuide: PackState;
  sessions: readonly CourseSession[];
};

function titleOf(unitId: string): string {
  return getUnit(unitId)?.title ?? unitId;
}

function sessionFrom(
  id: string,
  extra: Pick<CourseSession, "minutes" | "status" | "pages">,
): CourseSession {
  const source = getUnit(id.replace(/-s\d+$/, ""))?.sessions.find((s) => s.id === id);
  if (!source) throw new Error(`Unknown session ${id}`);
  return {
    id,
    number: source.number,
    title: source.title,
    goal: source.goal,
    evidence: source.evidence,
    ...extra,
  };
}

export const courseArc: readonly CourseUnit[] = [
  {
    id: "tl-7-u1",
    title: titleOf("tl-7-u1"),
    summary:
      "Move around the computer by typing: where am I, what is here, and how to make and find things safely.",
    weeks: 2,
    status: "Drafted",
    mentorGuide: "Ready",
    childGuide: "Ready",
    sessions: [
      sessionFrom("tl-7-u1-s1", {
        minutes: 45,
        status: "In progress",
        pages: [
          {
            code: "TL-U1-S1-P1",
            title: "Three little commands",
            lines: [
              "pwd tells you where you are. ls shows what is in this folder. cd moves you into another folder.",
              "Open the terminal. Type pwd. Copy what it prints onto your page.",
              "Type ls. Write down two names you see.",
            ],
          },
          {
            code: "TL-U1-S1-P2",
            title: "Draw the map",
            lines: [
              "Use cd to step into a folder. Type pwd again. Did the path change?",
              "Go in and out of three folders. Type cd .. to go back up.",
              "Draw a map of the folders you visited. Boxes are folders, lines are paths.",
            ],
          },
        ],
      }),
      sessionFrom("tl-7-u1-s2", {
        minutes: 45,
        status: "Not started",
        pages: [
          {
            code: "TL-U1-S2-P1",
            title: "Make things",
            lines: [
              "Go into the practice folder first. Check with pwd.",
              "Type mkdir garden to make a folder. Type touch seed.txt to make an empty file.",
              "Type cp seed.txt copy.txt, then mv copy.txt garden to copy a file and move it.",
            ],
          },
          {
            code: "TL-U1-S2-P2",
            title: "Break things, carefully",
            lines: [
              "rm deletes a file for good. There is no trash can and no undo.",
              "Only use rm inside the practice folder. Read the line twice before you press Enter.",
              "Write a cheat sheet: each command, and what it does, in your own words.",
            ],
          },
        ],
      }),
      sessionFrom("tl-7-u1-s3", {
        minutes: 45,
        status: "Not started",
        pages: [
          {
            code: "TL-U1-S3-P1",
            title: "The clue hunt",
            lines: [
              "Mauro hid clues in folders inside the practice folder.",
              "Use only the terminal. No clicking. Use ls to look and cd to move.",
              "Write each clue in your log as you find it.",
            ],
          },
          {
            code: "TL-U1-S3-P2",
            title: "Write the path",
            lines: [
              "Next to each clue, write the path you took to reach it.",
              "Pick your favorite clue. Say how you would find it again.",
              "Circle the command you used most. Why that one?",
            ],
          },
        ],
      }),
    ],
  },
  {
    id: "tl-7-u2",
    title: titleOf("tl-7-u2"),
    status: "Idea",
    mentorGuide: "Missing",
    childGuide: "Missing",
    sessions: [],
  },
  {
    id: "tl-7-u3",
    title: titleOf("tl-7-u3"),
    status: "Idea",
    mentorGuide: "Missing",
    childGuide: "Missing",
    sessions: [],
  },
];

export type MentorGuide = {
  bigIdea: string;
  prep: readonly string[];
  minutesPlan: readonly string[];
  questions: readonly string[];
  stuckPoints: readonly string[];
  dontGiveAway: readonly string[];
  safety: readonly string[];
  notes: readonly { sessionId: string; text: string }[];
};

/** Mentor guides by unit id. Only unit 1 has one. */
export const mentorGuides: Readonly<Record<string, MentorGuide>> = {
  "tl-7-u1": {
    bigIdea:
      "The terminal is a way of talking to the computer with words. The goal is calm confidence at a prompt, not memorized commands.",
    prep: [
      "Make a practice folder with a few nested folders and files in it.",
      "Hide four or five clue files in different folders for the treasure hunt.",
      "Print the child guide pages and a ruled page for each session.",
    ],
    minutesPlan: [
      "5 min: where are we, what did we do last time.",
      "10 min: try the new commands together, one at a time.",
      "25 min: she works on the pages alone. You stay nearby.",
      "5 min: she says what she learned. She takes the photo.",
    ],
    questions: [
      "Where are you right now? How do you know?",
      "What do you think will happen when you press Enter?",
      "What did the computer say back? Read it out loud.",
      "How would you get back to where you started?",
    ],
    stuckPoints: [
      "Typing a command in the wrong folder and not seeing the result.",
      "Forgetting the space between the command and its name.",
      "Cd into a folder that does not exist, and not reading the error.",
    ],
    dontGiveAway: [
      "The clue locations in the treasure hunt.",
      "The right command. Ask what she wants to happen first.",
      "The map. She draws the folder tree herself.",
    ],
    safety: [
      "rm is permanent: there is no trash can and no undo.",
      "Practice only inside the practice folder. Check with pwd before any rm.",
      "She never runs a command she cannot read aloud first.",
    ],
    notes: [
      { sessionId: "tl-7-u1-s1", text: "Ask where she is before telling her. Let the first cd feel like moving through rooms." },
      { sessionId: "tl-7-u1-s2", text: "Say the rm rule at the start and again before she uses it. Keep it matter-of-fact." },
      { sessionId: "tl-7-u1-s3", text: "She plans her own route. Do not point at the next folder." },
    ],
  },
};

export type Level = "Starting" | "Building" | "Solid" | "Beyond";
export const levels: readonly Level[] = ["Starting", "Building", "Solid", "Beyond"];
export type EvidenceType = "Photo" | "Page" | "Screenshot" | "Say it aloud";
export const evidenceTypes: readonly EvidenceType[] = [
  "Photo",
  "Page",
  "Screenshot",
  "Say it aloud",
];

export type RubricCriterion = {
  id: string;
  /** Kid wording, first person. */
  kid: string;
  levels: Record<Level, string>;
  evidence: EvidenceType;
  mentorNote: string;
};

/** Unit 1 starts as a draft so the unit view shows what is still open. */
export const unit1Rubric: readonly RubricCriterion[] = [
  {
    id: "tl-7-u1-c1",
    kid: "I can say where I am and what is in this folder.",
    levels: {
      Starting: "I use pwd or ls with help.",
      Building: "I use both on my own.",
      Solid: "I use both and say what they told me.",
      Beyond: "I can explain a path to someone else.",
    },
    evidence: "Page",
    mentorNote: "The hand-drawn folder map is the evidence.",
  },
  {
    id: "tl-7-u1-c2",
    kid: "I can move between folders with cd.",
    levels: {
      Starting: "I move one folder with help.",
      Building: "I move down and back up.",
      Solid: "I get to a folder I choose, and check with pwd.",
      Beyond: "I reach a far folder in one command.",
    },
    evidence: "Screenshot",
    mentorNote: "",
  },
  {
    id: "tl-7-u1-c3",
    kid: "I can make, copy, move and delete files on purpose.",
    levels: {
      Starting: "I make a file or folder with help.",
      Building: "I make, copy and move files.",
      Solid: "I do all four and say what each did.",
      Beyond: "I plan a small tree of folders and files first, then build it.",
    },
    evidence: "Page",
    mentorNote: "Not visible until Session 2.",
  },
  {
    id: "tl-7-u1-c4",
    kid: "I know rm is permanent and I practice only in my practice folder.",
    levels: {
      Starting: "I know rm is risky.",
      Building: "I can say rm cannot be undone.",
      Solid: "I check pwd before I use rm.",
      Beyond: "I explain the rule to someone else, and why it matters.",
    },
    evidence: "Say it aloud",
    mentorNote: "",
  },
];

export type TinkerPhoto = {
  id: string;
  sessionId: string;
  scene: PlaceholderScene;
};

export const tinkerPhotos: readonly TinkerPhoto[] = [
  {
    id: "ph-tl-7-u1-s1",
    sessionId: "tl-7-u1-s1",
    scene: "folder",
  },
  {
    id: "ph-tl-7-u1-s2",
    sessionId: "tl-7-u1-s2",
    scene: "terminal",
  },
];

export type ReviewDraft = {
  /** null means the Tutor-bot found too little evidence to suggest a level. */
  level: Level | null;
  why: string;
};

export type SampleReview = {
  id: string;
  unitId: string;
  sessionId: string;
  photoId: string;
  antoniaNote: string;
  drafts: Record<string, ReviewDraft>;
};

export const sampleReviews: readonly SampleReview[] = [
  {
    id: "rv-tl-7-u1-s1",
    unitId: "tl-7-u1",
    sessionId: "tl-7-u1-s1",
    photoId: "ph-tl-7-u1-s1",
    antoniaNote: "I got lost in the third folder. Then I drew it and it made sense.",
    drafts: {
      "tl-7-u1-c1": { level: "Solid", why: "The map shows the path and what each folder holds." },
      "tl-7-u1-c2": { level: "Building", why: "The map goes down and back up, but no pwd check is visible." },
      "tl-7-u1-c3": { level: null, why: "Making and deleting files is Session 2, so the photo has nothing on it yet." },
      "tl-7-u1-c4": { level: "Starting", why: "A note says rm is risky, but not that it cannot be undone." },
    },
  },
];

/** Old review ids keep working in URLs. */
export const legacyReviewIds: Readonly<Record<string, string>> = {
  "rv-u2-s1": "rv-tl-7-u1-s1",
};

// Look-ahead example items. Weeks, not days. Status can be overridden by state.
export type LookAheadHorizon = "This week" | "Next week" | "Later this term";

export type LookAheadItem = {
  id: string;
  horizon: LookAheadHorizon;
  /** Mentor- and Nana-facing text, so it has a version per language. */
  title: Record<Lang, string>;
  detail: Record<Lang, string>;
  to: string;
  /** What the item's status follows in the course state. */
  follows?: "review" | "unit-pack";
  status: "Ready to print" | "In progress" | "Waiting on review" | "Not started" | "Idea" | "Needs you";
  forNana: boolean;
};

export const lookAheadItems: readonly LookAheadItem[] = [
  { id: "la-review", horizon: "This week", title: { es: "Revisa la foto de la sesión 1", en: "Review the Session 1 photo" }, detail: { es: "Unidad 1, bases de la terminal. El Tutor bot dejó niveles en borrador. Mauro los confirma.", en: "Unit 1, terminal basics. The Tutor bot has drafted levels. Mauro confirms." }, to: "/mentor/review/rv-tl-7-u1-s1", follows: "review", status: "Waiting on review", forNana: false },
  { id: "la-pack", horizon: "This week", title: { es: "Paquete de la unidad 1: guías y rúbrica", en: "Unit 1 pack: guides and rubric" }, detail: { es: "Aprueba e imprime cuando la guía del mentor, la guía del estudiante y la rúbrica estén listas.", en: "Approve and print once the mentor guide, student guide, and rubric are all Ready." }, to: "/mentor/units/tl-7-u1", follows: "unit-pack", status: "In progress", forNana: false },
  { id: "la-s2", horizon: "This week", title: { es: "Sesión 2: Make and break", en: "Session 2: Make and break" }, detail: { es: "Antonia ya tiene la página. Cuando termine, manda la foto por Telegram.", en: "Antonia has the page. She sends a photo in Telegram when it is done." }, to: "/today", status: "In progress", forNana: true },
  { id: "la-s3", horizon: "Next week", title: { es: "Sesión 3: Treasure hunt", en: "Session 3: Treasure hunt" }, detail: { es: "Las páginas TL-U1-S3-P1 y P2 están en borrador. Unos 45 minutos.", en: "Pages TL-U1-S3-P1 and P2 are drafted. About 45 minutes." }, to: "/mentor/units/tl-7-u1", status: "Not started", forNana: false },
  { id: "la-nana", horizon: "Next week", title: { es: "Pídele a Antonia que te muestre su registro de pistas", en: "Ask Antonia to show you her clue log" }, detail: { es: "Después de la sesión 3 tendrá un registro de pistas y del camino a cada una. Unos minutos con Nana son el mejor público.", en: "After Session 3 she will have a log of clues and the path to each. A few minutes with Nana is the best audience." }, to: "/look-ahead", status: "Needs you", forNana: true },
  { id: "la-u2", horizon: "Later this term", title: { es: "Unidad 2: Git as a time machine", en: "Unit 2: Git as a time machine" }, detail: { es: "Todavía es una idea. Nada que imprimir por ahora.", en: "Still an idea. Nothing to print yet." }, to: "/mentor/units/tl-7-u2", status: "Idea", forNana: false },
  { id: "la-show", horizon: "Later this term", title: { es: "Muestra final de la unidad 1", en: "Unit 1 show-off" }, detail: { es: "Antonia le explica a la familia su mapa de carpetas.", en: "Antonia walks the family through her folder map." }, to: "/mentor/units/tl-7-u1", status: "Not started", forNana: true },
];

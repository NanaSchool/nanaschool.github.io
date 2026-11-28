export type TinkerItem = {
  id: string;
  label: string;
};

export type TinkerStep = {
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
  steps: readonly TinkerStep[];
};

export const tinkerProjects: readonly TinkerProject[] = [
  {
    id: "marble-run",
    title: "Cardboard marble run",
    lede: "A sample project. Check the steps as you go. The checks stay in this browser.",
    materials: ["Cardboard", "Tape", "Scissors", "One marble", "Pencil"],
    steps: [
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
    steps: [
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
    steps: [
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
// v1 Tinker Lab course arc. Sample data only. Page codes read
// TL-<unit>-<session>-<page>, for example TL-U2-S1-P1. Unit 2 is filled out.
// ---------------------------------------------------------------------------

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
  status: SessionStatus;
  pages: readonly GuidePage[];
};

export type CourseUnit = {
  id: string;
  title: string;
  summary: string;
  /** Rough length of the unit in weeks. An estimate, not a date. */
  weeks: number;
  status: UnitStatus;
  mentorGuide: PackState;
  childGuide: PackState;
  sessions: readonly CourseSession[];
};

export const courseArc: readonly CourseUnit[] = [
  {
    id: "u1",
    title: "Fundamentals",
    summary: "What a computer does, files and folders, and typing commands.",
    weeks: 2,
    status: "Printed",
    mentorGuide: "Ready",
    childGuide: "Ready",
    sessions: [
      { id: "u1-s1", number: 1, title: "Inside the box", minutes: 45, goal: "Name the parts and what each one is for.", status: "Mastered", pages: [] },
      { id: "u1-s2", number: 2, title: "Files and folders", minutes: 45, goal: "Find a file by following its path.", status: "Mastered", pages: [] },
      { id: "u1-s3", number: 3, title: "Your first commands", minutes: 45, goal: "Type three commands and say what they did.", status: "Mastered", pages: [] },
    ],
  },
  {
    id: "u2",
    title: "Her own VPS",
    summary:
      "A small server of her own: log in, make a folder, put one page on the web, and keep the key safe.",
    weeks: 3,
    status: "Drafted",
    mentorGuide: "Ready",
    childGuide: "Ready",
    sessions: [
      {
        id: "u2-s1",
        number: 1,
        title: "Meet the server",
        minutes: 45,
        goal: "Log in with a key and say where the server lives.",
        status: "In progress",
        pages: [
          {
            code: "TL-U2-S1-P1",
            title: "A computer in another room",
            lines: [
              "A server is a computer that stays on and waits for you to ask it something.",
              "Yours is far away. You talk to it with typed words.",
              "Draw a line from your screen to the server. What does the line carry?",
            ],
          },
          {
            code: "TL-U2-S1-P2",
            title: "Log in with your key",
            lines: [
              "Your key is a long secret file. It proves you are you.",
              "Type the login line Mauro wrote on your card.",
              "Run whoami. Write down what the server says back.",
            ],
          },
        ],
      },
      {
        id: "u2-s2",
        number: 2,
        title: "Make a folder, write a file",
        minutes: 45,
        goal: "Make a folder and a file, and say where they are.",
        status: "Not started",
        pages: [
          {
            code: "TL-U2-S2-P1",
            title: "Make a folder",
            lines: [
              "Type mkdir garden to make a folder called garden.",
              "Type cd garden to step inside it.",
              "Type pwd. Copy the path it prints onto your page.",
            ],
          },
          {
            code: "TL-U2-S2-P2",
            title: "Write a file",
            lines: [
              "Type echo hello > hi.txt to make a file with one word in it.",
              "Type ls to see the file. Type cat hi.txt to read it.",
              "Write one sentence: where does hi.txt live?",
            ],
          },
        ],
      },
      {
        id: "u2-s3",
        number: 3,
        title: "Say hello on the web",
        minutes: 60,
        goal: "Put one page on the web and show someone.",
        status: "Not started",
        pages: [
          {
            code: "TL-U2-S3-P1",
            title: "One page, one sentence",
            lines: [
              "Write a page with one heading and one sentence about you.",
              "Put it where the web server looks for pages.",
              "Open its address on your own screen. Then show someone.",
            ],
          },
        ],
      },
      {
        id: "u2-s4",
        number: 4,
        title: "Keep the key safe",
        minutes: 30,
        goal: "Say what you must never share, and why.",
        status: "Not started",
        pages: [
          {
            code: "TL-U2-S4-P1",
            title: "The door key",
            lines: [
              "A key is like a door key. Anyone who has a copy can walk in.",
              "List two things you will never send in a message.",
              "Tell Mauro what you would do if you lost the key.",
            ],
          },
        ],
      },
      {
        id: "u2-s5",
        number: 5,
        title: "Show it off",
        minutes: 30,
        goal: "Explain the server to someone who has never seen one.",
        status: "Not started",
        pages: [
          {
            code: "TL-U2-S5-P1",
            title: "Teach it back",
            lines: [
              "Pick someone at home. Show them your page and your folder.",
              "Say what a server is in your own words.",
              "Write down the one question they asked that you could not answer.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "u3",
    title: "GitHub",
    summary: "Save work in steps, look back at it, and share it.",
    weeks: 3,
    status: "Idea",
    mentorGuide: "Missing",
    childGuide: "Missing",
    sessions: [],
  },
  {
    id: "u4",
    title: "Assisted coding",
    summary: "Ask a helper to write code, then read it, test it, and change it.",
    weeks: 4,
    status: "Idea",
    mentorGuide: "Missing",
    childGuide: "Missing",
    sessions: [],
  },
  {
    id: "u5",
    title: "Systems thinking",
    summary: "How the parts of a project fit, and what breaks when one changes.",
    weeks: 3,
    status: "Idea",
    mentorGuide: "Missing",
    childGuide: "Missing",
    sessions: [],
  },
];

export const unit2MentorGuide = {
  bigIdea:
    "A server is just a computer you reach by typing. The goal is calm confidence at a prompt, not memorized commands.",
  prep: [
    "Create the server account before Session 1 and write the login line on a card.",
    "Keep a spare copy of the key somewhere only Mauro can reach.",
    "Print the child guide pages and a ruled page for each session.",
  ],
  notes: [
    { sessionId: "u2-s1", text: "Let the first login feel slightly magic. Ask where the server is before telling her." },
    { sessionId: "u2-s2", text: "If she mistypes, ask her to read the error out loud before you help." },
    { sessionId: "u2-s3", text: "She chooses the sentence. Do not edit it for her." },
    { sessionId: "u2-s4", text: "Keep this short and plain. One rule: the key stays with her." },
    { sessionId: "u2-s5", text: "Nana is the audience if she is free." },
  ],
  watchFor: [
    "Copying commands without reading them.",
    "Leaving the page code off the photo.",
  ],
} as const;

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

export const unit1Rubric: readonly RubricCriterion[] = [
  { id: "u1-c1", kid: "I can name what each part of a computer does.", levels: { Starting: "I can name one part.", Building: "I can name three parts.", Solid: "I can say what each part is for.", Beyond: "I can explain it to someone else." }, evidence: "Page", mentorNote: "" },
  { id: "u1-c2", kid: "I can find a file by its path.", levels: { Starting: "I find it with help.", Building: "I find it after one wrong turn.", Solid: "I find it the first time.", Beyond: "I can explain a path." }, evidence: "Say it aloud", mentorNote: "" },
  { id: "u1-c3", kid: "I can type a command and say what it did.", levels: { Starting: "I type it with help.", Building: "I type it on my own.", Solid: "I say what it did.", Beyond: "I pick the right command." }, evidence: "Screenshot", mentorNote: "" },
];

export const unit2Rubric: readonly RubricCriterion[] = [
  {
    id: "u2-c1",
    kid: "I can log in to my own server with my key.",
    levels: {
      Starting: "I log in with Mauro typing beside me.",
      Building: "I log in with the card in front of me.",
      Solid: "I log in on my own and run whoami.",
      Beyond: "I can say what happens between my screen and the server.",
    },
    evidence: "Photo",
    mentorNote: "A photo of the screen with the page code is enough.",
  },
  {
    id: "u2-c2",
    kid: "I can make a folder and a file, and say where they are.",
    levels: {
      Starting: "I make one with help.",
      Building: "I make both and read the path.",
      Solid: "I make both and explain the path in my words.",
      Beyond: "I make a small tree of folders on purpose.",
    },
    evidence: "Screenshot",
    mentorNote: "",
  },
  {
    id: "u2-c3",
    kid: "I can put one page on the web and show someone.",
    levels: {
      Starting: "I write the page but it is not on the web yet.",
      Building: "My page is on the web.",
      Solid: "My page is on the web and I showed someone.",
      Beyond: "I changed it and showed the new version.",
    },
    evidence: "Photo",
    mentorNote: "Not reachable until Session 3.",
  },
  {
    id: "u2-c4",
    kid: "I can say what I must never share, and why.",
    levels: {
      Starting: "I know the key is secret.",
      Building: "I can name one thing I will not send.",
      Solid: "I can name two and say why.",
      Beyond: "I know what to do if I lose the key.",
    },
    evidence: "Say it aloud",
    mentorNote: "",
  },
];

export type TinkerPhoto = {
  id: string;
  sessionId: string;
  scene: PlaceholderScene;
  caption: string;
};

export const tinkerPhotos: readonly TinkerPhoto[] = [
  {
    id: "ph-u2-s1",
    sessionId: "u2-s1",
    scene: "terminal",
    caption: "Placeholder photo for TL-U2-S1-P2: a screen after logging in. Not a real photo.",
  },
  {
    id: "ph-u2-s2",
    sessionId: "u2-s2",
    scene: "folder",
    caption: "Placeholder photo for TL-U2-S2-P2: a folder and a file. Not a real photo.",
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
  receivedNote: string;
  antoniaNote: string;
  drafts: Record<string, ReviewDraft>;
};

export const sampleReviews: readonly SampleReview[] = [
  {
    id: "rv-u2-s1",
    unitId: "u2",
    sessionId: "u2-s1",
    photoId: "ph-u2-s1",
    receivedNote: "Sample photo, marked received from the Telegram handoff.",
    antoniaNote: "I forgot the key at first. Then I found it!",
    drafts: {
      "u2-c1": { level: "Solid", why: "The screen shows a login and whoami printing the name." },
      "u2-c2": { level: null, why: "Nothing in the photo shows a folder or a file yet." },
      "u2-c3": { level: null, why: "The web page comes in Session 3." },
      "u2-c4": { level: "Building", why: "The page note says the key is secret, but gives no example." },
    },
  },
];

// Look-ahead sample items. Weeks, not days. Status can be overridden by state.
export type LookAheadHorizon = "This week" | "Next week" | "Later this term";

export type LookAheadItem = {
  id: string;
  horizon: LookAheadHorizon;
  title: string;
  detail: string;
  to: string;
  /** What the item's status follows in the course state. */
  follows?: "review" | "unit-pack";
  status: "Ready to print" | "In progress" | "Waiting on review" | "Not started" | "Idea" | "Needs you";
  forNana: boolean;
};

export const lookAheadItems: readonly LookAheadItem[] = [
  { id: "la-review", horizon: "This week", title: "Review the Session 1 photo", detail: "Unit 2, Her own VPS. Tutor-bot has drafted levels. Mauro confirms.", to: "/mentor/review/rv-u2-s1", follows: "review", status: "Waiting on review", forNana: false },
  { id: "la-pack", horizon: "This week", title: "Unit 2 pack: guides and rubric", detail: "Approve and print once the mentor guide, child guide, and rubric are all Ready.", to: "/mentor/units/u2", follows: "unit-pack", status: "In progress", forNana: false },
  { id: "la-s2", horizon: "This week", title: "Session 2: make a folder, write a file", detail: "Antonia has the page. She sends a photo in Telegram when it is done.", to: "/today", status: "In progress", forNana: true },
  { id: "la-s3", horizon: "Next week", title: "Session 3: say hello on the web", detail: "Pages TL-U2-S3-P1 are drafted. About 60 minutes.", to: "/mentor/units/u2", status: "Not started", forNana: false },
  { id: "la-nana", horizon: "Next week", title: "Ask Antonia to show you her page", detail: "After Session 3 she will have one page on the web. A few minutes with Nana is the best audience.", to: "/look-ahead", status: "Needs you", forNana: true },
  { id: "la-u3", horizon: "Later this term", title: "Unit 3: GitHub", detail: "About 3 weeks. Still an idea. Nothing to print yet.", to: "/mentor/tinker", status: "Idea", forNana: false },
  { id: "la-show", horizon: "Later this term", title: "Unit 2 show-off", detail: "Antonia explains her server to the family.", to: "/mentor/units/u2", status: "Not started", forNana: true },
];

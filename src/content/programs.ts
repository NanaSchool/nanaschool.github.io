export type Program = {
  slug: string;
  title: string;
  summary: string;
  ages: string;
  format: string;
  sampleProject: string;
  details: readonly string[];
  sample: true;
};

export const programsIntro = {
  eyebrow: "Sample copy",
  title: "Three areas, one week.",
  lede: "Each card is a placeholder for how this homeschool might describe the work. Ages and projects are samples, not a roster.",
};

export const programs: readonly Program[] = [
  {
    slug: "music",
    title: "Music",
    summary:
      "Short daily practice on a real instrument, plus one longer block for listening.",
    ages: "Sample range: about 5–12",
    format: "Ten quiet minutes most days, and one unhurried listening block",
    sampleProject:
      "Learn a folk melody by ear, then write the rhythm in the notebook.",
    details: [
      "Practice is short enough to finish. Scales, a tune, and a stop.",
      "Listening is its own work: one piece, played twice, with a few words about what changed.",
      "Once a week the household hears the tune. That is the recital.",
    ],
    sample: true,
  },
  {
    slug: "tinker-lab",
    title: "Tinker Lab",
    summary:
      "Technology as materials: switches, cardboard, simple mechanisms, and taking something apart.",
    ages: "Sample range: about 6–14",
    format: "One project at a time, with the steps written down and the tools put away",
    sampleProject:
      "A cardboard marble run with a paper-clip switch that stops the marble.",
    details: [
      "The lab is a table that gets cleared. Parts live in jars with handwritten labels.",
      "A project starts with a question and a sketch. Code shows up only if the object needs it.",
      "When it works, or when it does not, the notebook gets a drawing and one sentence.",
    ],
    sample: true,
  },
  {
    slug: "core-studies",
    title: "Core studies",
    summary:
      "Reading, handwriting, and mathematics, practiced in both languages of the home.",
    ages: "Sample range: early elementary through middle years",
    format: "Paper first, in the morning, before music or the lab",
    sampleProject:
      "A handwritten field note from a walk, copied once in each home language.",
    details: [
      "Reading is aloud often enough that someone else can hear the sentence.",
      "Math starts with objects on the table. The symbols come after the quantity is obvious.",
      "The two languages share the work. A page is not finished in only one of them when both are available.",
    ],
    sample: true,
  },
];

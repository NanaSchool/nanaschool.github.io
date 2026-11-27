export type JournalEntry = {
  slug: string;
  title: string;
  area: "Music" | "Tinker Lab" | "Core studies";
  when: string;
  summary: string;
  sample: true;
};

export const journalIntro = {
  eyebrow: "Sample copy",
  title: "Project journal",
  lede: "A placeholder grid for notes we might keep later. Every card is invented. None of it is a real student’s work.",
};

export const journal: readonly JournalEntry[] = [
  {
    slug: "marble-corner",
    title: "A marble run that turns a corner",
    area: "Tinker Lab",
    when: "Sample week",
    summary:
      "The corner kept throwing the marble off the table. The fix was a taller wall, drawn in the notebook before it was taped on.",
    sample: true,
  },
  {
    slug: "folk-tune",
    title: "A folk tune we can almost play",
    area: "Music",
    when: "Sample week",
    summary:
      "Four phrases, learned by ear. The last one still rushes. We wrote the rhythm, not the letter names.",
    sample: true,
  },
  {
    slug: "park-path",
    title: "Field notes from the park path",
    area: "Core studies",
    when: "Sample week",
    summary:
      "One page about three trees, handwritten, then retold in the other language of the home. The second page was shorter and clearer.",
    sample: true,
  },
  {
    slug: "paper-clip-switch",
    title: "A switch that only works sometimes",
    area: "Tinker Lab",
    when: "Sample week",
    summary:
      "A paper clip, a bit of foil, and a battery from the drawer. It closed the circuit once. The note says: press harder, or find a better hinge.",
    sample: true,
  },
  {
    slug: "slower-copywork",
    title: "Copywork that got slower",
    area: "Core studies",
    when: "Sample week",
    summary:
      "The same sentence, three days in a row. The letters got larger and the line got quieter. That was the point.",
    sample: true,
  },
  {
    slug: "listening-map",
    title: "A listening map of a short piece",
    area: "Music",
    when: "Sample week",
    summary:
      "Two listens. A line of marks for loud, soft, and the place the tune comes back. No recording was kept.",
    sample: true,
  },
];

export type JournalEntry = {
  slug: string;
  title: string;
  subject: "Piano" | "Tinker Lab" | "Language Arts";
  when: string;
  summary: string;
  notes: readonly string[];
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
    subject: "Tinker Lab",
    when: "Sample week",
    summary:
      "The corner kept throwing the marble off the table. The fix was a taller wall, drawn in the notebook before it was taped on.",
    notes: [
      "The first wall was a strip of cardboard about as tall as the marble. The marble still left the track.",
      "We drew the taller wall in the notebook, then cut it. The second try stayed on the table.",
      "Sample note: this entry is invented. It is not a record of a real project.",
    ],
    sample: true,
  },
  {
    slug: "folk-tune",
    title: "A folk tune we can almost play",
    subject: "Piano",
    when: "Sample week",
    summary:
      "Four phrases, learned by ear. The last one still rushes. We wrote the rhythm, not the letter names.",
    notes: [
      "We listened three times before anyone played. The first three phrases sat still. The fourth one hurried.",
      "The notebook has the rhythm marks only. Letter names can wait until the tune is steady.",
      "Sample note: this entry is invented. It is not a record of a real session.",
    ],
    sample: true,
  },
  {
    slug: "park-path",
    title: "Field notes from the park path",
    subject: "Language Arts",
    when: "Sample week",
    summary:
      "One page about three trees, handwritten, then retold in the other language of the home. The second page was shorter and clearer.",
    notes: [
      "The first page named the trees and where they stood along the path.",
      "The retelling used fewer words and kept the same order. That was the useful part.",
      "Sample note: this entry is invented. It is not a record of a real walk.",
    ],
    sample: true,
  },
  {
    slug: "paper-clip-switch",
    title: "A switch that only works sometimes",
    subject: "Tinker Lab",
    when: "Sample week",
    summary:
      "A paper clip, a bit of foil, and a battery from the drawer. It closed the circuit once. The note says: press harder, or find a better hinge.",
    notes: [
      "The clip touched the foil once and the little bulb lit. The second press did nothing.",
      "The notebook says to draw the hinge before building it again.",
      "Sample note: this entry is invented. It is not a record of a real circuit.",
    ],
    sample: true,
  },
  {
    slug: "slower-copywork",
    title: "Copywork that got slower",
    subject: "Language Arts",
    when: "Sample week",
    summary:
      "The same sentence, three days in a row. The letters got larger and the line got quieter. That was the point.",
    notes: [
      "Day one was fast and crowded. Day two slowed down. Day three left space between the words.",
      "We kept the sentence the same so the change was in the hand, not in the text.",
      "Sample note: this entry is invented. It is not a record of real copywork.",
    ],
    sample: true,
  },
  {
    slug: "listening-map",
    title: "A listening map of a short piece",
    subject: "Piano",
    when: "Sample week",
    summary:
      "Two listens. A line of marks for loud, soft, and the place the tune comes back. No recording was kept.",
    notes: [
      "The first listen was only for the shape. The second listen added marks for loud and soft.",
      "The tune comes back once, near the end. That is the only place we circled.",
      "Sample note: this entry is invented. No recording was made, and none is stored here.",
    ],
    sample: true,
  },
];

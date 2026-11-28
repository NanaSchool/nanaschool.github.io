export const weekdays = [
  { id: "mon", label: "Monday" },
  { id: "tue", label: "Tuesday" },
  { id: "wed", label: "Wednesday" },
  { id: "thu", label: "Thursday" },
  { id: "fri", label: "Friday" },
] as const;

export type WeekdayId = (typeof weekdays)[number]["id"];

/** Subject names (English), the ones the sample week uses. */
export const planAreas = [
  "Math",
  "Piano",
  "Cello",
  "Natural Sciences",
  "English",
  "Language Arts",
  "Tinker Lab",
] as const;
export type PlanArea = (typeof planAreas)[number];

export const planStatuses = ["planned", "done", "skipped", "moved"] as const;
export type PlanStatus = (typeof planStatuses)[number];

export type PlanItem = {
  id: string;
  day: WeekdayId;
  area: PlanArea;
  title: string;
  plain: string;
  materials: readonly string[];
};

export const planItems: readonly PlanItem[] = [
  {
    id: "mon-core",
    day: "mon",
    area: "Language Arts",
    title: "Copywork",
    plain: "Write one page. Stop while the letters are still clear.",
    materials: ["Pencil", "Lined page"],
  },
  {
    id: "mon-music",
    day: "mon",
    area: "Piano",
    title: "Scales",
    plain: "Play five minutes of scales, then stop.",
    materials: ["House instrument"],
  },
  {
    id: "mon-tinker",
    day: "mon",
    area: "Tinker Lab",
    title: "Sort the parts",
    plain: "Empty one jar and put each kind of part in its own pile.",
    materials: ["Parts jar", "Scrap labels"],
  },
  {
    id: "tue-core",
    day: "tue",
    area: "English",
    title: "Read and retell",
    plain: "Read a short page aloud, then retell it in the other home language.",
    materials: ["Current book"],
  },
  {
    id: "tue-music",
    day: "tue",
    area: "Cello",
    title: "Folk tune",
    plain: "Learn the next phrase of the folk tune by ear.",
    materials: ["House instrument", "Notebook"],
  },
  {
    id: "tue-tinker",
    day: "tue",
    area: "Tinker Lab",
    title: "Sketch the path",
    plain: "Draw the marble path, including one corner.",
    materials: ["Pencil", "Scrap paper"],
  },
  {
    id: "wed-core",
    day: "wed",
    area: "Math",
    title: "Count, then write",
    plain: "Count a handful of objects, then write the number.",
    materials: ["Small objects", "Pencil"],
  },
  {
    id: "wed-music",
    day: "wed",
    area: "Piano",
    title: "Listening",
    plain: "Listen to the short piece twice and mark loud and soft.",
    materials: ["Listening page"],
  },
  {
    id: "wed-tinker",
    day: "wed",
    area: "Tinker Lab",
    title: "First chute",
    plain: "Cut the first cardboard chute.",
    materials: ["Cardboard", "Scissors", "Tape"],
  },
  {
    id: "thu-core",
    day: "thu",
    area: "Language Arts",
    title: "Slower copy",
    plain: "Copy yesterday's sentence more slowly.",
    materials: ["Pencil", "Lined page"],
  },
  {
    id: "thu-music",
    day: "thu",
    area: "Cello",
    title: "Play together",
    plain: "Play the folk tune with someone else in the house.",
    materials: ["House instrument"],
  },
  {
    id: "thu-tinker",
    day: "thu",
    area: "Tinker Lab",
    title: "Corner wall",
    plain: "Tape a wall onto the corner so the marble stays on.",
    materials: ["Cardboard", "Tape"],
  },
  {
    id: "fri-core",
    day: "fri",
    area: "Natural Sciences",
    title: "Read the notebook",
    plain: "Read this week's observation notes out loud.",
    materials: ["Notebook"],
  },
  {
    id: "fri-music",
    day: "fri",
    area: "Piano",
    title: "Play it once",
    plain: "Play the tune once for the household.",
    materials: ["House instrument"],
  },
  {
    id: "fri-tinker",
    day: "fri",
    area: "Tinker Lab",
    title: "One marble",
    plain: "Send one marble through and write what happened.",
    materials: ["Marble", "Notebook"],
  },
];

const weekdayIndex: Record<WeekdayId, number> = {
  mon: 1,
  tue: 2,
  wed: 3,
  thu: 4,
  fri: 5,
};

export function weekdayIdForDate(date: Date): WeekdayId | null {
  const match = weekdays.find((day) => weekdayIndex[day.id] === date.getDay());
  return match?.id ?? null;
}

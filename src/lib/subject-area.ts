import type { CardArea } from "@/components/ui/card";

/** Kit color accent per subject. Subjects without one use the plain border. */
const areas: Readonly<Record<string, CardArea>> = {
  mat: "math",
  tl: "tinker",
  pia: "music",
  che: "music",
};

export function areaOf(subjectId: string): CardArea | undefined {
  return areas[subjectId];
}

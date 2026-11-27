export const roles = [
  {
    role: "Parent",
    person: "Parent",
    access: "Week plan, notes, and the printable list",
  },
  {
    role: "Student",
    person: "Student",
    access: "Today's tasks and the tinker checklist",
  },
  {
    role: "Admin",
    person: "Admin",
    access: "Role list and the plans library",
  },
] as const;

export const library = [
  {
    id: "week-plan",
    kind: "Plan",
    title: "Sample week plan",
    note: "Music, tinker lab, and core studies, Monday to Friday.",
  },
  {
    id: "lined-page",
    kind: "Printable",
    title: "Lined copy page",
    note: "A blank page for handwriting. Not a real worksheet file.",
  },
  {
    id: "listening-map",
    kind: "Printable",
    title: "Listening map",
    note: "Marks for loud, soft, and the return of the tune.",
  },
  {
    id: "marble-steps",
    kind: "Plan",
    title: "Marble run steps",
    note: "The tinker lab checklist for the sample project.",
  },
] as const;

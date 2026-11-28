import { subjects } from "@/content/demo/grade7";
import { mentorsOf, sampleUsers } from "@/content/demo/users";

const names = (people: readonly { name: string }[]) =>
  people.map((person) => person.name).join(", ");

/** Roles come from the ACL in users.ts: admins, mentors per subject, the learner. */
export const roles = [
  {
    role: "Admin",
    person: names(sampleUsers.filter((user) => user.isAdmin)),
    access: "Everything: the roles list and the unit packs library",
  },
  {
    role: "Mentor",
    person: "One or more per subject",
    access: subjects
      .map((subject) => {
        const mentors = mentorsOf(subject.id);
        return `${subject.name.en}: ${mentors.length ? names(mentors) : "no mentor yet"}`;
      })
      .join("; "),
  },
  {
    role: "Learner",
    person: names(sampleUsers.filter((user) => user.learner)),
    access: "Today's activities and the workshop checklist",
  },
] as const;

export const library = [
  {
    id: "week-plan",
    kind: "Plan",
    title: "Sample week plan",
    note: "Piano, Cello, Tinker Lab, and more, Monday to Friday.",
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
    kind: "Unit pack",
    title: "Marble run activities",
    note: "The workshop checklist for the sample marble run.",
  },
] as const;

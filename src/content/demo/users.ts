import {
  subjects,
  subjectsForPerson,
  type MentorLabel,
  type Subject,
} from "@/content/demo/grade7";

export type Lang = "es" | "en";

export type SampleUser = {
  id: string;
  name: string;
  isAdmin: boolean;
  /** True for the learner (Antonia). Not a mentor of anything. */
  learner: boolean;
  /** Default UI language. Each person can flip it; see SampleUserProvider. */
  language: Lang;
  /** True when v1 has real screens for this person. */
  hasScreens: boolean;
};

export const sampleUsers: readonly SampleUser[] = [
  { id: "mauro", name: "Mauro", isAdmin: true, learner: false, language: "en", hasScreens: true },
  { id: "nana", name: "Nana", isAdmin: true, learner: false, language: "es", hasScreens: true },
  { id: "patricia", name: "Patricia", isAdmin: false, learner: false, language: "es", hasScreens: false },
  { id: "kenny", name: "Kenny", isAdmin: false, learner: false, language: "es", hasScreens: false },
  { id: "andres", name: "Andrés", isAdmin: false, learner: false, language: "es", hasScreens: false },
  { id: "antonia", name: "Antonia", isAdmin: false, learner: true, language: "en", hasScreens: true },
];

export const learnerId = "antonia";

/** ACL: person id -> subject ids they mentor. Derived from the subject data. */
export const subjectMentors: Readonly<Record<string, readonly string[]>> =
  Object.fromEntries(
    sampleUsers.map((user) => [
      user.id,
      subjectsForPerson(user.id).map((subject) => subject.id),
    ]),
  );

/** People who mentor a subject, in the order the data lists them. */
export function mentorsOf(subjectId: string): readonly SampleUser[] {
  const subject = subjects.find((candidate) => candidate.id === subjectId);
  if (!subject) return [];
  return subject.mentors.flatMap((id) => {
    const person = sampleUsers.find((user) => user.id === id);
    return person ? [person] : [];
  });
}

/** "maestro" for the Piano and Chelo mentors, "mentor" for everyone else. */
export function displayLabel(
  person: SampleUser,
  subject: Subject,
): MentorLabel {
  return subject.mentors.includes(person.id) ? subject.mentorLabel : "mentor";
}

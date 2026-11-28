export type SampleLanguage = "English" | "Spanish";

export type SampleUser = {
  id: string;
  name: string;
  role: "Mentor" | "Learner" | "Nana" | "Tutor" | "Family";
  /** Default language preference. The v1 screens stay in English. */
  language: SampleLanguage;
  /** True when v1 has real screens for this person. */
  hasScreens: boolean;
};

export const sampleUsers: readonly SampleUser[] = [
  { id: "mauro", name: "Mauro", role: "Mentor", language: "English", hasScreens: true },
  { id: "antonia", name: "Antonia", role: "Learner", language: "English", hasScreens: true },
  { id: "nana", name: "Nana", role: "Nana", language: "Spanish", hasScreens: true },
  { id: "kenny", name: "Kenny", role: "Family", language: "Spanish", hasScreens: false },
  { id: "patricia", name: "Patricia", role: "Family", language: "Spanish", hasScreens: false },
];

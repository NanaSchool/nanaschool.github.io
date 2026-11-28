import { createContext, useContext } from "react";
import type { Lang, SampleUser } from "@/content/demo/users";

export type SampleUserContextValue = {
  users: readonly SampleUser[];
  current: SampleUser;
  /** The learner (Antonia). */
  learner: SampleUser;
  /** UI language per sample user. Saved in this browser. */
  languageFor: (id: string) => Lang;
  selectUser: (id: string) => void;
  /** Flip one person's language between Spanish and English. */
  toggleLanguage: (id: string) => void;
};

export const SampleUserContext = createContext<SampleUserContextValue | null>(
  null,
);

export function useSampleUser(): SampleUserContextValue {
  const value = useContext(SampleUserContext);
  if (!value) {
    throw new Error("useSampleUser needs a SampleUserProvider.");
  }
  return value;
}

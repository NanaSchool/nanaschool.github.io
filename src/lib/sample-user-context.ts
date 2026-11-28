import { createContext, useContext } from "react";
import type { SampleLanguage, SampleUser } from "@/content/demo/users";

export type SampleUserContextValue = {
  users: readonly SampleUser[];
  current: SampleUser;
  /** Language preference per sample user, kept in local state only. */
  languageFor: (id: string) => SampleLanguage;
  selectUser: (id: string) => void;
  toggleLanguage: () => void;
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

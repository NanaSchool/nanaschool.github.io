import { useMemo, useState, type ReactNode } from "react";
import { sampleUsers, type SampleLanguage } from "@/content/demo/users";
import { SampleUserContext } from "@/lib/sample-user-context";

/**
 * Local state only. Picking a sample user and flipping their language
 * preference changes a label in the chrome. It does not translate anything.
 */
export function SampleUserProvider({ children }: { children: ReactNode }) {
  const [currentId, setCurrentId] = useState("mauro");
  const [languages, setLanguages] = useState<Record<string, SampleLanguage>>(
    () => Object.fromEntries(sampleUsers.map((u) => [u.id, u.language])),
  );

  const value = useMemo(
    () => ({
      users: sampleUsers,
      current: sampleUsers.find((u) => u.id === currentId) ?? sampleUsers[0],
      languageFor: (id: string) =>
        languages[id] ?? sampleUsers.find((u) => u.id === id)?.language ?? "English",
      selectUser: setCurrentId,
      toggleLanguage: () =>
        setLanguages((prev) => ({
          ...prev,
          [currentId]: prev[currentId] === "Spanish" ? "English" : "Spanish",
        })),
    }),
    [currentId, languages],
  );

  return <SampleUserContext value={value}>{children}</SampleUserContext>;
}

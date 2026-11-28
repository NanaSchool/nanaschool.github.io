import { useMemo, useState, type ReactNode } from "react";
import { learnerId, sampleUsers, type Lang } from "@/content/demo/users";
import { SampleUserContext } from "@/lib/sample-user-context";

export const LANG_STORAGE_KEY = "nanaschool.lang.v1";

type LangMap = Record<string, Lang>;

const defaults: LangMap = Object.fromEntries(
  sampleUsers.map((user) => [user.id, user.language]),
);

function isLang(value: unknown): value is Lang {
  return value === "es" || value === "en";
}

// Guarded: prerender and some test environments have no usable localStorage.
function readSaved(): LangMap {
  try {
    if (typeof localStorage === "undefined") return defaults;
    const raw = localStorage.getItem(LANG_STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    if (!parsed || typeof parsed !== "object") return defaults;
    const saved: LangMap = { ...defaults };
    for (const [id, value] of Object.entries(parsed)) {
      if (id in defaults && isLang(value)) saved[id] = value;
    }
    return saved;
  } catch {
    return defaults;
  }
}

function save(languages: LangMap) {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(LANG_STORAGE_KEY, JSON.stringify(languages));
  } catch {
    // Private mode or a full quota: the choice just lasts until reload.
  }
}

/**
 * Local state only. Picking a sample user changes who "you" are; each person's
 * language is remembered in this browser under `nanaschool.lang.v1`.
 */
export function SampleUserProvider({ children }: { children: ReactNode }) {
  const [currentId, setCurrentId] = useState("mauro");
  const [languages, setLanguages] = useState<LangMap>(readSaved);

  const value = useMemo(() => {
    const learner = sampleUsers.find((u) => u.id === learnerId) ?? sampleUsers[0];
    return {
      users: sampleUsers,
      current: sampleUsers.find((u) => u.id === currentId) ?? sampleUsers[0],
      learner,
      languageFor: (id: string): Lang =>
        languages[id] ?? defaults[id] ?? "es",
      selectUser: setCurrentId,
      toggleLanguage: (id: string) => {
        const next: LangMap = {
          ...languages,
          [id]: languages[id] === "es" ? "en" : "es",
        };
        setLanguages(next);
        save(next);
      },
    };
  }, [currentId, languages]);

  return <SampleUserContext value={value}>{children}</SampleUserContext>;
}

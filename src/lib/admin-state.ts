import { useCallback, useState } from "react";
import { library, roles } from "@/content/demo/admin";
import { planAreas, weekdays, type PlanArea, type WeekdayId } from "@/content/demo/planner";
import { demoStorageKeys } from "@/lib/demo-storage";

const STORAGE_KEY = demoStorageKeys.admin;

export type DemoPerson = {
  id: string;
  role: string;
  person: string;
  access: string;
};

export type PlanTemplateItem = {
  id: string;
  day: WeekdayId;
  area: PlanArea;
  title: string;
};

export type LibraryItem = {
  id: string;
  kind: string;
  title: string;
  note: string;
  tags: string[];
};

export type AdminState = {
  people: DemoPerson[];
  template: PlanTemplateItem[];
  library: LibraryItem[];
};

const seedLibraryTags: Record<string, string[]> = {
  "week-plan": ["week", "plan"],
  "lined-page": ["handwriting", "printable"],
  "listening-map": ["music", "printable"],
  "marble-steps": ["tinker", "unit pack"],
};

function newId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `id-${Date.now()}`;
}

export function seedAdminState(): AdminState {
  return {
    people: roles.map((row) => ({
      id: row.role.toLowerCase(),
      role: row.role,
      person: row.person,
      access: row.access,
    })),
    template: [
      { id: "tpl-mon", day: "mon", area: "Language Arts", title: "Copywork" },
      { id: "tpl-tue", day: "tue", area: "Cello", title: "Folk tune" },
      { id: "tpl-wed", day: "wed", area: "Tinker Lab", title: "Sketch the path" },
    ],
    library: library.map((item) => ({
      id: item.id,
      kind: item.kind,
      title: item.title,
      note: item.note,
      tags: seedLibraryTags[item.id] ?? [item.kind.toLowerCase()],
    })),
  };
}

function isDay(value: unknown): value is WeekdayId {
  return typeof value === "string" && weekdays.some((day) => day.id === value);
}

function isArea(value: unknown): value is PlanArea {
  return planAreas.some((area) => area === value);
}

function loadState(): AdminState {
  const seed = seedAdminState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seed;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return seed;
    const record = parsed as Partial<AdminState>;
    return {
      people: Array.isArray(record.people)
        ? record.people.filter(
            (row): row is DemoPerson =>
              !!row &&
              typeof row.id === "string" &&
              typeof row.role === "string" &&
              typeof row.person === "string" &&
              typeof row.access === "string",
          )
        : seed.people,
      template: Array.isArray(record.template)
        ? record.template.filter(
            (row): row is PlanTemplateItem =>
              !!row &&
              typeof row.id === "string" &&
              isDay(row.day) &&
              isArea(row.area) &&
              typeof row.title === "string",
          )
        : seed.template,
      library: Array.isArray(record.library)
        ? record.library.flatMap((row) => {
            if (
              !row ||
              typeof row.id !== "string" ||
              typeof row.kind !== "string" ||
              typeof row.title !== "string" ||
              typeof row.note !== "string" ||
              !Array.isArray(row.tags)
            ) {
              return [];
            }
            const tags = row.tags.filter(
              (tag): tag is string => typeof tag === "string" && tag.length > 0,
            );
            return [{ id: row.id, kind: row.kind, title: row.title, note: row.note, tags }];
          })
        : seed.library,
    };
  } catch {
    return seed;
  }
}

function saveState(state: AdminState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Edits stay on screen for this visit.
  }
}

export function useAdminState() {
  const [state, setState] = useState<AdminState>(loadState);

  const update = useCallback((recipe: (current: AdminState) => AdminState) => {
    setState((current) => {
      const next = recipe(current);
      saveState(next);
      return next;
    });
  }, []);

  return { state, update, newId };
}

import { useCallback, useState } from "react";
import {
  planStatuses,
  weekdays,
  type PlanStatus,
  type WeekdayId,
} from "@/content/demo/planner";
import { demoStorageKeys } from "@/lib/demo-storage";

const STORAGE_KEY = demoStorageKeys.planner;

export type PlanRecord = {
  status: PlanStatus;
  note: string;
  day?: WeekdayId;
  submitted?: boolean;
};

function isStatus(value: unknown): value is PlanStatus {
  return (
    typeof value === "string" &&
    planStatuses.some((status) => status === value)
  );
}

function isDay(value: unknown): value is WeekdayId {
  return (
    typeof value === "string" && weekdays.some((day) => day.id === value)
  );
}

function loadRecords(): Record<string, PlanRecord> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const records: Record<string, PlanRecord> = {};
    for (const [id, value] of Object.entries(parsed)) {
      if (!value || typeof value !== "object") continue;
      const candidate = value as {
        status?: unknown;
        note?: unknown;
        day?: unknown;
        submitted?: unknown;
      };
      records[id] = {
        status: isStatus(candidate.status) ? candidate.status : "planned",
        note: typeof candidate.note === "string" ? candidate.note : "",
        ...(isDay(candidate.day) ? { day: candidate.day } : {}),
        ...(candidate.submitted === true ? { submitted: true } : {}),
      };
    }
    return records;
  } catch {
    return {};
  }
}

function saveRecords(records: Record<string, PlanRecord>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Private mode and full storage both leave the demo in memory only.
  }
}

export function usePlanState() {
  const [records, setRecords] = useState<Record<string, PlanRecord>>(loadRecords);

  const update = useCallback((id: string, patch: Partial<PlanRecord>) => {
    setRecords((current) => {
      const previous = current[id] ?? { status: "planned", note: "" };
      const next = { ...current, [id]: { ...previous, ...patch } };
      saveRecords(next);
      return next;
    });
  }, []);

  const move = useCallback((id: string, day: WeekdayId) => {
    update(id, { day });
  }, [update]);

  const reset = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage failures; the in-memory plan still clears.
    }
    setRecords({});
  }, []);

  return { records, update, move, reset };
}

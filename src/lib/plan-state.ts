import { useCallback, useState } from "react";
import {
  planStatuses,
  type PlanStatus,
} from "@/content/demo/planner";
import { demoStorageKeys } from "@/lib/demo-storage";

const STORAGE_KEY = demoStorageKeys.planner;

export type PlanRecord = {
  status: PlanStatus;
  note: string;
};

function isStatus(value: unknown): value is PlanStatus {
  return (
    typeof value === "string" &&
    planStatuses.some((status) => status === value)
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
      const candidate = value as { status?: unknown; note?: unknown };
      records[id] = {
        status: isStatus(candidate.status) ? candidate.status : "planned",
        note: typeof candidate.note === "string" ? candidate.note : "",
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

  const reset = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage failures; the in-memory plan still clears.
    }
    setRecords({});
  }, []);

  return { records, update, reset };
}

import { useSyncExternalStore } from "react";
import {
  courseArc,
  sampleReviews,
  unit1Rubric,
  type Level,
  type PackState,
  type RubricCriterion,
  type SessionStatus,
  type UnitStatus,
} from "@/content/demo/tinker";
import type { MessageKey } from "@/content/i18n/es";
import { demoStorageKeys } from "@/lib/demo-storage";

export type RubricError = Extract<MessageKey, `rubric.err.${string}`>;

const STORAGE_KEY = demoStorageKeys.course;

export type Rubric = { criteria: RubricCriterion[]; saved: boolean };

/** "none" means not enough evidence. undefined means not decided yet. */
export type ReviewChoice = Level | "none";

export type ReviewState = {
  choices: Record<string, ReviewChoice | undefined>;
  note: string;
  celebrate: boolean;
  confirmed: boolean;
};

export type CourseState = {
  unitOrder: string[];
  unitStatus: Record<string, UnitStatus>;
  arcApproved: boolean;
  sessionStatus: Record<string, SessionStatus>;
  rubrics: Record<string, Rubric>;
  reviews: Record<string, ReviewState>;
  today: { activitiesDone: boolean[]; received: boolean; streak: number };
};

export const BASE_STREAK = 3;

function cloneCriteria(list: readonly RubricCriterion[]): RubricCriterion[] {
  return list.map((c) => ({ ...c, levels: { ...c.levels } }));
}

export function seedCourseState(): CourseState {
  const sessionStatus: Record<string, SessionStatus> = {};
  for (const unit of courseArc) {
    for (const session of unit.sessions) sessionStatus[session.id] = session.status;
  }
  return {
    unitOrder: courseArc.map((u) => u.id),
    unitStatus: Object.fromEntries(courseArc.map((u) => [u.id, u.status])),
    arcApproved: false,
    sessionStatus,
    rubrics: {
      // Starts as a draft so the unit view shows what is still open.
      "tl-7-u1": { criteria: cloneCriteria(unit1Rubric), saved: false },
    },
    reviews: Object.fromEntries(
      sampleReviews.map((r) => [
        r.id,
        { choices: {}, note: "", celebrate: false, confirmed: false },
      ]),
    ),
    today: { activitiesDone: [false, false], received: false, streak: BASE_STREAK },
  };
}

function load(): CourseState {
  const seed = seedCourseState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seed;
    const parsed = JSON.parse(raw) as Partial<CourseState>;
    return { ...seed, ...parsed };
  } catch {
    return seed;
  }
}

let state: CourseState = load();
const listeners = new Set<() => void>();

function commit(next: CourseState) {
  state = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage can be blocked. The state still works for this visit.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useCourse(): CourseState {
  return useSyncExternalStore(subscribe, () => state, () => state);
}

export function resetCourseState() {
  commit(seedCourseState());
}

/** Rubric ready means saved, 3 to 5 criteria, every kid wording filled in. */
export function rubricProblem(criteria: readonly RubricCriterion[]): RubricError | null {
  if (criteria.length < 3 || criteria.length > 5) {
    return "rubric.err.count";
  }
  if (criteria.some((c) => c.kid.trim() === "")) {
    return "rubric.err.kid";
  }
  if (criteria.some((c) => Object.values(c.levels).some((l) => l.trim() === ""))) {
    return "rubric.err.levels";
  }
  return null;
}

export function rubricState(s: CourseState, unitId: string): PackState {
  const rubric = s.rubrics[unitId];
  if (!rubric) return "Missing";
  return rubric.saved && rubricProblem(rubric.criteria) === null ? "Ready" : "Draft";
}

export function packStates(s: CourseState, unitId: string) {
  const unit = courseArc.find((u) => u.id === unitId);
  const mentorGuide = unit?.mentorGuide ?? "Missing";
  const childGuide = unit?.childGuide ?? "Missing";
  const rubric = rubricState(s, unitId);
  return {
    mentorGuide,
    childGuide,
    rubric,
    allReady: [mentorGuide, childGuide, rubric].every((p) => p === "Ready"),
  };
}

export const courseActions = {
  moveUnit(from: number, to: number) {
    if (from === to || from < 0 || to < 0) return;
    const order = [...state.unitOrder];
    if (from >= order.length || to >= order.length) return;
    const [moved] = order.splice(from, 1);
    order.splice(to, 0, moved);
    commit({ ...state, unitOrder: order, arcApproved: false });
  },
  approveArc() {
    commit({ ...state, arcApproved: true });
  },
  setUnitStatus(unitId: string, status: UnitStatus) {
    commit({ ...state, unitStatus: { ...state.unitStatus, [unitId]: status } });
  },
  startRubric(unitId: string) {
    if (state.rubrics[unitId]) return;
    const blank = (i: number): RubricCriterion => ({
      id: `${unitId}-c${i}`,
      kid: "",
      levels: { Starting: "", Building: "", Solid: "", Beyond: "" },
      evidence: "Photo",
      mentorNote: "",
    });
    commit({
      ...state,
      rubrics: {
        ...state.rubrics,
        [unitId]: { criteria: [1, 2, 3].map(blank), saved: false },
      },
    });
  },
  /** Any edit makes the rubric a draft again until it is saved. */
  editRubric(unitId: string, criteria: RubricCriterion[]) {
    commit({
      ...state,
      rubrics: { ...state.rubrics, [unitId]: { criteria, saved: false } },
    });
  },
  saveRubric(unitId: string): RubricError | null {
    const rubric = state.rubrics[unitId];
    if (!rubric) return "rubric.err.none";
    const problem = rubricProblem(rubric.criteria);
    if (problem) return problem;
    commit({
      ...state,
      rubrics: { ...state.rubrics, [unitId]: { ...rubric, saved: true } },
    });
    return null;
  },
  updateReview(id: string, patch: Partial<ReviewState>) {
    const current = state.reviews[id];
    if (!current) return;
    commit({ ...state, reviews: { ...state.reviews, [id]: { ...current, ...patch } } });
  },
  confirmReview(id: string, sessionId: string) {
    const current = state.reviews[id];
    if (!current) return;
    commit({
      ...state,
      reviews: { ...state.reviews, [id]: { ...current, confirmed: true } },
      sessionStatus: { ...state.sessionStatus, [sessionId]: "Reviewed" },
    });
  },
  setActivityDone(index: number, value: boolean) {
    const activitiesDone = [...state.today.activitiesDone];
    activitiesDone[index] = value;
    commit({ ...state, today: { ...state.today, activitiesDone } });
  },
  markPhotoReceived() {
    if (state.today.received) return;
    commit({
      ...state,
      today: { ...state.today, received: true, streak: BASE_STREAK + 1 },
    });
  },
};

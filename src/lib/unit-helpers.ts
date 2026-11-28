import { legacyUnitIds } from "@/content/demo/grade7";
import { courseArc, type CourseUnit, type SessionStatus } from "@/content/demo/tinker";
import type { CourseState } from "@/lib/course-state";
import type { Translate } from "@/lib/i18n";

/** The Tinker Lab unit with a full pack. Old ids (u1..u5) resolve too. */
export function findUnit(id: string | undefined): CourseUnit | undefined {
  const resolved = id ? (legacyUnitIds[id] ?? id) : id;
  return courseArc.find((u) => u.id === resolved);
}

/** 1-based place of the unit in the current arc order. */
export function unitPosition(state: CourseState, unitId: string): number {
  return state.unitOrder.indexOf(unitId) + 1;
}

export function sessionStatusOf(
  state: CourseState,
  sessionId: string,
  fallback: SessionStatus,
): SessionStatus {
  return state.sessionStatus[sessionId] ?? fallback;
}

/** Opportunistic next-up line. A waiting review comes first. */
export function nextUpLine(state: CourseState, unit: CourseUnit, t: Translate): string {
  if (unit.sessions.length === 0) return t("unit.nextUp.empty");
  const waiting = Object.entries(state.reviews).find(
    ([, review]) => !review.confirmed,
  );
  const waitingSession = unit.sessions.find(
    (s) => waiting && waiting[0].endsWith(s.id) && state.sessionStatus[s.id] === "In progress",
  );
  if (waitingSession) {
    return t("unit.nextUp.review", {
      n: String(waitingSession.number),
      title: waitingSession.title,
    });
  }
  const next = unit.sessions.find((s) => {
    const status = sessionStatusOf(state, s.id, s.status);
    return status === "Not started" || status === "In progress";
  });
  return next
    ? t("unit.nextUp.session", { n: String(next.number), title: next.title })
    : t("unit.nextUp.done");
}

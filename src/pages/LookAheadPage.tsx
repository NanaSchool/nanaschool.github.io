import { Link, useSearchParams } from "react-router";
import { Seo } from "@/components/Seo";
import { Chip, type ChipStatus } from "@/components/kit/Chip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  lookAheadItems,
  type LookAheadHorizon,
  type LookAheadItem,
} from "@/content/demo/tinker";
import { packStates, useCourse, type CourseState } from "@/lib/course-state";

const horizons: readonly LookAheadHorizon[] = [
  "This week",
  "Next week",
  "Later this term",
];

function statusOf(state: CourseState, item: LookAheadItem): ChipStatus {
  if (item.follows === "review") {
    return state.reviews["rv-tl-7-u1-s1"]?.confirmed ? "Reviewed" : "Waiting on review";
  }
  if (item.follows === "unit-pack") {
    if (state.unitStatus["tl-7-u1"] === "Printed") return "Printed";
    return packStates(state, "tl-7-u1").allReady ? "Ready to print" : "In progress";
  }
  return item.status;
}

export function LookAheadPage() {
  const state = useCourse();
  const [params, setParams] = useSearchParams();
  const view = params.get("view") === "nana" ? "nana" : "mentor";

  const items = lookAheadItems
    .filter((item) => view === "mentor" || item.forNana)
    .map((item) => ({ item, status: statusOf(state, item) }));

  const count = (s: ChipStatus) => items.filter((i) => i.status === s).length;
  const next =
    view === "mentor"
      ? items.find((i) => i.status === "Waiting on review" || i.status === "Ready to print")
      : items.find((i) => i.status === "Needs you");

  return (
    <>
      <Seo
        title="Look-ahead — NanaSchool"
        description="A forward view of the weeks to come: what is ready to print, in progress, or waiting on review. Not a day timetable. Sample data only."
      />
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-3">
          <p className="text-sm font-extrabold tracking-wide text-warm uppercase">
            Look-ahead
          </p>
          <h1>{view === "mentor" ? "The weeks ahead" : "What is coming for Nana"}</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            {view === "mentor"
              ? "What is ready to print, in progress, or waiting on review. Weeks, not days."
              : "A light look at Antonia's weeks, and the few places you are needed."}
          </p>
          <div role="group" aria-label="View" className="flex gap-2">
            {(["mentor", "nana"] as const).map((key) => (
              <Button
                key={key}
                type="button"
                variant="secondary"
                size="sm"
                aria-pressed={view === key}
                className={view === key ? "border-ink" : undefined}
                onClick={() => setParams(key === "nana" ? { view: "nana" } : {})}
              >
                {key === "mentor" ? "Mentor view" : "Nana view"}
              </Button>
            ))}
          </div>
        </header>

        {view === "mentor" ? (
          <ul className="flex flex-wrap gap-3" aria-label="Counts">
            {(["Ready to print", "In progress", "Waiting on review"] as const).map((s) => (
              <li key={s} className="flex items-center gap-2">
                <Chip status={s} />
                <span className="font-extrabold">{count(s)}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {next ? (
          <div className="flex flex-col gap-2">
            <p className="font-bold">
              {view === "mentor" ? "Your next thing: " : "Where you are needed: "}
              {next.item.title}
            </p>
            <div>
              <Button asChild size="lg">
                <Link to={view === "nana" ? "/today" : next.item.to}>
                  {view === "nana" ? "See what Antonia is working on" : "Open it"}
                </Link>
              </Button>
            </div>
          </div>
        ) : null}

        {horizons.map((horizon) => {
          const inHorizon = items.filter((i) => i.item.horizon === horizon);
          if (inHorizon.length === 0) return null;
          return (
            <section
              key={horizon}
              aria-labelledby={`h-${horizon}`}
              className="flex flex-col gap-4"
            >
              <h2 id={`h-${horizon}`} className="text-xl">
                {horizon}
              </h2>
              <ul className="flex flex-col gap-6">
                {inHorizon.map(({ item, status }) => (
                  <li key={item.id}>
                    <Card
                      tone="paper"
                      size="sm"
                      area={status === "Needs you" ? "nana" : undefined}
                    >
                      <div className="flex flex-col gap-2 px-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <h3 className="text-lg">{item.title}</h3>
                          <Chip status={status} />
                        </div>
                        <p className="text-muted-foreground">{item.detail}</p>
                        {view === "mentor" ? (
                          <p>
                            <Link
                              to={item.to}
                              className="inline-flex min-h-11 items-center font-bold text-sky underline"
                            >
                              Open
                              <span className="sr-only"> {item.title}</span>
                            </Link>
                          </p>
                        ) : null}
                      </div>
                    </Card>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}

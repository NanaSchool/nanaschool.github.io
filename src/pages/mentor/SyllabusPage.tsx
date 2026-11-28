import { ArrowDownIcon, ArrowUpIcon, GripVerticalIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { Seo } from "@/components/Seo";
import { Chip } from "@/components/kit/Chip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { courseArc } from "@/content/demo/tinker";
import { courseActions, useCourse } from "@/lib/course-state";

export function SyllabusPage() {
  const state = useCourse();
  const [dragFrom, setDragFrom] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);
  const [announce, setAnnounce] = useState("");

  const units = state.unitOrder.map((id) => courseArc.find((u) => u.id === id)!);
  const totalWeeks = units.reduce((sum, u) => sum + u.weeks, 0);

  function move(from: number, to: number) {
    if (to < 0 || to >= units.length) return;
    courseActions.moveUnit(from, to);
    setAnnounce(`${units[from].title} moved to position ${to + 1}.`);
  }

  return (
    <>
      <Seo
        title="Course arc — NanaSchool"
        description="The Tinker Lab course arc as an ordered board of units with status and duration estimates. Reorder and approve. Sample data only."
      />
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-3">
          <p className="text-sm font-extrabold tracking-wide text-warm uppercase">
            Tinker Lab
          </p>
          <h1>Course arc</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Five units in order, about {totalWeeks} weeks in all. Durations are
            estimates, not dates. Drag a unit, or use the arrow buttons.
          </p>
        </header>

        <div className="flex flex-wrap items-center gap-4">
          <Button
            type="button"
            size="lg"
            disabled={state.arcApproved}
            onClick={courseActions.approveArc}
          >
            {state.arcApproved ? "Arc approved" : "Approve arc"}
          </Button>
          <p role="status" className="text-sm font-semibold">
            {state.arcApproved
              ? "This order is approved. Moving a unit reopens it."
              : "Order not approved yet."}
          </p>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {announce}
        </p>

        <ol className="flex flex-col gap-4" aria-label="Units in order">
          {units.map((unit, index) => (
            <li
              key={unit.id}
              draggable
              onDragStart={(event) => {
                setDragFrom(index);
                event.dataTransfer.effectAllowed = "move";
              }}
              onDragOver={(event) => {
                event.preventDefault();
                setOverIndex(index);
              }}
              onDrop={(event) => {
                event.preventDefault();
                if (dragFrom !== null) move(dragFrom, index);
                setDragFrom(null);
                setOverIndex(null);
              }}
              onDragEnd={() => {
                setDragFrom(null);
                setOverIndex(null);
              }}
              className={overIndex === index && dragFrom !== null ? "opacity-60" : undefined}
            >
              <Card area="tinker" tone={unit.sessions.length ? "sand" : "paper"} size="sm">
                <div className="flex items-start gap-3 px-4">
                  <GripVerticalIcon
                    className="mt-1 hidden size-6 shrink-0 cursor-grab text-muted-foreground sm:block"
                    aria-hidden
                  />
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-xl">
                        <span className="text-muted-foreground">
                          Unit {index + 1}:{" "}
                        </span>
                        {unit.title}
                      </h2>
                      <Chip status={state.unitStatus[unit.id] ?? unit.status} />
                    </div>
                    <p>{unit.summary}</p>
                    <p className="text-sm font-bold text-muted-foreground">
                      About {unit.weeks} weeks
                      {unit.sessions.length
                        ? ` · ${unit.sessions.length} sessions`
                        : " · sessions not planned yet"}
                    </p>
                    <p>
                      <Link
                        to={`/mentor/units/${unit.id}`}
                        className="inline-flex min-h-11 items-center font-bold text-sky underline"
                      >
                        Open {unit.title}
                      </Link>
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col gap-1">
                    <Button
                      type="button"
                      variant="secondary"
                      size="icon-sm"
                      disabled={index === 0}
                      onClick={() => move(index, index - 1)}
                      aria-label={`Move ${unit.title} earlier`}
                    >
                      <ArrowUpIcon aria-hidden />
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      size="icon-sm"
                      disabled={index === units.length - 1}
                      onClick={() => move(index, index + 1)}
                      aria-label={`Move ${unit.title} later`}
                    >
                      <ArrowDownIcon aria-hidden />
                    </Button>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ol>
        <p className="text-sm text-muted-foreground">
          Page codes stay with their unit when you reorder, so TL-U2 is always
          Her own VPS.
        </p>
      </div>
    </>
  );
}

import { useState, type DragEvent, type KeyboardEvent, type PointerEvent } from "react";
import { Seo } from "@/components/Seo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { demoMeta } from "@/content/demo/meta";
import {
  planAreas,
  planItems,
  planStatuses,
  weekdayIdForDate,
  weekdays,
  type PlanArea,
  type PlanItem,
  type PlanStatus,
  type WeekdayId,
} from "@/content/demo/planner";
import { usePlanState, type PlanRecord } from "@/lib/plan-state";

const statusLabel: Record<PlanStatus, string> = {
  planned: "Planned",
  done: "Done",
  skipped: "Skipped",
  moved: "Moved",
};

const fieldClass =
  "min-h-11 w-full rounded-md border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

function isPlanStatus(value: string): value is PlanStatus {
  return planStatuses.some((status) => status === value);
}

function isWeekday(value: string | null | undefined): value is WeekdayId {
  return weekdays.some((day) => day.id === value);
}

function placedDay(item: PlanItem, record: PlanRecord | undefined): WeekdayId {
  return record?.day ?? item.day;
}

export function PlannerPage() {
  const { records, update, move } = usePlanState();
  const [todayId] = useState(() => weekdayIdForDate(new Date()));
  const [areas, setAreas] = useState<ReadonlySet<PlanArea>>(
    () => new Set(planAreas),
  );
  const [dragId, setDragId] = useState<string | null>(null);
  const [overDay, setOverDay] = useState<WeekdayId | null>(null);

  const visible = planItems.filter((item) => areas.has(item.area));
  const doneCount = visible.filter(
    (item) => (records[item.id]?.status ?? "planned") === "done",
  ).length;
  const progress = visible.length === 0 ? 0 : Math.round((doneCount / visible.length) * 100);

  function toggleArea(area: PlanArea) {
    setAreas((current) => {
      const next = new Set(current);
      if (next.has(area)) next.delete(area);
      else next.add(area);
      return next;
    });
  }

  function dropOn(day: WeekdayId, id: string | null) {
    if (id) move(id, day);
    setDragId(null);
    setOverDay(null);
  }

  function onDragStart(event: DragEvent<HTMLButtonElement>, id: string) {
    event.dataTransfer.setData("text/plain", id);
    event.dataTransfer.effectAllowed = "move";
    setDragId(id);
  }

  function onDragOver(event: DragEvent<HTMLElement>, day: WeekdayId) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    setOverDay(day);
  }

  function onDrop(event: DragEvent<HTMLElement>, day: WeekdayId) {
    event.preventDefault();
    dropOn(day, event.dataTransfer.getData("text/plain") || dragId);
  }

  function onPointerDown(event: PointerEvent<HTMLButtonElement>, id: string) {
    if (event.pointerType === "mouse") return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragId(id);
  }

  function dayUnderPointer(event: PointerEvent<HTMLButtonElement>): WeekdayId | null {
    const card = event.currentTarget.closest("li");
    if (card instanceof HTMLElement) card.style.pointerEvents = "none";
    const under = document.elementFromPoint(event.clientX, event.clientY);
    if (card instanceof HTMLElement) card.style.pointerEvents = "";
    const day = under?.closest("[data-day]")?.getAttribute("data-day");
    return isWeekday(day) ? day : null;
  }

  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (!dragId || event.pointerType === "mouse") return;
    setOverDay(dayUnderPointer(event));
  }

  function onPointerUp(event: PointerEvent<HTMLButtonElement>) {
    if (!dragId || event.pointerType === "mouse") return;
    const day = dayUnderPointer(event);
    if (day) dropOn(day, dragId);
    else {
      setDragId(null);
      setOverDay(null);
    }
  }

  function onCardKeyDown(event: KeyboardEvent<HTMLElement>, item: PlanItem) {
    const order = weekdays.map((day) => day.id);
    const current = placedDay(item, records[item.id]);
    const index = order.indexOf(current);
    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      move(item.id, order[index - 1]);
    }
    if (event.key === "ArrowRight" && index < order.length - 1) {
      event.preventDefault();
      move(item.id, order[index + 1]);
    }
  }

  return (
    <>
      <Seo
        title={demoMeta.planner.title}
        description={demoMeta.planner.description}
      />
      <header className="no-print max-w-3xl">
        <p className="text-sm font-semibold tracking-[0.16em] text-warm uppercase">
          Parent view
        </p>
        <h1 className="mt-3">Week plan for Student</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Drag a card onto another day, or choose the day in the menu. Left
          and right arrow keys move the focused card. Sample data only.
        </p>
      </header>

      <div className="no-print mt-6 flex flex-wrap gap-2" role="group" aria-label="Subject filters">
        {planAreas.map((area) => (
          <Button
            key={area}
            type="button"
            variant={areas.has(area) ? "default" : "outline"}
            className="min-h-11"
            aria-pressed={areas.has(area)}
            onClick={() => toggleArea(area)}
          >
            {area === "Core studies" ? "Core" : area}
          </Button>
        ))}
      </div>

      <div className="no-print mt-6 max-w-xl">
        <div className="flex items-baseline justify-between gap-3 text-sm">
          <p id="week-progress-label">Weekly progress</p>
          <p>
            {doneCount} of {visible.length} done
          </p>
        </div>
        <div
          className="mt-2 h-3 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-labelledby="week-progress-label"
          aria-valuemin={0}
          aria-valuemax={visible.length}
          aria-valuenow={doneCount}
        >
          <div
            className="h-full rounded-full bg-primary"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="no-print mt-6">
        <Button type="button" className="min-h-11" onClick={() => window.print()}>
          Print this week
        </Button>
      </div>

      {visible.length === 0 ? (
        <p className="no-print mt-8 rounded-xl bg-card p-6 text-muted-foreground ring-1 ring-foreground/10">
          No sample items match this filter. Turn a subject back on to see the
          week.
        </p>
      ) : (
        <div className="no-print mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 lg:grid lg:grid-cols-5 lg:overflow-visible">
          {weekdays.map((day) => {
            const items = visible.filter(
              (item) => placedDay(item, records[item.id]) === day.id,
            );
            return (
              <section
                key={day.id}
                data-day={day.id}
                aria-labelledby={`plan-${day.id}`}
                className={`min-h-64 w-[min(100%,20rem)] shrink-0 snap-start rounded-xl p-3 ring-1 ring-foreground/10 lg:w-auto ${
                  overDay === day.id ? "bg-accent" : "bg-card"
                }`}
                onDragOver={(event) => onDragOver(event, day.id)}
                onDrop={(event) => onDrop(event, day.id)}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h2 id={`plan-${day.id}`} className="text-xl">
                    {day.label}
                  </h2>
                  {todayId === day.id ? <Badge>Today</Badge> : null}
                </div>
                {items.length === 0 ? (
                  <p className="mt-4 text-sm text-muted-foreground">
                    Nothing here. Drop an item, or move one with the Day menu.
                  </p>
                ) : (
                  <ul className="mt-3 space-y-3">
                    {items.map((item) => {
                      const record = records[item.id] ?? {
                        status: "planned" as const,
                        note: "",
                      };
                      const dayId = placedDay(item, record);
                      return (
                        <li
                          key={item.id}
                          className={`rounded-xl bg-background p-3 ring-1 ring-foreground/10 ${
                            dragId === item.id ? "opacity-60" : ""
                          }`}
                          onKeyDown={(event) => onCardKeyDown(event, item)}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <Badge variant="outline">{item.area}</Badge>
                            {record.submitted ? (
                              <Badge>Submitted</Badge>
                            ) : null}
                          </div>
                          <h3 className="mt-2 text-lg">{item.title}</h3>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {item.plain}
                          </p>
                          <button
                            type="button"
                            className="mt-3 inline-flex min-h-11 items-center rounded-md border border-border px-3 text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                            draggable
                            aria-label={`Drag ${item.title}. Arrow keys also move it between days.`}
                            onDragStart={(event) => onDragStart(event, item.id)}
                            onDragEnd={() => {
                              setDragId(null);
                              setOverDay(null);
                            }}
                            onPointerDown={(event) => onPointerDown(event, item.id)}
                            onPointerMove={onPointerMove}
                            onPointerUp={onPointerUp}
                          >
                            Drag to move
                          </button>
                          <div className="mt-3 space-y-2">
                            <Label htmlFor={`day-${item.id}`}>Day</Label>
                            <select
                              id={`day-${item.id}`}
                              className={fieldClass}
                              value={dayId}
                              onChange={(event) => {
                                if (isWeekday(event.target.value)) {
                                  move(item.id, event.target.value);
                                }
                              }}
                            >
                              {weekdays.map((option) => (
                                <option key={option.id} value={option.id}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="mt-3 space-y-2">
                            <Label htmlFor={`status-${item.id}`}>Status</Label>
                            <select
                              id={`status-${item.id}`}
                              className={fieldClass}
                              value={record.status}
                              onChange={(event) => {
                                if (isPlanStatus(event.target.value)) {
                                  update(item.id, { status: event.target.value });
                                }
                              }}
                            >
                              {planStatuses.map((status) => (
                                <option key={status} value={status}>
                                  {statusLabel[status]}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="mt-3 space-y-2">
                            <Label htmlFor={`note-${item.id}`}>Note</Label>
                            <Textarea
                              id={`note-${item.id}`}
                              rows={2}
                              value={record.note}
                              onChange={(event) =>
                                update(item.id, { note: event.target.value })
                              }
                            />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      )}

      <section
        id="materials"
        aria-labelledby="materials-heading"
        className="no-print mt-16"
      >
        <h2 id="materials-heading">Materials</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          A sample list for the week, using wherever each item currently sits.
        </p>
        <ul className="mt-6 space-y-4">
          {weekdays.map((day) => {
            const items = planItems.filter(
              (item) => placedDay(item, records[item.id]) === day.id,
            );
            if (items.length === 0) return null;
            return (
              <li key={day.id}>
                <h3 className="text-lg">{day.label}</h3>
                <ul className="mt-1 list-disc pl-5 text-sm text-muted-foreground">
                  {items.map((item) => (
                    <li key={item.id}>
                      {item.area}: {item.materials.join(", ")}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </section>

      <article className="print-week" aria-hidden="true">
        <p>NanaSchool · Sample data</p>
        <h1>Week plan for Student</h1>
        <p>Monday to Friday. Lines are for handwriting.</p>
        {weekdays.map((day) => {
          const items = planItems.filter(
            (item) => placedDay(item, records[item.id]) === day.id,
          );
          return (
            <section key={day.id} className="print-day">
              <h2>{day.label}</h2>
              {items.length === 0 ? (
                <p>Nothing planned.</p>
              ) : (
                <ul>
                  {items.map((item) => {
                    const record = records[item.id];
                    const status = statusLabel[record?.status ?? "planned"];
                    const note = record?.note ? ` Note: ${record.note}` : "";
                    const submitted = record?.submitted ? " Submitted." : "";
                    return (
                      <li key={item.id}>
                        {item.area}: {item.title} ({status}). {item.materials.join(", ")}.
                        {submitted}
                        {note}
                      </li>
                    );
                  })}
                </ul>
              )}
              <div className="rule-lines" />
            </section>
          );
        })}
      </article>
    </>
  );
}

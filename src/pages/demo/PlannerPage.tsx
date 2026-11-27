import { useState } from "react";
import { Seo } from "@/components/Seo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { demoMeta } from "@/content/demo/meta";
import {
  planItems,
  planStatuses,
  weekdayIdForDate,
  weekdays,
  type PlanStatus,
} from "@/content/demo/planner";
import { usePlanState } from "@/lib/plan-state";

const statusLabel: Record<PlanStatus, string> = {
  planned: "Planned",
  done: "Done",
  skipped: "Skipped",
  moved: "Moved",
};

const fieldClass =
  "h-9 w-full rounded-md border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

function isPlanStatus(value: string): value is PlanStatus {
  return planStatuses.some((status) => status === value);
}

export function PlannerPage() {
  const { records, update, reset } = usePlanState();
  const [todayId] = useState(() => weekdayIdForDate(new Date()));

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
          A sample Monday-to-Friday plan. Mark an item done, skipped, or
          moved, and leave a short note. Choices stay in this browser.
        </p>
      </header>

      <div className="no-print mt-6 flex flex-wrap gap-3">
        <Button type="button" onClick={() => window.print()}>
          Print this week
        </Button>
        <Button type="button" variant="outline" onClick={reset}>
          Clear saved demo choices
        </Button>
      </div>

      <div className="no-print mt-8 space-y-10">
        {weekdays.map((day) => (
          <section key={day.id} aria-labelledby={`plan-${day.id}`}>
            <div className="flex flex-wrap items-center gap-2">
              <h2 id={`plan-${day.id}`} className="text-2xl">
                {day.label}
              </h2>
              {todayId === day.id ? <Badge>Today</Badge> : null}
            </div>
            <ul className="mt-4 grid gap-3 lg:grid-cols-3">
              {planItems
                .filter((item) => item.day === day.id)
                .map((item) => {
                  const record = records[item.id] ?? {
                    status: "planned" as const,
                    note: "",
                  };
                  return (
                    <li
                      key={item.id}
                      className="rounded-xl bg-card p-4 shadow-xs ring-1 ring-foreground/10"
                    >
                      <Badge variant="outline">{item.area}</Badge>
                      <h3 className="mt-2 text-lg">{item.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {item.plain}
                      </p>
                      <div className="mt-3 space-y-2">
                        <Label htmlFor={`status-${item.id}`}>Status</Label>
                        <select
                          id={`status-${item.id}`}
                          className={fieldClass}
                          value={record.status}
                          onChange={(event) => {
                            const status = event.target.value;
                            if (isPlanStatus(status)) {
                              update(item.id, { status });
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
          </section>
        ))}
      </div>

      <section
        id="materials"
        aria-labelledby="materials-heading"
        className="no-print mt-16"
      >
        <h2 id="materials-heading">Printable materials</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          A sample list for the week. Printing uses your browser. Nothing is
          sent anywhere.
        </p>
        <ul className="mt-6 space-y-4">
          {weekdays.map((day) => (
            <li key={day.id}>
              <h3 className="text-lg">{day.label}</h3>
              <ul className="mt-1 list-disc pl-5 text-sm text-muted-foreground">
                {planItems
                  .filter((item) => item.day === day.id)
                  .map((item) => (
                    <li key={item.id}>
                      {item.area}: {item.materials.join(", ")}
                    </li>
                  ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <article className="print-week" aria-hidden="true">
        <p>NanaSchool · Demo, sample data</p>
        <h1>Week plan for Student</h1>
        <p>Monday to Friday. Lines are for handwriting.</p>
        {weekdays.map((day) => {
          const items = planItems.filter((item) => item.day === day.id);
          return (
            <section key={day.id} className="print-day">
              <h2>{day.label}</h2>
              <ul>
                {items.map((item) => {
                  const record = records[item.id];
                  const status = statusLabel[record?.status ?? "planned"];
                  const note = record?.note ? ` Note: ${record.note}` : "";
                  return (
                    <li key={item.id}>
                      {item.area}: {item.title} ({status}). {item.materials.join(", ")}.
                      {note}
                    </li>
                  );
                })}
              </ul>
              <div className="rule-lines" />
            </section>
          );
        })}
      </article>
    </>
  );
}

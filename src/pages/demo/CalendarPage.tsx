import { useState } from "react";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { sampleSessions, weekdays } from "@/content/demo/calendar";
import { demoMeta } from "@/content/demo/meta";

type MonthCursor = { year: number; month: number };

function startMonth(): MonthCursor {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() };
}

function shiftMonth(cursor: MonthCursor, delta: number): MonthCursor {
  const date = new Date(cursor.year, cursor.month + delta, 1);
  return { year: date.getFullYear(), month: date.getMonth() };
}

export function CalendarPage() {
  const [cursor, setCursor] = useState<MonthCursor>(startMonth);
  const label = new Date(cursor.year, cursor.month, 1).toLocaleString("en", {
    month: "long",
    year: "numeric",
  });
  const firstWeekday = new Date(cursor.year, cursor.month, 1).getDay();
  const dayCount = new Date(cursor.year, cursor.month + 1, 0).getDate();
  const cells: Array<number | null> = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: dayCount }, (_, index) => index + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <>
      <Seo
        title={demoMeta.calendar.title}
        description={demoMeta.calendar.description}
      />
      <header className="max-w-3xl">
        <p className="text-sm font-semibold tracking-[0.16em] text-warm uppercase">
          Sample sessions
        </p>
        <h1 className="mt-3">Session calendar</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          A sample month. Piano, Math mentor, and Tinker Lab sessions repeat on
          the same weekdays. No real names or appointments.
        </p>
      </header>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl">{label}</h2>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            onClick={() => setCursor((current) => shiftMonth(current, -1))}
          >
            Previous month
          </Button>
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            onClick={() => setCursor((current) => shiftMonth(current, 1))}
          >
            Next month
          </Button>
        </div>
      </div>

      <ul className="mt-4 space-y-3 md:hidden">
        {Array.from({ length: dayCount }, (_, index) => {
          const date = index + 1;
          const weekday = new Date(cursor.year, cursor.month, date).getDay();
          const sessions = sampleSessions.filter((session) => session.weekday === weekday);
          if (sessions.length === 0) return null;
          return (
            <li key={date} className="rounded-xl bg-card p-4 ring-1 ring-foreground/10">
              <p className="font-medium">
                {weekdays[weekday]} {date}
              </p>
              <ul className="mt-2 space-y-1 text-sm text-warm">
                {sessions.map((session) => (
                  <li key={session.label}>{session.label}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">
            {label}, with sample sessions on Tuesday, Wednesday, and Thursday
          </caption>
          <thead>
            <tr>
              {weekdays.map((day) => (
                <th key={day} scope="col" className="border-b px-2 py-2 font-medium">
                  {day.slice(0, 3)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: cells.length / 7 }, (_, week) => (
              <tr key={week}>
                {cells.slice(week * 7, week * 7 + 7).map((day, index) => {
                  const weekday = index;
                  const sessions =
                    day === null
                      ? []
                      : sampleSessions.filter((session) => session.weekday === weekday);
                  return (
                    <td
                      key={`${week}-${index}`}
                      className="h-24 border-b border-border px-2 py-2 align-top"
                    >
                      {day ? (
                        <>
                          <span className="font-medium">{day}</span>
                          <ul className="mt-1 space-y-1">
                            {sessions.map((session) => (
                              <li key={session.label} className="text-xs text-warm">
                                {session.label}
                              </li>
                            ))}
                          </ul>
                        </>
                      ) : null}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

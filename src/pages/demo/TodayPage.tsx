import { useRef, useState, type ChangeEvent } from "react";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { demoMeta } from "@/content/demo/meta";
import {
  planItems,
  weekdayIdForDate,
  weekdays,
  type WeekdayId,
} from "@/content/demo/planner";
import { ratingLabel, useFeedback } from "@/lib/feedback-state";
import { usePlanState } from "@/lib/plan-state";

export function TodayPage() {
  const [realToday] = useState(() => weekdayIdForDate(new Date()));
  const [dayId, setDayId] = useState<WeekdayId>(
    () => weekdayIdForDate(new Date()) ?? "mon",
  );
  const [preview, setPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const { records, update } = usePlanState();
  const { notes } = useFeedback();
  const day = weekdays.find((entry) => entry.id === dayId) ?? weekdays[0];
  const tasks = planItems.filter((item) => item.day === day.id);

  function onPhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) {
      setPreview(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setPreview(typeof reader.result === "string" ? reader.result : null);
    };
    reader.readAsDataURL(file);
  }

  return (
    <>
      <Seo title={demoMeta.today.title} description={demoMeta.today.description} />
      <header className="max-w-3xl">
        <p className="text-sm font-semibold tracking-[0.16em] text-warm uppercase">
          Student view
        </p>
        <h1 className="mt-3">Today for Student</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          {realToday
            ? "Tasks are written in plain language. Checking one marks it done in the sample planner on this browser."
            : "The sample plan runs Monday to Friday. Pick a day to preview it."}
        </p>
      </header>

      <div className="mt-6 max-w-xs space-y-2">
        <Label htmlFor="preview-day">Sample day</Label>
        <select
          id="preview-day"
          className="h-9 w-full rounded-md border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          value={day.id}
          onChange={(event) => {
            const next = weekdays.find((entry) => entry.id === event.target.value);
            if (next) setDayId(next.id);
          }}
        >
          {weekdays.map((entry) => (
            <option key={entry.id} value={entry.id}>
              {entry.label}
              {entry.id === realToday ? " (today)" : ""}
            </option>
          ))}
        </select>
      </div>

      <section aria-labelledby="tasks-heading" className="mt-8">
        <h2 id="tasks-heading" className="text-2xl">
          {day.label}
        </h2>
        <ul className="mt-4 max-w-2xl space-y-3">
          {tasks.map((task) => {
            const done = records[task.id]?.status === "done";
            return (
              <li
                key={task.id}
                className="rounded-xl bg-card p-4 ring-1 ring-foreground/10"
              >
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    className="mt-1 size-4 accent-primary"
                    checked={done}
                    onChange={(event) =>
                      update(task.id, {
                        status: event.target.checked ? "done" : "planned",
                      })
                    }
                  />
                  <span>
                    <span className="block text-sm font-medium text-warm">
                      {task.area}
                    </span>
                    <span className="mt-1 block text-base">{task.plain}</span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="photo-heading" className="mt-12 max-w-xl">
        <h2 id="photo-heading" className="text-2xl">
          Handwritten page
        </h2>
        <p className="mt-3 text-muted-foreground">
          Choose a photo to preview it here. The picture stays on this page.
          Nothing is uploaded.
        </p>
        <div className="mt-4 space-y-2">
          <Label htmlFor="handwriting-photo">Photo of a handwritten page</Label>
          <Input
            ref={fileRef}
            id="handwriting-photo"
            type="file"
            accept="image/*"
            onChange={onPhoto}
          />
        </div>
        {preview ? (
          <figure className="mt-4">
            <img
              src={preview}
              alt="Preview of the selected handwritten page. This image has not been uploaded."
              className="max-h-80 rounded-xl border object-contain"
            />
            <figcaption className="mt-2 text-sm text-muted-foreground">
              Preview only.
            </figcaption>
            <Button
              type="button"
              variant="outline"
              className="mt-3"
              onClick={() => {
                setPreview(null);
                if (fileRef.current) fileRef.current.value = "";
              }}
            >
              Clear preview
            </Button>
          </figure>
        ) : null}
      </section>

      <section aria-labelledby="feedback-heading" className="mt-12">
        <h2 id="feedback-heading" className="text-2xl">
          Past feedback
        </h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {notes.map((note) => (
            <li key={note.id}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>
                    <h3 className="text-lg">From {note.from}</h3>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {note.when} · {ratingLabel[note.rating]} ({note.rating} of 3)
                  </p>
                </CardHeader>
                <CardContent>
                  <p>{note.text}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

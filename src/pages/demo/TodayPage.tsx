import { useEffect, useRef, useState, type ChangeEvent } from "react";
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
  const [source, setSource] = useState<string | null>(null);
  const [rotation, setRotation] = useState(0);
  const [crop, setCrop] = useState(0);
  const [preview, setPreview] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const { records, update } = usePlanState();
  const { notes } = useFeedback();
  const day = weekdays.find((entry) => entry.id === dayId) ?? weekdays[0];
  const tasks = planItems.filter(
    (item) => (records[item.id]?.day ?? item.day) === day.id,
  );
  const pageSubmitted =
    tasks.length > 0 && tasks.every((task) => records[task.id]?.submitted);

  useEffect(() => {
    if (!source) return;
    const image = new Image();
    image.onload = () => {
      const turn = ((rotation % 360) + 360) % 360;
      const quarter = turn % 180 !== 0;
      const insetX = image.width * crop;
      const insetY = image.height * crop;
      const croppedWidth = Math.max(1, image.width - insetX * 2);
      const croppedHeight = Math.max(1, image.height - insetY * 2);
      const canvas = document.createElement("canvas");
      canvas.width = quarter ? croppedHeight : croppedWidth;
      canvas.height = quarter ? croppedWidth : croppedHeight;
      const context = canvas.getContext("2d");
      if (!context) return;
      context.translate(canvas.width / 2, canvas.height / 2);
      context.rotate((turn * Math.PI) / 180);
      context.drawImage(
        image,
        insetX,
        insetY,
        croppedWidth,
        croppedHeight,
        -croppedWidth / 2,
        -croppedHeight / 2,
        croppedWidth,
        croppedHeight,
      );
      setPreview(canvas.toDataURL("image/jpeg", 0.85));
    };
    image.src = source;
  }, [source, rotation, crop]);

  function onPhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) {
      setSource(null);
      setPreview(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setRotation(0);
        setCrop(0);
        setSource(reader.result);
        setNotice(null);
      }
    };
    reader.readAsDataURL(file);
  }

  function clearPhoto() {
    setSource(null);
    setPreview(null);
    setRotation(0);
    setCrop(0);
    if (fileRef.current) fileRef.current.value = "";
  }

  function submitPage() {
    for (const task of tasks) update(task.id, { submitted: true });
    setNotice(
      "Submitted. The planner and the review page can see this. The photo stays on this device.",
    );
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
          className="min-h-11 w-full rounded-md border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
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
        {tasks.length === 0 ? (
          <p className="mt-4 rounded-xl bg-card p-4 text-muted-foreground ring-1 ring-foreground/10">
            Nothing is planned for this day in the sample week.
          </p>
        ) : null}
        <ul className="mt-4 max-w-2xl space-y-3">
          {tasks.map((task) => {
            const done = records[task.id]?.status === "done";
            return (
              <li
                key={task.id}
                className="rounded-xl bg-card p-4 ring-1 ring-foreground/10"
              >
                <label className="flex min-h-11 items-start gap-3">
                  <input
                    type="checkbox"
                    className="mt-1 size-6 accent-primary"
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
          On an iPad this opens the camera. Rotate and crop, then preview.
          Nothing is uploaded.
        </p>
        <div className="mt-4 space-y-2">
          <Label htmlFor="handwriting-photo">Photo of a handwritten page</Label>
          <Input
            ref={fileRef}
            id="handwriting-photo"
            className="min-h-11"
            type="file"
            accept="image/*"
            capture="environment"
            onChange={onPhoto}
          />
        </div>
        {source ? (
          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              onClick={() => setRotation((current) => current - 90)}
            >
              Rotate left
            </Button>
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              onClick={() => setRotation((current) => current + 90)}
            >
              Rotate right
            </Button>
          </div>
        ) : null}
        {source ? (
          <div className="mt-4 space-y-2">
            <Label htmlFor="photo-crop">Crop the edges</Label>
            <input
              id="photo-crop"
              type="range"
              min={0}
              max={30}
              value={Math.round(crop * 100)}
              className="min-h-11 w-full"
              onChange={(event) => setCrop(Number(event.target.value) / 100)}
            />
          </div>
        ) : null}
        {preview ? (
          <figure className="mt-4">
            <img
              src={preview}
              alt="Preview of the selected handwritten page after rotate and crop. This image has not been uploaded."
              className="max-h-80 rounded-xl border object-contain"
            />
            <figcaption className="mt-2 text-sm text-muted-foreground">
              Preview only. This picture is not saved.
            </figcaption>
          </figure>
        ) : null}
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            type="button"
            className="min-h-11"
            disabled={tasks.length === 0}
            onClick={submitPage}
          >
            {pageSubmitted ? "Submitted" : "Submit this page"}
          </Button>
          {preview ? (
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              onClick={clearPhoto}
            >
              Clear preview
            </Button>
          ) : null}
        </div>
        <p role="status" aria-live="polite" className="mt-3 text-sm text-warm">
          {notice ??
            (pageSubmitted
              ? "This sample day is already marked submitted."
              : "Submitting marks the day in the planner and on the review page.")}
        </p>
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

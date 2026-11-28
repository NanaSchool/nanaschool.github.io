import { useState } from "react";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { demoMeta } from "@/content/demo/meta";
import { tinkerProjects } from "@/content/demo/tinker";
import { demoStorageKeys } from "@/lib/demo-storage";

const STORAGE_KEY = demoStorageKeys.tinker;

function loadChecks(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const checks: Record<string, boolean> = {};
    for (const [id, value] of Object.entries(parsed)) {
      if (value === true) checks[id] = true;
    }
    return checks;
  } catch {
    return {};
  }
}

export function TinkerPage() {
  const [projectId, setProjectId] = useState(tinkerProjects[0].id);
  const [activityIndex, setActivityIndex] = useState(0);
  const [checks, setChecks] = useState<Record<string, boolean>>(loadChecks);
  const project =
    tinkerProjects.find((entry) => entry.id === projectId) ?? tinkerProjects[0];
  const activity =
    project.activities[Math.min(activityIndex, project.activities.length - 1)];
  const allItems = project.activities.flatMap((entry) => entry.items);
  const doneCount = allItems.filter((item) => checks[item.id]).length;

  function chooseProject(id: string) {
    setProjectId(id);
    setActivityIndex(0);
  }

  function toggle(id: string) {
    setChecks((current) => {
      const next = { ...current, [id]: !current[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Keep the check on screen even if storage is unavailable.
      }
      return next;
    });
  }

  return (
    <>
      <Seo
        title={demoMeta.tinker.title}
        description={demoMeta.tinker.description}
      />
      <header className="no-print max-w-3xl">
        <p className="text-sm font-semibold tracking-[0.16em] text-warm uppercase">
          Workshops
        </p>
        <h1 className="mt-3">{project.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{project.lede}</p>
        <p className="mt-3 text-sm text-muted-foreground">
          {doneCount} of {allItems.length} checks done in this workshop.
        </p>
      </header>

      <div className="no-print mt-6 flex flex-wrap gap-2" role="group" aria-label="Workshops">
        {tinkerProjects.map((entry) => (
          <Button
            key={entry.id}
            type="button"
            variant={entry.id === project.id ? "default" : "outline"}
            className="min-h-11"
            aria-pressed={entry.id === project.id}
            onClick={() => chooseProject(entry.id)}
          >
            {entry.title}
          </Button>
        ))}
      </div>

      <section aria-labelledby="materials-heading" className="no-print mt-8 max-w-xl">
        <h2 id="materials-heading" className="text-2xl">
          Materials
        </h2>
        {project.materials.length === 0 ? (
          <p className="mt-3 text-muted-foreground">No materials listed.</p>
        ) : (
          <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
            {project.materials.map((material) => (
              <li key={material}>{material}</li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="activity-heading" className="no-print mt-8 max-w-xl">
        <p className="text-sm text-muted-foreground">
          Activity {activityIndex + 1} of {project.activities.length}
        </p>
        <h2 id="activity-heading" className="mt-1 text-2xl">
          {activity.title}
        </h2>
        <p className="mt-3 text-muted-foreground">{activity.detail}</p>
        <figure className="mt-4 rounded-xl border border-dashed border-warm bg-card p-6 text-center">
          <svg
            viewBox="0 0 320 140"
            aria-hidden="true"
            className="mx-auto h-28 w-full max-w-xs"
          >
            <rect x="8" y="8" width="304" height="124" rx="12" fill="none" stroke="currentColor" />
            <path
              d="M40 96c30-40 50-40 80 0s50 40 80 0 40-20 70-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <figcaption className="mt-2 text-sm text-muted-foreground">
            {activity.photo} Not a real photo.
          </figcaption>
        </figure>
        <ul className="mt-4 space-y-2">
          {activity.items.map((item) => (
            <li key={item.id}>
              <label className="flex min-h-11 items-center gap-3">
                <input
                  type="checkbox"
                  className="size-6 accent-primary"
                  checked={Boolean(checks[item.id])}
                  onChange={() => toggle(item.id)}
                />
                <span>{item.label}</span>
              </label>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            disabled={activityIndex === 0}
            onClick={() => setActivityIndex((current) => Math.max(0, current - 1))}
          >
            Previous activity
          </Button>
          <Button
            type="button"
            className="min-h-11"
            disabled={activityIndex >= project.activities.length - 1}
            onClick={() =>
              setActivityIndex((current) =>
                Math.min(project.activities.length - 1, current + 1),
              )
            }
          >
            Next activity
          </Button>
        </div>
      </section>

      <section aria-labelledby="learned-heading" className="mt-12 max-w-xl">
        <h2 id="learned-heading" className="text-2xl">
          What I learned
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {project.title}. Lines are for handwriting. Nothing is saved here.
        </p>
        <div className="learned-lines mt-4" />
        <Button
          type="button"
          className="no-print mt-4 min-h-11"
          onClick={() => window.print()}
        >
          Print what I learned
        </Button>
      </section>
    </>
  );
}

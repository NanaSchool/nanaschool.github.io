import { useState } from "react";
import { Seo } from "@/components/Seo";
import { demoMeta } from "@/content/demo/meta";
import { tinkerProject } from "@/content/demo/tinker";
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
  const [checks, setChecks] = useState<Record<string, boolean>>(loadChecks);
  const allItems = tinkerProject.steps.flatMap((step) => step.items);
  const doneCount = allItems.filter((item) => checks[item.id]).length;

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
      <header className="max-w-3xl">
        <p className="text-sm font-semibold tracking-[0.16em] text-warm uppercase">
          Sample project
        </p>
        <h1 className="mt-3">{tinkerProject.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{tinkerProject.lede}</p>
        <p className="mt-3 text-sm text-muted-foreground">
          {doneCount} of {allItems.length} steps checked.
        </p>
      </header>
      <ol className="mt-8 max-w-2xl space-y-8">
        {tinkerProject.steps.map((step, index) => (
          <li key={step.id}>
            <h2 className="text-2xl">
              {index + 1}. {step.title}
            </h2>
            <ul className="mt-3 space-y-2">
              {step.items.map((item) => (
                <li key={item.id}>
                  <label className="flex items-start gap-3 rounded-lg px-1 py-1">
                    <input
                      type="checkbox"
                      className="mt-1 size-4 accent-primary"
                      checked={Boolean(checks[item.id])}
                      onChange={() => toggle(item.id)}
                    />
                    <span>{item.label}</span>
                  </label>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </>
  );
}

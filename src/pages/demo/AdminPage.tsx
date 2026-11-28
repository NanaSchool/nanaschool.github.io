import { useState, type FormEvent } from "react";
import { Seo } from "@/components/Seo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { demoMeta } from "@/content/demo/meta";
import {
  planAreas,
  weekdays,
  type PlanArea,
  type WeekdayId,
} from "@/content/demo/planner";
import {
  useAdminState,
  type DemoPerson,
  type PlanTemplateItem,
} from "@/lib/admin-state";

const fieldClass =
  "min-h-11 w-full rounded-md border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

const emptyPerson = { role: "Mentor", person: "", access: "" };

export function AdminPage() {
  const { state, update, newId } = useAdminState();
  const [draft, setDraft] = useState(emptyPerson);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tag, setTag] = useState("all");
  const tags = ["all", ...new Set(state.library.flatMap((item) => item.tags))];
  const visibleLibrary =
    tag === "all"
      ? state.library
      : state.library.filter((item) => item.tags.includes(tag));

  function savePerson(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const person = draft.person.trim();
    const role = draft.role.trim();
    const access = draft.access.trim();
    if (!person || !role) return;
    update((current) => {
      if (editingId) {
        return {
          ...current,
          people: current.people.map((row) =>
            row.id === editingId ? { ...row, person, role, access } : row,
          ),
        };
      }
      return {
        ...current,
        people: [...current.people, { id: newId(), person, role, access }],
      };
    });
    setDraft(emptyPerson);
    setEditingId(null);
  }

  function editPerson(row: DemoPerson) {
    setEditingId(row.id);
    setDraft({ role: row.role, person: row.person, access: row.access });
  }

  function updateTemplate(id: string, patch: Partial<PlanTemplateItem>) {
    update((current) => ({
      ...current,
      template: current.template.map((row) =>
        row.id === id ? { ...row, ...patch } : row,
      ),
    }));
  }

  return (
    <>
      <Seo title={demoMeta.admin.title} description={demoMeta.admin.description} />
      <header className="max-w-3xl">
        <p className="text-sm font-semibold tracking-[0.16em] text-warm uppercase">
          Admin mock
        </p>
        <h1 className="mt-3">Roles and library</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Example data: Admin (Mauro, Nana), Mentor (per subject), and
          Learner (Antonia). Edits stay in this browser.
        </p>
      </header>

      <section aria-labelledby="roles-heading" className="mt-10">
        <h2 id="roles-heading" className="text-2xl">
          Who can open what
        </h2>
        {state.people.length === 0 ? (
          <p className="mt-4 rounded-xl bg-card p-4 text-muted-foreground ring-1 ring-foreground/10">
            No sample people yet. Add an Admin, Mentor, or Learner below.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto rounded-xl bg-card ring-1 ring-foreground/10">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <caption className="sr-only">Sample role allowlist</caption>
              <thead className="border-b text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">Role</th>
                  <th scope="col" className="px-4 py-3 font-medium">Person</th>
                  <th scope="col" className="px-4 py-3 font-medium">Can open</th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {state.people.map((row) => (
                  <tr key={row.id} className="border-b last:border-0">
                    <th scope="row" className="px-4 py-3 font-medium">{row.role}</th>
                    <td className="px-4 py-3">{row.person}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.access}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          className="min-h-11"
                          onClick={() => editPerson(row)}
                        >
                          Edit
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          className="min-h-11"
                          onClick={() =>
                            update((current) => ({
                              ...current,
                              people: current.people.filter((person) => person.id !== row.id),
                            }))
                          }
                        >
                          Remove
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <form className="mt-4 grid gap-3 sm:grid-cols-2" onSubmit={savePerson}>
          <div className="space-y-2">
            <Label htmlFor="person-role">Role</Label>
            <Input
              id="person-role"
              className="min-h-11"
              value={draft.role}
              onChange={(event) => setDraft({ ...draft, role: event.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="person-label">Person</Label>
            <Input
              id="person-label"
              className="min-h-11"
              value={draft.person}
              onChange={(event) => setDraft({ ...draft, person: event.target.value })}
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="person-access">Can open</Label>
            <Input
              id="person-access"
              className="min-h-11"
              value={draft.access}
              onChange={(event) => setDraft({ ...draft, access: event.target.value })}
            />
          </div>
          <div className="flex gap-2">
            <Button type="submit" className="min-h-11">
              {editingId ? "Save person" : "Add person"}
            </Button>
            {editingId ? (
              <Button
                type="button"
                variant="outline"
                className="min-h-11"
                onClick={() => {
                  setEditingId(null);
                  setDraft(emptyPerson);
                }}
              >
                Cancel
              </Button>
            ) : null}
          </div>
        </form>
      </section>

      <section aria-labelledby="template-heading" className="mt-12">
        <h2 id="template-heading" className="text-2xl">
          Weekly plan template
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          A sample template, separate from the live planner. Empty means no
          rows yet.
        </p>
        {state.template.length === 0 ? (
          <p className="mt-4 text-muted-foreground">This template has no rows.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {state.template.map((row) => (
              <li key={row.id} className="grid gap-2 rounded-xl bg-card p-3 ring-1 ring-foreground/10 md:grid-cols-[8rem_10rem_1fr_auto]">
                <select
                  aria-label={`Day for ${row.title}`}
                  className={fieldClass}
                  value={row.day}
                  onChange={(event) => {
                    const day = weekdays.find((entry) => entry.id === event.target.value);
                    if (day) updateTemplate(row.id, { day: day.id });
                  }}
                >
                  {weekdays.map((day) => (
                    <option key={day.id} value={day.id}>{day.label}</option>
                  ))}
                </select>
                <select
                  aria-label={`Subject for ${row.title}`}
                  className={fieldClass}
                  value={row.area}
                  onChange={(event) => {
                    const area = planAreas.find((entry) => entry === event.target.value);
                    if (area) updateTemplate(row.id, { area });
                  }}
                >
                  {planAreas.map((area) => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>
                <Input
                  aria-label={`Title for ${row.title}`}
                  className="min-h-11"
                  value={row.title}
                  onChange={(event) => updateTemplate(row.id, { title: event.target.value })}
                />
                <Button
                  type="button"
                  variant="outline"
                  className="min-h-11"
                  onClick={() =>
                    update((current) => ({
                      ...current,
                      template: current.template.filter((item) => item.id !== row.id),
                    }))
                  }
                >
                  Remove
                </Button>
              </li>
            ))}
          </ul>
        )}
        <Button
          type="button"
          className="mt-4 min-h-11"
          onClick={() =>
            update((current) => ({
              ...current,
              template: [
                ...current.template,
                {
                  id: newId(),
                  day: "mon" satisfies WeekdayId,
                  area: "Math" satisfies PlanArea,
                  title: "New sample block",
                },
              ],
            }))
          }
        >
          Add template row
        </Button>
      </section>

      <section aria-labelledby="library-heading" className="mt-12">
        <h2 id="library-heading" className="text-2xl">
          Unit packs and printables
        </h2>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
          {tags.map((entry) => (
            <Button
              key={entry}
              type="button"
              variant={tag === entry ? "default" : "outline"}
              className="min-h-11"
              aria-pressed={tag === entry}
              onClick={() => setTag(entry)}
            >
              {entry}
            </Button>
          ))}
        </div>
        {visibleLibrary.length === 0 ? (
          <p className="mt-4 text-muted-foreground">
            No printables match this tag.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-border rounded-xl bg-card ring-1 ring-foreground/10">
            {visibleLibrary.map((item) => (
              <li key={item.id} className="space-y-3 px-4 py-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.note}</p>
                  </div>
                  <Badge variant="secondary">{item.kind}</Badge>
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((itemTag) => (
                    <Badge key={itemTag} variant="outline">{itemTag}</Badge>
                  ))}
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Label htmlFor={`tags-${item.id}`} className="sr-only">
                    Tags for {item.title}
                  </Label>
                  <Input
                    id={`tags-${item.id}`}
                    className="min-h-11"
                    value={item.tags.join(", ")}
                    onChange={(event) => {
                      const nextTags = event.target.value
                        .split(",")
                        .map((part) => part.trim())
                        .filter(Boolean);
                      update((current) => ({
                        ...current,
                        library: current.library.map((row) =>
                          row.id === item.id ? { ...row, tags: nextTags } : row,
                        ),
                      }));
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    className="min-h-11"
                    onClick={() =>
                      update((current) => ({
                        ...current,
                        library: current.library.filter((row) => row.id !== item.id),
                      }))
                    }
                  >
                    Remove
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

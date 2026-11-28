import { PrinterIcon } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { unit2MentorGuide } from "@/content/demo/tinker";
import { courseActions, useCourse } from "@/lib/course-state";
import { findUnit } from "@/lib/unit-helpers";
import { NotFoundPage } from "@/pages/NotFoundPage";

type Paper = "letter" | "a4";
type Width = "desktop" | "tablet" | "phone";

const widths: Record<Width, { label: string; max: string }> = {
  desktop: { label: "Desktop", max: "100%" },
  tablet: { label: "Tablet", max: "768px" },
  phone: { label: "Phone", max: "390px" },
};

const selectClass =
  "h-11 rounded-lg border-2 border-line bg-sand px-2 text-sm font-bold outline-none focus-visible:ring-4 focus-visible:ring-ring/40";

export function GuidesPage() {
  const { id } = useParams();
  const unit = findUnit(id);
  const state = useCourse();
  const [paper, setPaper] = useState<Paper>("letter");
  const [width, setWidth] = useState<Width>("desktop");
  const [language, setLanguage] = useState("English");
  // Mentor-guide edits stay on this page in v1.
  const [bigIdea, setBigIdea] = useState<string>(unit2MentorGuide.bigIdea);
  const [notes, setNotes] = useState<Record<string, string>>(() =>
    Object.fromEntries(unit2MentorGuide.notes.map((n) => [n.sessionId, n.text])),
  );

  if (!unit) return <NotFoundPage />;
  const hasGuides = unit.mentorGuide === "Ready" || unit.childGuide === "Ready";
  const pages = unit.sessions.flatMap((s) => s.pages);
  const status = state.unitStatus[unit.id] ?? unit.status;
  const base = `/mentor/units/${unit.id}`;
  const isUnit2 = unit.id === "u2";

  function print() {
    if (status === "Approved") courseActions.setUnitStatus(unit!.id, "Printed");
    if (typeof window.print === "function") window.print();
  }

  return (
    <>
      <Seo
        title={`Guides for ${unit.title} — NanaSchool`}
        description="Edit the mentor guide on the left and preview the child guide as a printed sheet on the right. Sample data only."
      />
      <style>{`@media print { @page { size: ${paper === "a4" ? "A4" : "letter"} portrait; margin: 0.5in; } }`}</style>
      <div className="flex flex-col gap-6">
        <header className="print-hide flex flex-col gap-3">
          <Button asChild variant="link" className="h-auto self-start px-0">
            <Link to={base}>Back to {unit.title}</Link>
          </Button>
          <h1>Guides: {unit.title}</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Mentor guide on the left. The child guide as it will print is on the
            right.
          </p>
        </header>

        {!hasGuides ? (
          <Card tone="paper" className="print-hide">
            <p className="px-6">
              No guides drafted for this unit yet. Unit 2 has the full sample.
            </p>
          </Card>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            <section aria-labelledby="mentor-guide" className="print-hide flex flex-col gap-4">
              <h2 id="mentor-guide" className="text-xl">
                Mentor guide
              </h2>
              <Card tone="paper">
                <div className="flex flex-col gap-4 px-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="big-idea">Big idea</label>
                    <Textarea
                      id="big-idea"
                      value={bigIdea}
                      onChange={(event) => setBigIdea(event.target.value)}
                    />
                  </div>
                  {isUnit2 ? (
                    <>
                      <div>
                        <h3 className="text-lg">Before you start</h3>
                        <ul className="mt-2 list-disc space-y-1 pl-6">
                          {unit2MentorGuide.prep.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </div>
                      {unit.sessions.map((session) => (
                        <div key={session.id} className="flex flex-col gap-2">
                          <label htmlFor={`note-${session.id}`}>
                            Session {session.number} note
                          </label>
                          <Textarea
                            id={`note-${session.id}`}
                            value={notes[session.id] ?? ""}
                            onChange={(event) =>
                              setNotes((prev) => ({
                                ...prev,
                                [session.id]: event.target.value,
                              }))
                            }
                          />
                        </div>
                      ))}
                      <div>
                        <h3 className="text-lg">Watch for</h3>
                        <ul className="mt-2 list-disc space-y-1 pl-6">
                          {unit2MentorGuide.watchFor.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : null}
                  <p className="text-sm text-muted-foreground">
                    Edits stay on this page in v1. Nothing is saved.
                  </p>
                </div>
              </Card>
            </section>

            <section aria-labelledby="child-guide" className="flex flex-col gap-4">
              <h2 id="child-guide" className="print-hide text-xl">
                Child guide preview
              </h2>
              <div className="print-hide flex flex-wrap items-end gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="preview-language" className="text-sm">
                    Language
                  </label>
                  <select
                    id="preview-language"
                    className={selectClass}
                    value={language}
                    onChange={(event) => setLanguage(event.target.value)}
                  >
                    <option>English</option>
                    <option>Spanish</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="preview-paper" className="text-sm">
                    Paper size
                  </label>
                  <select
                    id="preview-paper"
                    className={selectClass}
                    value={paper}
                    onChange={(event) => setPaper(event.target.value as Paper)}
                  >
                    <option value="letter">Letter</option>
                    <option value="a4">A4</option>
                  </select>
                </div>
                <fieldset className="flex flex-col gap-1">
                  <legend className="text-sm">Preview width</legend>
                  <div className="flex gap-1">
                    {(Object.keys(widths) as Width[]).map((key) => (
                      <Button
                        key={key}
                        type="button"
                        size="sm"
                        variant="secondary"
                        aria-pressed={width === key}
                        className={width === key ? "border-ink" : undefined}
                        onClick={() => setWidth(key)}
                      >
                        {widths[key].label}
                      </Button>
                    ))}
                  </div>
                </fieldset>
              </div>
              {language === "Spanish" ? (
                <p className="print-hide rounded-lg border-2 border-line bg-sand px-3 py-2 text-sm">
                  The Spanish guide comes after v1. This preview stays in English.
                </p>
              ) : null}

              <div
                className="print-area mx-auto flex w-full flex-col gap-4 rounded-xl border-2 border-line bg-sand p-3"
                style={{ maxWidth: widths[width].max }}
              >
                {pages.map((page) => (
                  <article
                    key={page.code}
                    aria-label={`Page ${page.code}`}
                    className="print-page flex flex-col gap-3 border-2 border-line bg-white p-6"
                    style={{ aspectRatio: paper === "a4" ? "210 / 297" : "8.5 / 11" }}
                  >
                    <p className="page-code flex justify-between text-muted-foreground">
                      <span>{page.code}</span>
                      <span>Tinker Lab</span>
                    </p>
                    <h3>{page.title}</h3>
                    <ol className="list-decimal space-y-2 pl-6">
                      {page.lines.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ol>
                    <div className="rule-lines mt-auto h-28" aria-hidden />
                  </article>
                ))}
              </div>

              <div className="print-hide flex flex-col gap-2">
                <div>
                  <Button type="button" onClick={print}>
                    <PrinterIcon aria-hidden /> Print child guide
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  To get a PDF, choose Save as PDF in the print dialog.{" "}
                  {status === "Approved"
                    ? "Printing marks the unit as Printed."
                    : status === "Printed"
                      ? "This unit is already marked Printed."
                      : "Approve the unit first if you want it marked Printed."}
                </p>
              </div>
            </section>
          </div>
        )}
      </div>
    </>
  );
}

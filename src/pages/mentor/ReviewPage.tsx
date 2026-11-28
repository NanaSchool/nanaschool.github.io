import { Link, Navigate, useParams } from "react-router";
import { Seo } from "@/components/Seo";
import { Chip } from "@/components/kit/Chip";
import { PhotoPlaceholder } from "@/components/kit/PhotoPlaceholder";
import { Stamp } from "@/components/kit/Stamp";
import { Sticker } from "@/components/kit/Sticker";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  legacyReviewIds,
  levels,
  sampleReviews,
  tinkerPhotos,
  type Level,
} from "@/content/demo/tinker";
import { courseActions, useCourse, type ReviewChoice } from "@/lib/course-state";
import { findUnit } from "@/lib/unit-helpers";
import { NotFoundPage } from "@/pages/NotFoundPage";

const options: readonly ReviewChoice[] = [...levels, "none"];

export function ReviewPage() {
  const { id } = useParams();
  const review = sampleReviews.find((r) => r.id === id);
  const state = useCourse();
  const renamed = id ? legacyReviewIds[id] : undefined;
  if (renamed) return <Navigate replace to={`/mentor/review/${renamed}`} />;
  if (!review) return <NotFoundPage />;
  const unit = findUnit(review.unitId)!;
  const session = unit.sessions.find((s) => s.id === review.sessionId)!;
  const photo = tinkerPhotos.find((p) => p.id === review.photoId)!;
  const current = state.reviews[review.id];
  const criteria = state.rubrics[unit.id]?.criteria ?? [];
  const decided = criteria.every((c) => current.choices[c.id] !== undefined);
  const reached = criteria.filter((c) => {
    const choice = current.choices[c.id];
    return choice === "Solid" || choice === "Beyond";
  });
  const needMore = criteria.filter((c) => current.choices[c.id] === "none");

  function acceptDrafts() {
    const choices: Record<string, ReviewChoice> = {};
    for (const c of criteria) {
      const draft = review!.drafts[c.id];
      choices[c.id] = draft?.level ?? "none";
    }
    courseActions.updateReview(review!.id, { choices });
  }

  return (
    <>
      <Seo
        title="Review — NanaSchool"
        description="A sample photo beside the rubric with Tutor-bot draft levels. The mentor confirms, writes a note, and can flag a celebration."
      />
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-3">
          <Button asChild variant="link" className="h-auto self-start px-0">
            <Link to={`/mentor/units/${unit.id}`}>Back to {unit.title}</Link>
          </Button>
          <div className="flex flex-wrap items-center gap-3">
            <h1>Review Session {session.number}</h1>
            <Chip status={current.confirmed ? "Reviewed" : "Waiting on review"} />
          </div>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Antonia · {session.title}. Tutor-bot drafted a level for each
            criterion from the sample data. Mauro confirms.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <section aria-labelledby="evidence-heading" className="flex flex-col gap-4">
            <h2 id="evidence-heading" className="text-xl">
              Evidence
            </h2>
            <PhotoPlaceholder scene={photo.scene} caption={photo.caption} />
            <p className="text-sm text-muted-foreground">{review.receivedNote}</p>
            <Card tone="paper" size="sm">
              <div className="flex flex-col gap-1 px-4">
                <p className="text-sm font-extrabold tracking-wide text-warm uppercase">
                  Antonia's note
                </p>
                <p className="hand">{review.antoniaNote}</p>
                <p className="text-sm text-muted-foreground">
                  Sample note in a handwriting-style font. Not her real handwriting.
                </p>
              </div>
            </Card>
          </section>

          <section aria-labelledby="rubric-heading" className="flex flex-col gap-4">
            <h2 id="rubric-heading" className="text-xl">
              Rubric
            </h2>
            {criteria.map((criterion) => {
              const draft = review.drafts[criterion.id];
              const choice = current.choices[criterion.id];
              const notEnough = choice === "none";
              return (
                <Card
                  key={criterion.id}
                  tone="paper"
                  size="sm"
                  className={notEnough ? "border-dashed border-coral" : undefined}
                >
                  <fieldset className="flex flex-col gap-3 px-4" disabled={current.confirmed}>
                    <legend className="text-base font-extrabold">{criterion.kid}</legend>
                    <p className="text-sm">
                      <span className="font-bold">Tutor-bot draft: </span>
                      {draft?.level ?? "Not enough evidence"}.{" "}
                      <span className="text-muted-foreground">{draft?.why}</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {options.map((option) => (
                        <label key={option} className="relative">
                          <input
                            type="radio"
                            name={criterion.id}
                            className="peer sr-only"
                            checked={choice === option}
                            onChange={() =>
                              courseActions.updateReview(review.id, {
                                choices: { ...current.choices, [criterion.id]: option },
                              })
                            }
                          />
                          <span className="flex min-h-11 cursor-pointer items-center rounded-full border-2 border-line bg-sand px-4 text-sm font-bold peer-checked:border-leaf peer-checked:bg-leaf/20 peer-focus-visible:ring-4 peer-focus-visible:ring-ring/40 peer-disabled:cursor-default">
                            {option === "none" ? "Not enough evidence" : option}
                          </span>
                        </label>
                      ))}
                    </div>
                    {notEnough ? (
                      <p className="rounded-lg border-2 border-coral bg-coral/15 px-3 py-2 text-sm font-bold">
                        Not enough evidence yet. Ask Antonia for another photo
                        that shows this. No level is recorded.
                      </p>
                    ) : choice ? (
                      <p className="text-sm text-muted-foreground">
                        {criterion.levels[choice as Level]}
                      </p>
                    ) : null}
                  </fieldset>
                </Card>
              );
            })}
            <div>
              <Button
                type="button"
                variant="secondary"
                disabled={current.confirmed}
                onClick={acceptDrafts}
              >
                Use the Tutor-bot draft for all
              </Button>
            </div>
          </section>
        </div>

        <Card tone="paper">
          <div className="flex flex-col gap-4 px-6">
            <h2 className="text-xl">Note and celebration</h2>
            <div className="flex flex-col gap-2">
              <label htmlFor="note-to-antonia">Note to Antonia</label>
              <Textarea
                id="note-to-antonia"
                value={current.note}
                disabled={current.confirmed}
                placeholder="One kind, specific sentence."
                onChange={(event) =>
                  courseActions.updateReview(review.id, { note: event.target.value })
                }
              />
            </div>
            <label className="flex min-h-11 items-center gap-3 font-bold">
              <input
                type="checkbox"
                className="size-6 accent-[#2a8a50]"
                checked={current.celebrate}
                disabled={current.confirmed}
                onChange={(event) =>
                  courseActions.updateReview(review.id, { celebrate: event.target.checked })
                }
              />
              Flag this for a celebration
            </label>
            <div className="flex flex-col gap-2">
              <div>
                <Button
                  type="button"
                  disabled={!decided || current.confirmed}
                  onClick={() => courseActions.confirmReview(review.id, review.sessionId)}
                >
                  {current.confirmed ? "Review confirmed" : "Confirm review"}
                </Button>
              </div>
              {!decided && !current.confirmed ? (
                <p className="text-sm text-muted-foreground">
                  Choose a level, or Not enough evidence, for every criterion.
                </p>
              ) : null}
            </div>
          </div>
        </Card>

        {current.confirmed ? (
          <section
            role="status"
            aria-label="Review result"
            className="pop-in flex flex-col gap-4 rounded-[20px] border-2 border-line bg-sand p-6"
          >
            <h2 className="text-xl">Confirmed</h2>
            {reached.length > 0 ? (
              <ul className="flex flex-wrap gap-2" aria-label="Stamps reached">
                {reached.map((c) => (
                  <li key={c.id}>
                    <Stamp>{c.kid}</Stamp>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No criterion reached Solid yet.</p>
            )}
            {needMore.length > 0 ? (
              <p>
                <Chip status="Needs you" />{" "}
                {needMore.length === 1
                  ? "One criterion needs more evidence."
                  : `${needMore.length} criteria need more evidence.`}
              </p>
            ) : null}
            {current.note.trim() ? (
              <p>
                <span className="font-bold">Note to Antonia: </span>
                {current.note}
              </p>
            ) : null}
            {current.celebrate ? (
              <div className="flex flex-wrap items-center gap-3 rounded-xl bg-sun p-4">
                <Sticker kind="marble" />
                <p className="font-extrabold">
                  Flagged for a celebration. Antonia will see it on Today.
                </p>
              </div>
            ) : null}
          </section>
        ) : null}
      </div>
    </>
  );
}

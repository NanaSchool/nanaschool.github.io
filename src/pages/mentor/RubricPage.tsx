import { PlusIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router";
import { Seo } from "@/components/Seo";
import { Chip } from "@/components/kit/Chip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  evidenceTypes,
  levels,
  mentorGuides,
  type EvidenceType,
  type RubricCriterion,
} from "@/content/demo/tinker";
import { courseActions, rubricState, useCourse, type RubricError } from "@/lib/course-state";
import { useLang } from "@/lib/i18n";
import { findUnit } from "@/lib/unit-helpers";
import { UnitEmpty } from "@/components/UnitEmpty";

const MIN = 3;
const MAX = 5;

function nextCriterionId(unitId: string, list: readonly RubricCriterion[]) {
  const highest = list.reduce((max, c) => {
    const n = Number(c.id.split("-c").pop());
    return Number.isFinite(n) ? Math.max(max, n) : max;
  }, 0);
  return `${unitId}-c${highest + 1}`;
}

export function RubricPage() {
  const { id } = useParams();
  const unit = findUnit(id);
  const state = useCourse();
  const { t } = useLang("mentor");
  const [message, setMessage] = useState<{
    kind: "ok" | "error";
    text: RubricError | "rubric.saved";
  } | null>(null);

  if (!unit || !mentorGuides[unit.id]) {
    return <UnitEmpty kind="empty.rubric" unitId={id} />;
  }
  const rubric = state.rubrics[unit.id];
  const criteria = rubric?.criteria ?? [];
  const base = `/mentor/units/${unit.id}`;

  function update(index: number, patch: Partial<RubricCriterion>) {
    courseActions.editRubric(
      unit!.id,
      criteria.map((c, i) => (i === index ? { ...c, ...patch } : c)),
    );
    setMessage(null);
  }

  return (
    <>
      <Seo
        title={t("rubric.title", { title: unit.title })}
        description={t("rubric.description")}
      />
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-3">
          <Button asChild variant="link" className="h-auto self-start px-0">
            <Link to={base}>{t("guides.back", { title: unit.title })}</Link>
          </Button>
          <div className="flex flex-wrap items-center gap-3">
            <h1>{t("rubric.h1", { title: unit.title })}</h1>
            <Chip status={rubricState(state, unit.id)} />
          </div>
          <p className="max-w-2xl text-lg text-muted-foreground">{t("rubric.intro")}</p>
        </header>

        {!rubric ? (
          <Card tone="paper">
            <div className="flex flex-col gap-3 px-6">
              <p>{t("rubric.none")}</p>
              <div>
                <Button type="button" onClick={() => courseActions.startRubric(unit.id)}>
                  {t("rubric.start")}
                </Button>
              </div>
            </div>
          </Card>
        ) : (
          <>
            <ol className="flex flex-col gap-6">
              {criteria.map((criterion, index) => (
                <li key={criterion.id}>
                  <Card area="tinker" tone="paper">
                    <fieldset className="flex flex-col gap-4 px-6">
                      <legend className="sr-only">
                        {t("rubric.criterionN", { n: String(index + 1) })}
                      </legend>
                      <div className="flex items-center justify-between gap-3">
                        <h2 className="text-lg">
                          {t("rubric.criterionN", { n: String(index + 1) })}
                        </h2>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          disabled={criteria.length <= MIN}
                          onClick={() =>
                            courseActions.editRubric(
                              unit.id,
                              criteria.filter((_, i) => i !== index),
                            )
                          }
                          aria-label={t("rubric.removeLabel", { n: String(index + 1) })}
                        >
                          <Trash2Icon aria-hidden /> {t("rubric.remove")}
                        </Button>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor={`${criterion.id}-kid`}>{t("rubric.kid")}</label>
                        <Input
                          id={`${criterion.id}-kid`}
                          value={criterion.kid}
                          placeholder={t("rubric.kidPlaceholder")}
                          onChange={(event) => update(index, { kid: event.target.value })}
                        />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {levels.map((level) => (
                          <div key={level} className="flex flex-col gap-2">
                            <label htmlFor={`${criterion.id}-${level}`}>
                              {t(`level.${level}`)}
                            </label>
                            <Input
                              id={`${criterion.id}-${level}`}
                              value={criterion.levels[level]}
                              onChange={(event) =>
                                update(index, {
                                  levels: { ...criterion.levels, [level]: event.target.value },
                                })
                              }
                            />
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor={`${criterion.id}-evidence`}>{t("rubric.evidence")}</label>
                        <select
                          id={`${criterion.id}-evidence`}
                          value={criterion.evidence}
                          onChange={(event) =>
                            update(index, { evidence: event.target.value as EvidenceType })
                          }
                          className="h-[52px] rounded-lg border-2 border-line bg-sand px-3 font-semibold outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
                        >
                          {evidenceTypes.map((type) => (
                            <option key={type} value={type}>
                              {t(`evidence.${type}`)}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor={`${criterion.id}-note`}>{t("rubric.mentorNote")}</label>
                        <Textarea
                          id={`${criterion.id}-note`}
                          value={criterion.mentorNote}
                          onChange={(event) => update(index, { mentorNote: event.target.value })}
                        />
                      </div>
                    </fieldset>
                  </Card>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap items-center gap-4">
              <Button
                type="button"
                variant="secondary"
                disabled={criteria.length >= MAX}
                onClick={() =>
                  courseActions.editRubric(unit.id, [
                    ...criteria,
                    {
                      id: nextCriterionId(unit.id, criteria),
                      kid: "",
                      levels: { Starting: "", Building: "", Solid: "", Beyond: "" },
                      evidence: "Photo",
                      mentorNote: "",
                    },
                  ])
                }
              >
                <PlusIcon aria-hidden /> {t("rubric.add")}
              </Button>
              <span className="text-sm font-semibold text-muted-foreground">
                {t("rubric.count", { n: String(criteria.length), max: String(MAX) })}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <div>
                <Button
                  type="button"
                  onClick={() => {
                    const problem = courseActions.saveRubric(unit.id);
                    setMessage(
                      problem
                        ? { kind: "error", text: problem }
                        : { kind: "ok", text: "rubric.saved" },
                    );
                  }}
                >
                  {t("rubric.save")}
                </Button>
              </div>
              <p
                role="status"
                className={
                  message?.kind === "error" ? "font-bold text-warm" : "font-bold"
                }
              >
                {message ? t(message.text) : ""}
              </p>
            </div>
          </>
        )}
      </div>
    </>
  );
}

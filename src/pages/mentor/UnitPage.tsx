import { Link, useNavigate, useParams } from "react-router";
import { DbaChips } from "@/components/DbaChips";
import { ExampleDataBadge } from "@/components/ExampleDataBadge";
import { Seo } from "@/components/Seo";
import { Chip } from "@/components/kit/Chip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getSubject, getUnit } from "@/content/demo/grade7";
import { mentorGuides } from "@/content/demo/tinker";
import { courseActions, packStates, useCourse } from "@/lib/course-state";
import { useLang } from "@/lib/i18n";
import { areaOf } from "@/lib/subject-area";
import { findUnit, nextUpLine, sessionStatusOf, unitPosition } from "@/lib/unit-helpers";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function UnitPage() {
  const { id } = useParams();
  const unit = findUnit(id);
  // Only a unit with a mentor guide has a full pack. Everything else is a shell.
  if (unit && mentorGuides[unit.id]) return <TinkerUnit id={unit.id} />;
  return <PacklessUnit id={id} />;
}

/** Any unit without a pack: sessions, DBA, and an honest empty state. */
function PacklessUnit({ id }: { id: string | undefined }) {
  const { lang, t } = useLang("mentor");
  const unit = id ? getUnit(id) : undefined;
  const subject = unit ? getSubject(unit.subjectId) : undefined;
  if (!unit || !subject) return <NotFoundPage />;

  return (
    <>
      <Seo title={`${unit.title} — NanaSchool`} description={t("materias.description")} />
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-3">
          <Button asChild variant="link" className="h-auto self-start px-0">
            <Link to={`/mentor/materias/${subject.id}`}>{t("unit.back")}</Link>
          </Button>
          <p className="text-sm font-extrabold tracking-wide text-warm uppercase">
            {subject.friendlyName ?? subject.name[lang]} ·{" "}
            {t("unit.eyebrow", { n: String(unit.number) })}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <h1>{unit.title}</h1>
            <Chip status={unit.status} />
            <DbaChips unit={unit} subject={subject} />
          </div>
        </header>
        <ExampleDataBadge callout />

        <Card area={areaOf(subject.id)}>
          <div className="flex flex-col gap-4 px-6">
            <h2>{t("unit.packH")}</h2>
            <p>{t("unit.noPack")}</p>
            <div>
              <Button type="button" disabled>
                {t("unit.approve")}
              </Button>
            </div>
          </div>
        </Card>

        <section aria-labelledby="sessions-heading" className="flex flex-col gap-4">
          <h2 id="sessions-heading">{t("unit.sessionsH")}</h2>
          {unit.sessions.length === 0 ? (
            <Card tone="paper">
              <p className="px-6">{t("unit.noSessions")}</p>
            </Card>
          ) : (
            <ol className="flex flex-col gap-6">
              {unit.sessions.map((session) => (
                <li key={session.id}>
                  <Card tone="paper">
                    <div className="flex flex-col gap-2 px-6">
                      <h3>
                        {t("unit.sessionN", { n: String(session.number), title: session.title })}
                      </h3>
                      <p>
                        <span className="font-bold">{t("materias.goal")}:</span> {session.goal}
                      </p>
                      <p>
                        <span className="font-bold">{t("materias.evidence")}:</span>{" "}
                        {session.evidence}
                      </p>
                    </div>
                  </Card>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>
    </>
  );
}

/** The filled-out Tinker Lab unit. Content and chrome stay in English for now. */
function TinkerUnit({ id }: { id: string }) {
  const unit = findUnit(id)!;
  const state = useCourse();
  const navigate = useNavigate();

  const packs = packStates(state, unit.id);
  const status = state.unitStatus[unit.id] ?? unit.status;
  const base = `/mentor/units/${unit.id}`;
  const rows = [
    { label: "Mentor guide", state: packs.mentorGuide, to: `${base}/guides` },
    { label: "Child guide", state: packs.childGuide, to: `${base}/guides` },
    { label: "Rubric", state: packs.rubric, to: `${base}/rubric` },
  ] as const;

  return (
    <>
      <Seo
        title={`Unit ${unitPosition(state, unit.id)}: ${unit.title} — NanaSchool`}
        description="A unit's ordered sessions, the status of its mentor guide, child guide, and rubric, and the approve step. Example data only."
      />
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-3">
          <Button asChild variant="link" className="h-auto self-start px-0">
            <Link to="/mentor/materias/tl">Back to the syllabus</Link>
          </Button>
          <p className="text-sm font-extrabold tracking-wide text-warm uppercase">
            Tinker Lab · Unit {unitPosition(state, unit.id)}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <h1>{unit.title}</h1>
            <Chip status={status} />
          </div>
          <p className="max-w-2xl text-lg text-muted-foreground">
            {unit.summary}
            {unit.weeks ? ` About ${unit.weeks} weeks.` : ""}
          </p>
          <p
            className="rounded-xl border-2 border-line bg-sand px-4 py-3 font-bold"
            data-testid="next-up"
          >
            {nextUpLine(state, unit)}
          </p>
        </header>
        <ExampleDataBadge callout />

        <Card area="tinker">
          <div className="flex flex-col gap-4 px-6">
            <h2>Pack status</h2>
            <ul className="flex flex-col gap-1">
              {rows.map((row) => (
                <li
                  key={row.label}
                  className="flex min-h-11 flex-wrap items-center justify-between gap-3"
                >
                  <span className="font-bold">{row.label}</span>
                  <span className="flex items-center gap-3">
                    <Chip status={row.state} />
                    <Link to={row.to} className="font-bold text-sky underline">
                      Open
                      <span className="sr-only"> {row.label}</span>
                    </Link>
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2">
              {status === "Printed" ? (
                <Button type="button" disabled>
                  Printed
                </Button>
              ) : status === "Approved" ? (
                <Button asChild>
                  <Link to={`${base}/guides`}>Print the child guide</Link>
                </Button>
              ) : (
                <Button
                  type="button"
                  disabled={!packs.allReady}
                  onClick={() => {
                    courseActions.setUnitStatus(unit.id, "Approved");
                    navigate(`${base}/guides`);
                  }}
                >
                  Approve and print
                </Button>
              )}
              {!packs.allReady ? (
                <p className="text-sm text-muted-foreground">
                  Approve and print wakes up when the mentor guide, child
                  guide, and rubric are all Ready.
                </p>
              ) : null}
            </div>
          </div>
        </Card>

        <section aria-labelledby="sessions-heading" className="flex flex-col gap-4">
          <h2 id="sessions-heading">Sessions, in order</h2>
          <ol className="flex flex-col gap-6">
            {unit.sessions.map((session) => (
              <li key={session.id}>
                <Card tone="paper">
                  <div className="flex flex-col gap-2 px-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3>
                        Session {session.number}: {session.title}
                      </h3>
                      <Chip status={sessionStatusOf(state, session.id, session.status)} />
                    </div>
                    <p>{session.goal}</p>
                    <p className="text-sm">
                      <span className="font-bold">Evidence:</span> {session.evidence}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      About {session.minutes} minutes
                      {session.pages.length > 0 ? " · pages " : ""}
                      {session.pages.map((p) => (
                        <span key={p.code} className="page-code mr-2">
                          {p.code}
                        </span>
                      ))}
                    </p>
                  </div>
                </Card>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </>
  );
}

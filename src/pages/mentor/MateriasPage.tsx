import { useState } from "react";
import { Link } from "react-router";
import { DbaChips } from "@/components/DbaChips";
import { ExampleDataBadge } from "@/components/ExampleDataBadge";
import { Mascot } from "@/components/Mascot";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { subjects } from "@/content/demo/grade7";
import { displayLabel, mentorsOf, subjectMentors } from "@/content/demo/users";
import { useLang } from "@/lib/i18n";
import { useSampleUser } from "@/lib/sample-user-context";
import { areaOf } from "@/lib/subject-area";

type Scope = "mine" | "all";

/** "Escuela": subject > course > unit > session, filtered by the user's ACL. */
export function MateriasPage() {
  const { lang, t } = useLang("mentor");
  const { current } = useSampleUser();
  // Admins start on "all", everyone else on their own subjects.
  const [chosen, setChosen] = useState<Scope | null>(null);
  const scope: Scope = chosen ?? (current.isAdmin ? "all" : "mine");

  const mine = subjectMentors[current.id] ?? [];
  const shown =
    scope === "all" ? subjects : subjects.filter((s) => mine.includes(s.id));

  return (
    <>
      <Seo title={t("materias.title")} description={t("materias.description")} />
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-2">
          <p className="text-sm font-extrabold tracking-wide text-warm uppercase">
            {t("materias.eyebrow")}
          </p>
          <h1>{t("materias.h1")}</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            {t("materias.intro")}
          </p>
        </header>
        <ExampleDataBadge callout />

        <fieldset className="flex flex-wrap items-center gap-2">
          <legend className="sr-only">{t("materias.scope.label")}</legend>
          {(["mine", "all"] as const).map((key) => (
            <Button
              key={key}
              type="button"
              size="sm"
              variant="secondary"
              aria-pressed={scope === key}
              className={scope === key ? "border-ink" : undefined}
              onClick={() => setChosen(key)}
            >
              {t(`materias.scope.${key}`)}
            </Button>
          ))}
        </fieldset>

        {shown.length === 0 ? (
          <p>{t("materias.empty.mine")}</p>
        ) : (
          <ul className="flex flex-col gap-6">
            {shown.map((subject) => {
              const mentors = mentorsOf(subject.id);
              return (
                <li key={subject.id}>
                  <Card area={areaOf(subject.id)} data-testid={`subject-${subject.id}`}>
                    <div className="flex flex-col gap-4 px-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex flex-col gap-1">
                        <h2 className="text-2xl">
                          {subject.name[lang]}
                          {subject.friendlyName ? (
                            <span className="text-muted-foreground">
                              {" "}
                              ({subject.friendlyName})
                            </span>
                          ) : null}
                        </h2>
                        <p>
                          {mentors.length === 0
                            ? t("mentores.none")
                            : mentors
                                .map(
                                  (person) =>
                                    `${person.name} (${t(`mentores.role.${displayLabel(person, subject)}`)})`,
                                )
                                .join(", ")}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {t("materias.source")}:{" "}
                          <a
                            href={subject.source.url}
                            target="_blank"
                            rel="noreferrer"
                            className="font-bold text-sky underline"
                          >
                            {subject.source.doc}
                          </a>
                        </p>
                        {subject.source.note ? (
                          <p className="text-sm text-muted-foreground">
                            {subject.source.note}
                          </p>
                        ) : null}
                        {subject.contentLanguage === "en" ? (
                          <p className="text-sm text-muted-foreground">
                            {t("banner.tinkerEnglish")}
                          </p>
                        ) : null}
                        <p>
                          <Link
                            to={`/mentor/materias/${subject.id}`}
                            className="inline-flex min-h-11 items-center font-bold text-sky underline"
                          >
                            {t("materias.openPlan")}
                            <span className="sr-only"> — {subject.name[lang]}</span>
                          </Link>
                        </p>
                        </div>
                        {subject.id === "tl" ? (
                          <Mascot
                            alt={t("mascot.tinker")}
                            variant="tinker"
                            size="sm"
                            className="shrink-0"
                          />
                        ) : null}
                      </div>

                      {subject.courses.map((course) => (
                        <section key={course.id} className="flex flex-col gap-3">
                          <h3 className="flex flex-wrap items-center gap-2 text-lg">
                            <span>{course.title}</span>
                            {course.kind === "taller" ? (
                              <span className="text-sm font-bold text-muted-foreground">
                                ({t("materias.kind.taller")})
                              </span>
                            ) : null}
                          </h3>
                          {course.titlePlaceholder ? (
                            <p className="text-sm text-muted-foreground">
                              {t("materias.placeholder")}
                            </p>
                          ) : null}
                          <ol className="flex flex-col gap-3">
                            {course.units.map((unit) => (
                              <li key={unit.id}>
                                <Card tone="paper" size="sm">
                                  <div className="flex flex-col gap-2 px-4">
                                    <div className="flex flex-wrap items-center gap-3">
                                      <h4 className="font-extrabold">
                                        <span className="text-muted-foreground">
                                          {t("materias.unitN", { n: String(unit.number) })}:{" "}
                                        </span>
                                        <Link
                                          to={`/mentor/units/${unit.id}`}
                                          className="text-sky underline"
                                        >
                                          {unit.title}
                                        </Link>
                                      </h4>
                                      <DbaChips unit={unit} subject={subject} />
                                    </div>
                                    {unit.sessions.length === 0 ? (
                                      <p className="text-sm text-muted-foreground">
                                        {t("materias.noSessions")}
                                      </p>
                                    ) : (
                                      <ol className="flex flex-col gap-2">
                                        {unit.sessions.map((session) => (
                                          <li key={session.id} className="text-sm">
                                            <p className="font-bold">
                                              {t("materias.sessionN", { n: String(session.number) })}
                                              : {session.title}
                                            </p>
                                            <p>
                                              <span className="font-bold">
                                                {t("materias.goal")}:
                                              </span>{" "}
                                              {session.goal}
                                            </p>
                                            <p>
                                              <span className="font-bold">
                                                {t("materias.evidence")}:
                                              </span>{" "}
                                              {session.evidence}
                                            </p>
                                          </li>
                                        ))}
                                      </ol>
                                    )}
                                  </div>
                                </Card>
                              </li>
                            ))}
                          </ol>
                        </section>
                      ))}
                    </div>
                  </Card>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}

import { ExampleDataBadge } from "@/components/ExampleDataBadge";
import { PageHeader } from "@/components/PageHeader";
import { Seo } from "@/components/Seo";
import { Card } from "@/components/ui/card";
import { subjects } from "@/content/demo/grade7";
import { displayLabel, mentorsOf } from "@/content/demo/users";
import { useLang } from "@/lib/i18n";
import { areaOf } from "@/lib/subject-area";

/** The eight grade 7 subjects, one card each. The old marketing copy is gone. */
export function ProgramsPage() {
  const { lang, t } = useLang("mentor");

  return (
    <>
      <Seo title={t("programs.title")} description={t("programs.description")} />
      <PageHeader
        eyebrow={t("programs.eyebrow")}
        title={t("programs.h1")}
        lede={t("programs.lede")}
        headingId="programs-heading"
      />
      <div className="mt-6">
        <ExampleDataBadge callout />
      </div>

      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {subjects.map((subject) => {
          const mentors = mentorsOf(subject.id);
          const course = subject.courses[0];
          const units = subject.courses.reduce((n, c) => n + c.units.length, 0);
          return (
            <li key={subject.id}>
              <Card
                area={areaOf(subject.id)}
                className="h-full"
                data-testid={`program-${subject.id}`}
              >
                <div className="flex flex-col gap-2 px-6">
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
                    <span className="font-bold">{t("programs.mentors")}:</span>{" "}
                    {mentors.length === 0
                      ? t("mentores.none")
                      : mentors
                          .map(
                            (person) =>
                              `${person.name} (${t(`mentores.role.${displayLabel(person, subject)}`)})`,
                          )
                          .join(", ")}
                  </p>
                  {course ? (
                    <p>
                      <span className="font-bold">{t("programs.course")}:</span>{" "}
                      {course.title}
                    </p>
                  ) : null}
                  <p className="text-sm text-muted-foreground">
                    {t("programs.units", { n: String(units) })} ·{" "}
                    {subject.source.type === "DBA"
                      ? t("programs.dbaTotal", { n: String(subject.dbaTotal) })
                      : t("dba.guidance")}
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
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </>
  );
}

import { Link } from "react-router";
import { ExampleDataBadge } from "@/components/ExampleDataBadge";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { subjects } from "@/content/demo/grade7";
import { displayLabel, mentorsOf } from "@/content/demo/users";
import { useLang } from "@/lib/i18n";

export function MentoresPage() {
  const { lang, t } = useLang("mentor");

  return (
    <>
      <Seo title={t("mentores.title")} description={t("mentores.description")} />
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-2">
          <p className="text-sm font-extrabold tracking-wide text-warm uppercase">
            {t("mentores.eyebrow")}
          </p>
          <h1>{t("mentores.h1")}</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            {t("mentores.intro")}
          </p>
        </header>
        <ExampleDataBadge callout />
        <ul className="grid gap-4 md:grid-cols-2">
          {subjects.map((subject) => {
            const mentors = mentorsOf(subject.id);
            return (
              <li key={subject.id}>
                <Card size="sm" className="h-full">
                  <div className="flex flex-col gap-1 px-4">
                    <h2 className="text-xl">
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
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
        <Card area="math">
          <div className="flex flex-col gap-3 px-6">
            <h2>{t("mentores.botTitle")}</h2>
            <p>{t("mentores.botBody")}</p>
            <div>
              <Button asChild size="lg">
                <Link to="/mentor/review/rv-tl-7-u1-s1">{t("mentores.botCta")}</Link>
              </Button>
            </div>
          </div>
        </Card>
        <p className="text-sm text-muted-foreground">{t("mentores.botNote")}</p>
      </div>
    </>
  );
}

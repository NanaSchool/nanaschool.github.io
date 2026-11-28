import { ArrowRightIcon } from "lucide-react";
import { Link } from "react-router";
import { ExampleDataBadge } from "@/components/ExampleDataBadge";
import { Mascot } from "@/components/Mascot";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { personaNav } from "@/content/nav";
import { useLang } from "@/lib/i18n";

export function HomePage() {
  const { t } = useLang("mentor");
  return (
    <>
      <Seo title={t("home.page.title")} description={t("home.page.description")} />
      <section aria-labelledby="home-heading" className="flex flex-col gap-6">
        <header className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-extrabold tracking-wide text-warm uppercase">
              {t("home.welcome.eyebrow")}
            </p>
            <h1 id="home-heading" className="text-4xl">
              {t("home.welcome.h1")}
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              {t("home.welcome.lede")}
            </p>
          </div>
          <Mascot alt={t("mascot.alt")} size="hero" className="shrink-0" />
        </header>
        <ExampleDataBadge callout />

        <ul className="grid gap-6 md:grid-cols-2">
          {personaNav.map((persona) => (
            <li key={persona.id}>
              <Link
                to={persona.to}
                className="group block h-full rounded-[20px] outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
              >
                <Card area={persona.area} className="h-full gap-2 group-hover:bg-line/40">
                  <div className="flex flex-col gap-2 px-6">
                    <h2 className="text-2xl">{t(persona.labelKey)}</h2>
                    <p className="text-muted-foreground">{t(persona.blurbKey)}</p>
                    <span className="mt-2 inline-flex items-center gap-1 font-extrabold text-sky underline">
                      {t("home.persona.open", { name: t(persona.labelKey) })}
                      <ArrowRightIcon className="size-5" aria-hidden />
                    </span>
                  </div>
                </Card>
              </Link>
            </li>
          ))}
        </ul>

        <div>
          <Button asChild size="lg">
            <Link to="/today">{t("home.antonia")}</Link>
          </Button>
        </div>
        <p>
          <Link
            to="/mentor/materias"
            className="inline-flex min-h-11 items-center font-bold text-sky underline"
          >
            {t("home.school.link")}
          </Link>
        </p>
      </section>

      <section aria-labelledby="about-heading" className="mt-10">
        <Card tone="paper">
          <div className="flex flex-col gap-3 px-6">
            <h2 id="about-heading">{t("home.about.h")}</h2>
            <p>{t("home.about.promise")}</p>
            <p className="text-muted-foreground">{t("home.about.lede")}</p>
            <p className="flex flex-wrap gap-x-5">
              <Button asChild variant="link" className="px-0">
                <Link to="/about">{t("home.about.link")}</Link>
              </Button>
              <Button asChild variant="link" className="px-0">
                <Link to="/programs">{t("about.programs")}</Link>
              </Button>
              <Button asChild variant="link" className="px-0">
                <Link to="/journal">{t("home.about.journal")}</Link>
              </Button>
            </p>
          </div>
        </Card>
      </section>
    </>
  );
}

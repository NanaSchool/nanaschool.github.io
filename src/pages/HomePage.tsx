import { ArrowRightIcon } from "lucide-react";
import { Link } from "react-router";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { personaNav } from "@/content/nav";
import { pageMeta, site } from "@/content/site";
import { useLang } from "@/lib/i18n";

export function HomePage() {
  const { t } = useLang("mentor");
  return (
    <>
      <Seo title={pageMeta.home.title} description={pageMeta.home.description} />
      <section aria-labelledby="home-heading" className="flex flex-col gap-6">
        <header className="flex flex-col gap-3">
          <p className="text-sm font-extrabold tracking-wide text-warm uppercase">
            Sample data. Nothing here is saved on a server.
          </p>
          <h1 id="home-heading" className="text-4xl">
            Welcome to NanaSchool.
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Pick who you are. Each place opens on the one next thing.
          </p>
        </header>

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
                      Open {t(persona.labelKey)}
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
            <Link to="/today">Open Antonia's Today</Link>
          </Button>
        </div>
      </section>

      <section aria-labelledby="about-heading" className="mt-10">
        <Card tone="paper">
          <div className="flex flex-col gap-3 px-6">
            <h2 id="about-heading">About the school</h2>
            <p>{site.promise}</p>
            <p className="text-muted-foreground">{site.lede}</p>
            <p className="flex flex-wrap gap-x-5">
              <Button asChild variant="link" className="px-0">
                <Link to="/about">About</Link>
              </Button>
              <Button asChild variant="link" className="px-0">
                <Link to="/programs">Programs</Link>
              </Button>
              <Button asChild variant="link" className="px-0">
                <Link to="/journal">Journal</Link>
              </Button>
            </p>
          </div>
        </Card>
      </section>
    </>
  );
}

import { Link } from "react-router";
import { HeroArt } from "@/components/HeroArt";
import { SampleNote } from "@/components/SampleNote";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { programs } from "@/content/programs";
import { pageMeta, site } from "@/content/site";
import { week, weekIntro } from "@/content/week";

export function HomePage() {
  return (
    <>
      <Seo title={pageMeta.home.title} description={pageMeta.home.description} />
      <section
        aria-labelledby="hero-heading"
        className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
      >
        <div className="max-w-xl">
          <p className="text-sm font-semibold tracking-[0.16em] text-warm uppercase">
            A family homeschool
          </p>
          <h1 id="hero-heading" className="mt-3 text-4xl sm:text-5xl">
            {site.promise}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">{site.lede}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to={site.heroCta.to}>{site.heroCta.label}</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to={site.heroSecondary.to}>{site.heroSecondary.label}</Link>
            </Button>
          </div>
        </div>
        <HeroArt />
      </section>

      <section aria-labelledby="pillars-heading" className="mt-16 md:mt-24">
        <div className="max-w-2xl">
          <h2 id="pillars-heading">Three kinds of work</h2>
          <p className="mt-3 text-muted-foreground">
            Music, the tinker lab, and core studies share the week. Each one
            below is sample copy.
          </p>
        </div>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {programs.map((program) => (
            <li key={program.slug}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>
                    <h3 className="font-heading text-2xl">{program.title}</h3>
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {program.summary}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="link" className="px-0">
                    <Link to={`/programs#${program.slug}`}>
                      Sample project
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="week-heading" className="mt-16 md:mt-24">
        <div className="max-w-2xl">
          <h2 id="week-heading">{weekIntro.title}</h2>
          <p className="mt-3 text-muted-foreground">{weekIntro.lede}</p>
        </div>
        <ul className="mt-8 flex gap-3 overflow-x-auto pb-2">
          {week.map((day) => (
            <li
              key={day.day}
              className="w-56 shrink-0 rounded-xl bg-card p-4 shadow-xs ring-1 ring-foreground/10"
            >
              <h3 className="text-lg">{day.day}</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {day.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="closing-heading"
        className="mt-16 rounded-2xl bg-primary px-6 py-10 text-primary-foreground md:mt-24 md:px-10"
      >
        <h2 id="closing-heading" className="max-w-xl">
          {site.closing.title}
        </h2>
        <p className="mt-3 max-w-2xl text-primary-foreground/90">
          {site.closing.text}
        </p>
        <Button
          asChild
          size="lg"
          variant="secondary"
          className="mt-6"
        >
          <Link to={site.closing.cta.to}>{site.closing.cta.label}</Link>
        </Button>
      </section>
      <SampleNote />
    </>
  );
}

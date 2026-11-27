import { useEffect } from "react";
import { useLocation } from "react-router";
import { PageHeader } from "@/components/PageHeader";
import { SampleNote } from "@/components/SampleNote";
import { Seo } from "@/components/Seo";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { pageMeta } from "@/content/site";
import { programs, programsIntro } from "@/content/programs";

export function ProgramsPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <>
      <Seo
        title={pageMeta.programs.title}
        description={pageMeta.programs.description}
      />
      <PageHeader
        eyebrow={programsIntro.eyebrow}
        title={programsIntro.title}
        lede={programsIntro.lede}
        headingId="programs-heading"
      />

      <ul className="mt-10 grid gap-4 lg:grid-cols-3">
        {programs.map((program) => (
          <li key={program.slug}>
            <Card className="h-full">
              <CardHeader>
                <Badge variant="secondary" className="mb-2">
                  Sample
                </Badge>
                <CardTitle>
                  <h3 className="font-heading text-2xl">
                    <a
                      href={`#${program.slug}`}
                      className="rounded-sm outline-none hover:text-warm focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      {program.title}
                    </a>
                  </h3>
                </CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {program.summary}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="font-medium text-foreground">Ages</dt>
                    <dd className="text-muted-foreground">{program.ages}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Format</dt>
                    <dd className="text-muted-foreground">{program.format}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Sample project
                    </dt>
                    <dd className="text-muted-foreground">
                      {program.sampleProject}
                    </dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>

      <div className="mt-16 space-y-12 md:mt-24">
        {programs.map((program) => (
          <section
            key={program.slug}
            id={program.slug}
            aria-labelledby={`${program.slug}-heading`}
            className="scroll-mt-24 max-w-3xl"
          >
            <h2 id={`${program.slug}-heading`}>{program.title}</h2>
            <p className="mt-3 text-lg text-muted-foreground">
              {program.sampleProject}
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
              {program.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <SampleNote />
    </>
  );
}

import { PageHeader } from "@/components/PageHeader";
import { SampleNote } from "@/components/SampleNote";
import { Seo } from "@/components/Seo";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { aboutIntro, approach, philosophy, values } from "@/content/about";
import { pageMeta } from "@/content/site";

export function AboutPage() {
  return (
    <>
      <Seo title={pageMeta.about.title} description={pageMeta.about.description} />
      <PageHeader
        eyebrow={aboutIntro.eyebrow}
        title={aboutIntro.title}
        lede={aboutIntro.lede}
        headingId="about-heading"
      />

      <section aria-labelledby="philosophy-heading" className="mt-12 max-w-3xl">
        <h2 id="philosophy-heading" className="text-2xl">
          Philosophy
        </h2>
        <div className="mt-4 space-y-4 text-muted-foreground">
          {philosophy.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <Separator className="my-12" />

      <section aria-labelledby="approach-heading">
        <h2 id="approach-heading">Approach</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {approach.map((item) => (
            <li key={item.title}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>
                    <h3 className="font-heading text-xl">{item.title}</h3>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.body}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="values-heading" className="mt-16 md:mt-24">
        <h2 id="values-heading">Values</h2>
        <ul className="mt-8 divide-y divide-border rounded-xl bg-card ring-1 ring-foreground/10">
          {values.map((value) => (
            <li key={value.title} className="px-5 py-5 sm:px-6">
              <h3 className="text-lg">{value.title}</h3>
              <p className="mt-1 text-muted-foreground">{value.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <SampleNote />
    </>
  );
}

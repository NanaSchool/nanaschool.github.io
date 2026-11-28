import { Link } from "react-router";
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
import { journal, journalIntro } from "@/content/journal";
import { pageMeta } from "@/content/site";

export function JournalPage() {
  return (
    <>
      <Seo
        title={pageMeta.journal.title}
        description={pageMeta.journal.description}
      />
      <PageHeader
        eyebrow={journalIntro.eyebrow}
        title={journalIntro.title}
        lede={journalIntro.lede}
        headingId="journal-heading"
      />
      <ul
        aria-labelledby="journal-heading"
        className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {journal.map((entry) => (
          <li key={entry.slug}>
            <Card className="h-full">
              <CardHeader>
                <div className="mb-2 flex flex-wrap gap-2">
                  <Badge variant="secondary">Sample</Badge>
                  <Badge variant="outline">{entry.subject}</Badge>
                </div>
                <CardTitle>
                  <h2 className="font-heading text-xl">
                    <Link
                      to={`/journal/${entry.slug}`}
                      className="rounded-sm outline-none hover:text-warm focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      {entry.title}
                    </Link>
                  </h2>
                </CardTitle>
                <CardDescription>{entry.when}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{entry.summary}</p>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
      <SampleNote />
    </>
  );
}

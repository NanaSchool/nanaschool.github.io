import { Link, useParams } from "react-router";
import { PageHeader } from "@/components/PageHeader";
import { SampleNote } from "@/components/SampleNote";
import { Seo } from "@/components/Seo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { journal } from "@/content/journal";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function JournalEntryPage() {
  const { slug } = useParams();
  const index = journal.findIndex((entry) => entry.slug === slug);
  const entry = index >= 0 ? journal[index] : undefined;

  if (!entry) {
    return <NotFoundPage />;
  }

  const previous = index > 0 ? journal[index - 1] : undefined;
  const next = index < journal.length - 1 ? journal[index + 1] : undefined;

  return (
    <>
      <Seo
        title={`${entry.title} — NanaSchool`}
        description={entry.summary}
      />
      <p className="text-sm">
        <Link
          to="/journal"
          className="rounded-sm text-warm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Back to the journal
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Badge variant="secondary">Sample</Badge>
        <Badge variant="outline">{entry.subject}</Badge>
      </div>
      <PageHeader title={entry.title} lede={entry.summary} headingId="entry-heading" />
      <p className="mt-2 text-sm text-muted-foreground">{entry.when}</p>
      <div className="mt-8 max-w-2xl space-y-4 text-muted-foreground">
        {entry.notes.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </div>
      <nav aria-label="Journal entries" className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-between">
        {previous ? (
          <Button asChild variant="outline">
            <Link to={`/journal/${previous.slug}`}>Previous: {previous.title}</Link>
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button asChild variant="outline">
            <Link to={`/journal/${next.slug}`}>Next: {next.title}</Link>
          </Button>
        ) : null}
      </nav>
      <SampleNote />
    </>
  );
}

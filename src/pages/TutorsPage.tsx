import { Link } from "react-router";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function TutorsPage() {
  return (
    <>
      <Seo
        title="Tutors — NanaSchool"
        description="A light tutors page for v1: how the Tutor-bot drafts levels and the mentor confirms them. Sample data only."
      />
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-2">
          <p className="text-sm font-extrabold tracking-wide text-warm uppercase">
            Tutors
          </p>
          <h1>What tutors will see</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Tutor tools are light in v1. The one thing to look at is the draft
            a Tutor-bot makes from a photo, which Mauro confirms.
          </p>
        </header>
        <Card area="math">
          <div className="flex flex-col gap-3 px-6">
            <h2>Your next thing</h2>
            <p>
              Read the sample Tutor-bot draft for Session 1. It suggests a
              level for each criterion and says when a photo is not enough
              evidence.
            </p>
            <div>
              <Button asChild size="lg">
                <Link to="/mentor/review/rv-u2-s1">See the sample draft</Link>
              </Button>
            </div>
          </div>
        </Card>
        <p className="text-sm text-muted-foreground">
          No tutor sign-in and no live Tutor-bot in v1. Deeper tutor views come
          later.
        </p>
      </div>
    </>
  );
}

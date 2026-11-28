import { Link } from "react-router";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { courseArc } from "@/content/demo/tinker";
import { packStates, useCourse, type CourseState } from "@/lib/course-state";

function nextThing(state: CourseState) {
  const review = state.reviews["rv-u2-s1"];
  if (review && !review.confirmed) {
    return {
      title: "Review Antonia's Session 1 photo",
      body: "A sample photo came in. Tutor-bot drafted levels. Confirm them or change them.",
      to: "/mentor/review/rv-u2-s1",
      cta: "Open the review",
    };
  }
  const packs = packStates(state, "u2");
  if (!packs.allReady) {
    return {
      title: "Finish the Unit 2 rubric",
      body: "The rubric is still a draft. Save it and the unit can be approved.",
      to: "/mentor/units/u2/rubric",
      cta: "Open the rubric",
    };
  }
  if (state.unitStatus.u2 !== "Printed") {
    return {
      title: "Approve and print Unit 2",
      body: "The mentor guide, child guide, and rubric are all Ready.",
      to: "/mentor/units/u2",
      cta: "Open Unit 2",
    };
  }
  return {
    title: "Look ahead",
    body: "Everything for Unit 2 is done. See what is coming.",
    to: "/look-ahead",
    cta: "Open the look-ahead",
  };
}

export function MentorHomePage() {
  const state = useCourse();
  const next = nextThing(state);
  const approved = courseArc.filter((u) => state.unitStatus[u.id] !== "Idea").length;

  return (
    <>
      <Seo
        title="Mentor — NanaSchool"
        description="The mentor home: one next thing, then the course arc, the Unit 2 guides, and the look-ahead. Sample data only."
      />
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-2">
          <p className="text-sm font-extrabold tracking-wide text-warm uppercase">
            Mentor
          </p>
          <h1>Your next thing</h1>
        </header>

        <Card area="tinker">
          <div className="flex flex-col gap-3 px-6">
            <h2>{next.title}</h2>
            <p className="text-muted-foreground">{next.body}</p>
            <div>
              <Button asChild size="lg">
                <Link to={next.to}>{next.cta}</Link>
              </Button>
            </div>
          </div>
        </Card>

        <section aria-labelledby="mentor-more" className="flex flex-col gap-3">
          <h2 id="mentor-more" className="text-xl">
            Everything else
          </h2>
          <ul className="grid gap-6 md:grid-cols-3">
            {[
              {
                to: "/mentor/tinker",
                title: "Course arc",
                text: `Five units, ${approved} started. Reorder them and approve the arc.`,
              },
              {
                to: "/mentor/units/u2",
                title: "Unit 2: Her own VPS",
                text: "Sessions, pack status, and the guide preview.",
              },
              {
                to: "/look-ahead",
                title: "Look-ahead",
                text: "Ready to print, in progress, waiting on review.",
              },
            ].map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="block h-full rounded-[20px] outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
                >
                  <Card tone="paper" className="h-full gap-2 hover:bg-sand">
                    <div className="flex flex-col gap-1 px-6">
                      <h3>{item.title}</h3>
                      <p className="text-muted-foreground">{item.text}</p>
                    </div>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}

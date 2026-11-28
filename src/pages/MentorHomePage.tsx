import { Link } from "react-router";
import { ExampleDataBadge } from "@/components/ExampleDataBadge";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { subjects } from "@/content/demo/grade7";
import { subjectMentors } from "@/content/demo/users";
import { packStates, useCourse, type CourseState } from "@/lib/course-state";
import { useLang } from "@/lib/i18n";
import { useSampleUser } from "@/lib/sample-user-context";
import { areaOf } from "@/lib/subject-area";

const UNIT = "tl-7-u1";
const REVIEW = "rv-tl-7-u1-s1";

function nextThing(state: CourseState) {
  const review = state.reviews[REVIEW];
  if (review && !review.confirmed) {
    return {
      title: "Review Antonia's Session 1 photo",
      body: "A sample photo came in. Tutor-bot drafted levels. Confirm them or change them.",
      to: `/mentor/review/${REVIEW}`,
      cta: "Open the review",
    };
  }
  const packs = packStates(state, UNIT);
  if (!packs.allReady) {
    return {
      title: "Finish the Unit 1 rubric",
      body: "The rubric is still a draft. Save it and the unit can be approved.",
      to: `/mentor/units/${UNIT}/rubric`,
      cta: "Open the rubric",
    };
  }
  if (state.unitStatus[UNIT] !== "Printed") {
    return {
      title: "Approve and print Unit 1",
      body: "The mentor guide, child guide, and rubric are all Ready.",
      to: `/mentor/units/${UNIT}`,
      cta: "Open Unit 1",
    };
  }
  return {
    title: "Look ahead",
    body: "Everything for Unit 1 is done. See what is coming.",
    to: "/look-ahead",
    cta: "Open the look-ahead",
  };
}

export function MentorHomePage() {
  const state = useCourse();
  const { lang, t } = useLang("mentor");
  const { current } = useSampleUser();
  const next = nextThing(state);
  const mine = subjects.filter((s) =>
    (subjectMentors[current.id] ?? []).includes(s.id),
  );

  return (
    <>
      <Seo
        title="Mentor — NanaSchool"
        description="The mentor home: one next thing, your subjects, the syllabus, the Unit 1 guides, and the look-ahead. Example data only."
      />
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-2">
          <p className="text-sm font-extrabold tracking-wide text-warm uppercase">
            Mentor
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <h1>Your next thing</h1>
            <ExampleDataBadge />
          </div>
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

        <section aria-labelledby="mentor-subjects" className="flex flex-col gap-3">
          <h2 id="mentor-subjects" className="text-xl">
            {t("home.subjects.h")}
          </h2>
          {mine.length === 0 ? (
            <p className="text-muted-foreground">{t("home.subjects.none")}</p>
          ) : (
            <ul className="flex flex-wrap gap-3">
              {mine.map((subject) => (
                <li key={subject.id}>
                  <Link
                    to={`/mentor/materias/${subject.id}`}
                    className="block rounded-[20px] outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
                  >
                    <Card area={areaOf(subject.id)} tone="paper" size="sm" className="hover:bg-sand">
                      <p className="px-4 font-bold">
                        {subject.friendlyName ?? subject.name[lang]}
                      </p>
                    </Card>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <p>
            <Link to="/mentor/materias" className="font-bold text-sky underline">
              {t("home.subjects.all")}
            </Link>
          </p>
        </section>

        <section aria-labelledby="mentor-more" className="flex flex-col gap-3">
          <h2 id="mentor-more" className="text-xl">
            Everything else
          </h2>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                to: "/mentor/materias",
                title: t("home.card.title"),
                text: t("home.card.text"),
              },
              {
                to: "/mentor/materias/tl",
                title: "Syllabus",
                text: "Three units, one filled out. Reorder them and approve the syllabus.",
              },
              {
                to: `/mentor/units/${UNIT}`,
                title: "Unit 1: terminal basics",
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

import { Link } from "react-router";
import { Seo } from "@/components/Seo";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { demoMeta } from "@/content/demo/meta";

const surfaces = [
  {
    to: "/demo/planner",
    title: "Planner",
    text: "A mentor week view for Student: subjects, Piano, Cello, and the Tinker Lab, with a note and a status on each item.",
  },
  {
    to: "/demo/today",
    title: "Today",
    text: "The student's tasks in plain language, a photo preview that never leaves this page, and old feedback.",
  },
  {
    to: "/demo/tinker",
    title: "Workshops",
    text: "Three sample workshops, each broken into activities you can check off.",
  },
  {
    to: "/demo/review",
    title: "Review",
    text: "Look at a sample handwritten page, then leave a comment and a rating for Student.",
  },
  {
    to: "/demo/calendar",
    title: "Calendar",
    text: "A month of sample sessions: Piano, Math mentor, and Tinker Lab.",
  },
  {
    to: "/demo/admin",
    title: "Admin",
    text: "A role list for Admin, Mentor, and Learner, plus a library of unit packs and printables.",
  },
  {
    to: "/demo/sign-in",
    title: "Sign in",
    text: "A Sign in with Google button that only says coming soon.",
  },
] as const;

export function DemoHomePage() {
  return (
    <>
      <Seo title={demoMeta.home.title} description={demoMeta.home.description} />
      <header className="max-w-3xl">
        <h1>Demo</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Clickable sketches of later tools. The people in them are called
          Mentor, Student, and Admin. None of this is a real account.
        </p>
      </header>
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {surfaces.map((surface) => (
          <li key={surface.to}>
            <Card className="h-full">
              <CardHeader>
                <CardTitle>
                  <h2 className="font-heading text-2xl">
                    <Link
                      to={surface.to}
                      className="rounded-sm outline-none hover:text-warm focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      {surface.title}
                    </Link>
                  </h2>
                </CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {surface.text}
                </CardDescription>
              </CardHeader>
            </Card>
          </li>
        ))}
      </ul>
    </>
  );
}

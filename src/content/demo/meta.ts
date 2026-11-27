export const demoBanner =
  "Demo, sample data. These pages are prototypes. Nothing is uploaded or saved on a server.";

export const demoLinks = [
  { to: "/demo", label: "Overview", end: true },
  { to: "/demo/planner", label: "Planner", end: false },
  { to: "/demo/today", label: "Today", end: false },
  { to: "/demo/tinker", label: "Tinker Lab", end: false },
  { to: "/demo/review", label: "Review", end: false },
  { to: "/demo/calendar", label: "Calendar", end: false },
  { to: "/demo/admin", label: "Admin", end: false },
  { to: "/demo/sign-in", label: "Sign in", end: false },
] as const;

export const demoMeta = {
  home: {
    title: "Demo — NanaSchool",
    description:
      "Sample prototypes for a homeschool planner, a student today page, a tinker lab, and an admin list. Demo data only.",
  },
  planner: {
    title: "Planner demo — NanaSchool",
    description:
      "A sample parent week view with statuses, notes, and a printable materials list. Stored in this browser only.",
  },
  today: {
    title: "Today demo — NanaSchool",
    description:
      "A sample student page for today's tasks, a photo preview that is not uploaded, and past feedback.",
  },
  tinker: {
    title: "Tinker Lab demo — NanaSchool",
    description:
      "A sample project checklist for a cardboard marble run. Checks stay in this browser.",
  },
  review: {
    title: "Review demo — NanaSchool",
    description:
      "A sample page review: a placeholder worksheet, a short comment, and a 1 to 3 rating saved in this browser.",
  },
  calendar: {
    title: "Calendar demo — NanaSchool",
    description:
      "A sample month of sessions: piano lesson, math tutor, and Tinker Lab. No real names.",
  },
  admin: {
    title: "Admin demo — NanaSchool",
    description:
      "A sample role allowlist and a library of plans and printables. No real accounts.",
  },
  signIn: {
    title: "Sign in demo — NanaSchool",
    description:
      "A placeholder Sign in with Google button. It does not contact Google.",
  },
} as const;

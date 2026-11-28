// Persona nav: each persona home opens on its one next thing.
export const personaNav = [
  {
    id: "learner",
    label: "Learner",
    to: "/today",
    end: false,
    blurb: "Antonia's next task, and the page to open for it.",
    area: "tinker",
  },
  {
    id: "mentor",
    label: "Mentor",
    to: "/mentor",
    end: false,
    blurb: "Mauro's next thing: a photo to review, then the guides.",
    area: "tinker",
  },
  {
    id: "nana",
    label: "Nana",
    to: "/look-ahead?view=nana",
    end: false,
    blurb: "A light look at what is coming and where you are needed.",
    area: "nana",
  },
  {
    id: "tutors",
    label: "Tutors",
    to: "/tutors",
    end: false,
    blurb: "What tutors will see. Light in v1.",
    area: "math",
  },
] as const;

// The old marketing pages, moved aside. They still live at the same paths.
export const aboutNav = [
  { to: "/about", label: "About" },
  { to: "/programs", label: "Programs" },
  { to: "/journal", label: "Journal" },
  { to: "/contact", label: "Contact" },
  { to: "/demo", label: "Older demos" },
] as const;

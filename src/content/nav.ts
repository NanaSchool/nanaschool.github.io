import type { MessageKey } from "@/content/i18n/es";

// Persona nav: each persona home opens on its one next thing.
export const personaNav = [
  {
    id: "learner",
    labelKey: "nav.learner",
    to: "/today",
    end: false,
    blurbKey: "blurb.learner",
    area: "tinker",
  },
  {
    id: "mentor",
    labelKey: "nav.mentor",
    to: "/mentor",
    end: false,
    blurbKey: "blurb.mentor",
    area: "tinker",
  },
  {
    id: "nana",
    labelKey: "nav.nana",
    to: "/look-ahead?view=nana",
    end: false,
    blurbKey: "blurb.nana",
    area: "nana",
  },
  {
    id: "mentores",
    labelKey: "nav.mentores",
    to: "/mentores",
    end: false,
    blurbKey: "blurb.mentores",
    area: "math",
  },
] as const satisfies readonly {
  id: string;
  labelKey: MessageKey;
  to: string;
  end: boolean;
  blurbKey: MessageKey;
  area: string;
}[];

// The old marketing pages, moved aside. They still live at the same paths.
export const aboutNav = [
  { to: "/about", labelKey: "about.about" },
  { to: "/programs", labelKey: "about.programs" },
  { to: "/journal", labelKey: "about.journal" },
  { to: "/contact", labelKey: "about.contact" },
  { to: "/demo", labelKey: "about.demos" },
] as const satisfies readonly { to: string; labelKey: MessageKey }[];

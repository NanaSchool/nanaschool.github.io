export const site = {
  name: "NanaSchool",
  url: "https://nanaschool.github.io/",
  description:
    "NanaSchool is a family homeschool for making, music, and careful study. The words on this site are sample copy.",
  promise: "Learn by making, playing, and writing it down.",
  lede: "NanaSchool is our family homeschool. Mornings are for careful study on paper. Music is short and daily. The tinker lab is where a question becomes a thing you can hold.",
  placeholderNote:
    "Sample copy for this MVP. Edit it in src/content. These pages are not a record of real students.",
  heroCta: { label: "See the programs", to: "/programs" },
  heroSecondary: { label: "Browse the journal", to: "/journal" },
  closing: {
    title: "Start with the week in front of you.",
    text: "One making block, one music block, and one quiet study block is enough. The rest of the plan can wait until those three are real.",
    cta: { label: "Read the approach", to: "/about" },
  },
} as const;

export const pageMeta = {
  home: {
    title: "NanaSchool",
    description: site.description,
  },
  about: {
    title: "About — NanaSchool",
    description:
      "Sample notes on a family homeschool: hands-on learning, handwriting first, and a bilingual home.",
  },
  programs: {
    title: "Programs — NanaSchool",
    description:
      "Sample programs for music, a tinker lab, and core studies, each with an age range, a format, and a sample project.",
  },
  journal: {
    title: "Journal — NanaSchool",
    description:
      "A sample grid of future NanaSchool project notes. These entries are placeholders, not real student work.",
  },
  contact: {
    title: "Contact — NanaSchool",
    description:
      "A sample contact form that does not send, plus common questions about this family homeschool site.",
  },
  notFound: {
    title: "Page not found — NanaSchool",
    description: "That address does not exist on the NanaSchool site.",
  },
} as const;

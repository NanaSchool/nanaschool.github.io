export type TinkerItem = {
  id: string;
  label: string;
};

export type TinkerStep = {
  id: string;
  title: string;
  detail: string;
  photo: string;
  items: readonly TinkerItem[];
};

export type TinkerProject = {
  id: string;
  title: string;
  lede: string;
  materials: readonly string[];
  steps: readonly TinkerStep[];
};

export const tinkerProjects: readonly TinkerProject[] = [
  {
    id: "marble-run",
    title: "Cardboard marble run",
    lede: "A sample project. Check the steps as you go. The checks stay in this browser.",
    materials: ["Cardboard", "Tape", "Scissors", "One marble", "Pencil"],
    steps: [
      {
        id: "sketch",
        title: "Sketch the path",
        detail: "Draw the whole path, including the corner that needs a wall.",
        photo: "Placeholder for a photo of the sketch.",
        items: [
          { id: "draw-path", label: "Draw the whole path on one page" },
          { id: "mark-corner", label: "Mark the corner that needs a wall" },
        ],
      },
      {
        id: "build",
        title: "Build two pieces",
        detail: "Cut two chutes and tape the corner wall on.",
        photo: "Placeholder for a photo of the taped corner.",
        items: [
          { id: "cut-chutes", label: "Cut two cardboard chutes" },
          { id: "tape-wall", label: "Tape the corner wall on" },
        ],
      },
      {
        id: "try",
        title: "Try one marble",
        detail: "Send one marble through and write where it fell off.",
        photo: "Placeholder for a photo of the first try.",
        items: [
          { id: "send-marble", label: "Send one marble through" },
          { id: "write-note", label: "Write one sentence about where it fell off" },
        ],
      },
    ],
  },
  {
    id: "paper-switch",
    title: "Paper-clip switch",
    lede: "A sample circuit made from things already in a drawer. No photo is stored.",
    materials: ["Paper clip", "Foil", "Tape", "A battery from the drawer", "A small bulb"],
    steps: [
      {
        id: "switch-lay",
        title: "Lay out the loop",
        detail: "Tape the foil into a loop that is open in one place.",
        photo: "Placeholder for a photo of the open loop.",
        items: [
          { id: "foil-loop", label: "Tape a foil loop that does not quite close" },
          { id: "clip-hinge", label: "Bend the paper clip into a hinge" },
        ],
      },
      {
        id: "switch-try",
        title: "Close it once",
        detail: "Press the clip onto the foil. The bulb should light once.",
        photo: "Placeholder for a photo of the closed switch.",
        items: [
          { id: "press-once", label: "Press the clip so the bulb lights once" },
          { id: "draw-hinge", label: "Draw the hinge before you rebuild it" },
        ],
      },
    ],
  },
  {
    id: "balance",
    title: "A balance from a ruler",
    lede: "A sample way to compare two handfuls of small objects.",
    materials: ["Ruler", "Pencil", "Tape", "Two paper cups", "Small objects"],
    steps: [
      {
        id: "balance-build",
        title: "Balance the ruler",
        detail: "Tape a cup to each end and rest the middle on a pencil.",
        photo: "Placeholder for a photo of the balanced ruler.",
        items: [
          { id: "tape-cups", label: "Tape one cup to each end" },
          { id: "rest-pencil", label: "Rest the middle on a pencil" },
        ],
      },
      {
        id: "balance-compare",
        title: "Compare two handfuls",
        detail: "Put objects in each cup until the ruler sits level.",
        photo: "Placeholder for a photo of the two cups.",
        items: [
          { id: "fill-cups", label: "Fill the cups until the ruler is level" },
          { id: "write-count", label: "Write how many objects were in each cup" },
        ],
      },
    ],
  },
];

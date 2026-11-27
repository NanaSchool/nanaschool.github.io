export type TinkerItem = {
  id: string;
  label: string;
};

export const tinkerProject: {
  title: string;
  lede: string;
  steps: readonly {
    id: string;
    title: string;
    items: readonly TinkerItem[];
  }[];
} = {
  title: "Cardboard marble run",
  lede: "A sample project. Check the steps as you go. The checks stay in this browser and are not uploaded.",
  steps: [
    {
      id: "sketch",
      title: "Sketch the path",
      items: [
        { id: "draw-path", label: "Draw the whole path on one page" },
        { id: "mark-corner", label: "Mark the corner that needs a wall" },
      ],
    },
    {
      id: "build",
      title: "Build two pieces",
      items: [
        { id: "cut-chutes", label: "Cut two cardboard chutes" },
        { id: "tape-wall", label: "Tape the corner wall on" },
      ],
    },
    {
      id: "try",
      title: "Try one marble",
      items: [
        { id: "send-marble", label: "Send one marble through" },
        { id: "write-note", label: "Write one sentence about where it fell off" },
      ],
    },
  ],
};

import type { PlaceholderScene } from "@/content/demo/tinker";

/** Drawn stand-in for a photo. Never a real photo of a child. */
export function PhotoPlaceholder({
  scene,
  caption,
}: {
  scene: PlaceholderScene;
  caption: string;
}) {
  return (
    <figure className="flex flex-col gap-2">
      <svg
        viewBox="0 0 320 220"
        role="img"
        aria-label={caption}
        className="w-full rounded-xl border-2 border-line bg-sand"
      >
        <rect x="0" y="170" width="320" height="50" fill="#E4DDCC" />
        <rect x="60" y="40" width="200" height="120" rx="8" fill="#1E2B24" />
        <rect x="46" y="160" width="228" height="10" rx="5" fill="#C9C1AC" />
        {scene === "terminal" ? (
          <g fontFamily="ui-monospace, monospace" fontSize="12" fill="#FFFDF8">
            <text x="74" y="64">$ ssh antonia@my-server</text>
            <text x="74" y="84" fill="#2A8A50">Welcome!</text>
            <text x="74" y="104">$ whoami</text>
            <text x="74" y="124">antonia</text>
            <rect x="74" y="132" width="8" height="14" fill="#FFC933" />
          </g>
        ) : (
          <g fontFamily="ui-monospace, monospace" fontSize="12" fill="#FFFDF8">
            <text x="74" y="64">$ mkdir garden</text>
            <text x="74" y="84">$ cd garden</text>
            <text x="74" y="104">$ echo hello &gt; hi.txt</text>
            <text x="74" y="124">$ ls</text>
            <text x="74" y="144" fill="#FFC933">hi.txt</text>
          </g>
        )}
      </svg>
      <figcaption className="text-sm text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}

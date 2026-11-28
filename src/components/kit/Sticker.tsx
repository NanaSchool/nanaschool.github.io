export type StickerKind = "cello" | "marble" | "paperclip";

const names: Record<StickerKind, string> = {
  cello: "Cello",
  marble: "Marble",
  paperclip: "Paper clip",
};

function Doodle({ kind }: { kind: StickerKind }) {
  const stroke = {
    fill: "none",
    stroke: "#1E2B24",
    strokeWidth: 3,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (kind === "cello") {
    return (
      <>
        <ellipse cx="32" cy="46" rx="14" ry="14" fill="#F3EEE2" stroke="#1E2B24" strokeWidth="3" />
        <ellipse cx="32" cy="28" rx="9" ry="9" fill="#F3EEE2" stroke="#1E2B24" strokeWidth="3" />
        <path d="M32 19V5" {...stroke} />
        <path d="M32 40v14" {...stroke} stroke="#7B5CD6" />
        <path d="M32 54v6" {...stroke} />
      </>
    );
  }
  if (kind === "marble") {
    return (
      <>
        <circle cx="32" cy="32" r="22" fill="#3C8DF0" stroke="#1E2B24" strokeWidth="3" />
        <path d="M20 26c3-6 8-9 14-9" {...stroke} stroke="#FFFDF8" />
      </>
    );
  }
  return (
    <path
      d="M40 14 20 36a8 8 0 0 0 11 11l22-24a12 12 0 0 0-17-17L14 31"
      {...stroke}
      stroke="#E0A100"
    />
  );
}

/**
 * Stand-in doodle. These are plain placeholders that mark where Antonia's
 * scanned stickers will go. They are not her drawings.
 */
export function Sticker({
  kind,
  showLabel = true,
}: {
  kind: StickerKind;
  showLabel?: boolean;
}) {
  return (
    <figure className="inline-flex w-24 flex-col items-center gap-1 text-center">
      <svg
        viewBox="0 0 64 64"
        role="img"
        aria-label={`Placeholder sticker: ${names[kind]}`}
        className="size-16 rounded-full border-2 border-dashed border-line bg-paper p-1"
      >
        <Doodle kind={kind} />
      </svg>
      {showLabel ? (
        <figcaption className="text-xs leading-tight font-semibold text-muted-foreground">
          {names[kind]} (placeholder)
        </figcaption>
      ) : null}
    </figure>
  );
}

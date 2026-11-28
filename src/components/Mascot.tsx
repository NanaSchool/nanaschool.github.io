import { cn } from "@/lib/utils";

const sources = {
  sticker: {
    webp: "/mascot/antonia-cat.webp",
    png: "/mascot/antonia-cat.png",
    width: 800,
    height: 707,
  },
  mark: {
    webp: "/mascot/antonia-cat-mark.webp",
    png: "/mascot/antonia-cat-mark.png",
    width: 800,
    height: 703,
  },
  tinker: {
    webp: "/mascot/variants/tinker-goggles.webp",
    png: "/mascot/variants/tinker-goggles.png",
    width: 800,
    height: 730,
  },
} as const;

const sizeClass = {
  sm: "size-16",
  md: "size-10",
  lg: "size-28 sm:size-36",
  hero: "h-36 w-36 sm:h-44 sm:w-44 md:h-56 md:w-56",
} as const;

export type MascotProps = {
  /** Accessible name, from the i18n `mascot.alt` key. */
  alt: string;
  variant?: keyof typeof sources;
  size?: keyof typeof sizeClass;
  className?: string;
};

export function Mascot({
  alt,
  variant = "sticker",
  size = "md",
  className,
}: MascotProps) {
  const src = sources[variant];
  return (
    <picture>
      <source type="image/webp" srcSet={src.webp} />
      <img
        src={src.png}
        alt={alt}
        width={src.width}
        height={src.height}
        decoding="async"
        className={cn("object-contain", sizeClass[size], className)}
      />
    </picture>
  );
}

import { CheckIcon } from "lucide-react";

/** Leaf badge for a rubric criterion reached. White text is bold 17px. */
export function Stamp({ children }: { children: string }) {
  return (
    <span className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-leaf-edge bg-leaf px-4 py-1 text-[17px] leading-tight font-extrabold text-white">
      <CheckIcon className="size-5 shrink-0" aria-hidden />
      {children}
    </span>
  );
}

import { cn } from "cn";
import { useLocation } from "react-router";
import { audienceForPath, useLang } from "@/lib/i18n";

export type ChipStatus =
  | "Idea"
  | "Drafted"
  | "Approved"
  | "Printed"
  | "In progress"
  | "Reviewed"
  | "Mastered"
  // Pack and look-ahead states reuse the same pill.
  | "Ready"
  | "Draft"
  | "Missing"
  | "Not started"
  | "Ready to print"
  | "Waiting on review"
  | "Needs you";

const tone: Record<ChipStatus, string> = {
  Idea: "border-line bg-paper",
  Drafted: "border-sky bg-sky/15",
  Approved: "border-leaf bg-leaf/15",
  Printed: "border-leaf bg-leaf/25",
  "In progress": "border-sky bg-sky/15",
  Reviewed: "border-leaf bg-leaf/15",
  Mastered: "border-sun bg-sun/50",
  Ready: "border-leaf bg-leaf/15",
  Draft: "border-line bg-paper",
  Missing: "border-coral bg-coral/15",
  "Not started": "border-line bg-paper",
  "Ready to print": "border-leaf bg-leaf/15",
  "Waiting on review": "border-mustard bg-mustard/20",
  "Needs you": "border-coral bg-coral/20",
};

export function Chip({
  status,
  className,
  children,
}: {
  status: ChipStatus;
  className?: string;
  children?: string;
}) {
  const { t } = useLang(audienceForPath(useLocation().pathname));
  return (
    <span
      data-status={status}
      className={cn(
        "inline-flex h-7 w-fit shrink-0 items-center rounded-full border-2 px-3 text-sm font-bold whitespace-nowrap text-ink",
        tone[status],
        className,
      )}
    >
      {children ?? t(`chip.${status}`)}
    </span>
  );
}

import { CheckIcon } from "lucide-react";
import { cn } from "cn";

/**
 * Progress dots for the steps inside one session. Each dot is a number, a
 * check once done. Pass onSelect to make the dots tappable.
 */
export function Stepper({
  steps,
  current,
  done,
  onSelect,
}: {
  steps: readonly string[];
  current: number;
  done: readonly boolean[];
  onSelect?: (index: number) => void;
}) {
  return (
    <ol aria-label="Steps in this session" className="flex flex-wrap gap-3">
      {steps.map((label, index) => {
        const finished = done[index] ?? false;
        const active = index === current;
        const dot = (
          <span
            className={cn(
              "flex size-9 items-center justify-center rounded-full border-2 text-sm font-extrabold",
              finished
                ? "border-leaf bg-leaf text-white"
                : active
                  ? "border-ink bg-paper"
                  : "border-line bg-paper",
            )}
          >
            {finished ? <CheckIcon className="size-5" aria-hidden /> : index + 1}
          </span>
        );
        const text = (
          <span className="text-sm font-semibold">
            {label}
            <span className="sr-only">
              {finished ? " (done)" : active ? " (current step)" : ""}
            </span>
          </span>
        );
        return (
          <li key={label}>
            {onSelect ? (
              <button
                type="button"
                onClick={() => onSelect(index)}
                aria-current={active ? "step" : undefined}
                className="flex min-h-11 items-center gap-2 rounded-full pr-3 outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
              >
                {dot}
                {text}
              </button>
            ) : (
              <span
                aria-current={active ? "step" : undefined}
                className="flex min-h-11 items-center gap-2"
              >
                {dot}
                {text}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

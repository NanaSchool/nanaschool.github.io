import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { Seo } from "@/components/Seo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { demoMeta } from "@/content/demo/meta";
import { planItems, weekdays } from "@/content/demo/planner";
import { usePlanState } from "@/lib/plan-state";
import {
  ratingLabel,
  useFeedback,
  type FeedbackFrom,
  type FeedbackRating,
} from "@/lib/feedback-state";

export function ReviewPage() {
  const { add } = useFeedback();
  const { records } = usePlanState();
  const submittedDays = weekdays.filter((day) =>
    planItems.some(
      (item) =>
        (records[item.id]?.day ?? item.day) === day.id &&
        records[item.id]?.submitted,
    ),
  );
  const [from, setFrom] = useState<FeedbackFrom>("Parent");
  const [rating, setRating] = useState<FeedbackRating>(2);
  const [text, setText] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const comment = text.trim();
    if (!comment) {
      setNotice("Write a short comment before saving.");
      return;
    }
    add({ from, text: comment, rating });
    setText("");
    setNotice("Saved in this browser. It now shows on the student Today page.");
  }

  return (
    <>
      <Seo title={demoMeta.review.title} description={demoMeta.review.description} />
      <header className="max-w-3xl">
        <p className="text-sm font-semibold tracking-[0.16em] text-warm uppercase">
          Parent or tutor
        </p>
        <h1 className="mt-3">Review a page</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          This is a sample page Student turned in. Add a comment and a rating.
          Nothing is uploaded.
        </p>
      </header>

      <section aria-labelledby="submitted-heading" className="mt-8 max-w-xl">
        <h2 id="submitted-heading" className="text-2xl">
          Submitted pages
        </h2>
        {submittedDays.length === 0 ? (
          <p className="mt-3 text-muted-foreground">
            No page has been submitted yet. Student can submit one from Today.
            The photo itself is not stored.
          </p>
        ) : (
          <ul className="mt-3 space-y-2">
            {submittedDays.map((day) => (
              <li key={day.id} className="flex items-center gap-2">
                <Badge>Submitted</Badge>
                <span>{day.label} page from Student</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <figure className="mt-8 max-w-xl rounded-2xl bg-card p-4 ring-1 ring-foreground/10">
        <WorksheetArt />
        <figcaption className="mt-3 text-sm text-muted-foreground">
          Placeholder drawing of a handwritten worksheet. Not a photo.
        </figcaption>
      </figure>

      <form className="mt-8 max-w-xl space-y-5" onSubmit={onSubmit}>
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">Who is writing</legend>
          <div className="flex gap-4">
            {(["Parent", "Tutor"] as const).map((role) => (
              <label key={role} className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="from"
                  value={role}
                  checked={from === role}
                  onChange={() => setFrom(role)}
                />
                {role}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">Rating, 1 to 3</legend>
          <div className="flex flex-wrap gap-2">
            {([1, 2, 3] as const).map((value) => (
              <Button
                key={value}
                type="button"
                variant={rating === value ? "default" : "outline"}
                aria-pressed={rating === value}
                onClick={() => setRating(value)}
              >
                {"★".repeat(value)}
                {"☆".repeat(3 - value)} {ratingLabel[value]}
              </Button>
            ))}
          </div>
        </fieldset>

        <div className="space-y-2">
          <Label htmlFor="review-comment">Comment</Label>
          <Textarea
            id="review-comment"
            value={text}
            rows={4}
            onChange={(event) => setText(event.target.value)}
          />
        </div>
        <Button type="submit">Save feedback</Button>
        <p role="status" aria-live="polite" className="text-sm text-warm">
          {notice ?? (
            <>
              Saved notes appear on{" "}
              <Link to="/demo/today" className="underline underline-offset-4">
                Today
              </Link>
              .
            </>
          )}
        </p>
      </form>
    </>
  );
}

function WorksheetArt() {
  return (
    <svg
      viewBox="0 0 640 420"
      role="img"
      aria-label="A lined page with a short handwritten sentence and a small sum."
      className="h-auto w-full rounded-xl bg-[#fffdf8]"
    >
      <rect x="24" y="16" width="592" height="388" rx="16" fill="#fffdf8" stroke="#ddd4c4" />
      {Array.from({ length: 8 }, (_, index) => (
        <line
          key={index}
          x1="64"
          x2="576"
          y1={72 + index * 40}
          y2={72 + index * 40}
          stroke="#e4d3c4"
          strokeWidth="1"
        />
      ))}
      <path
        d="M78 96c18-10 24 8 40-2s22 6 36-4 28 2 44-6"
        fill="none"
        stroke="#1e4636"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M86 136c22-6 30 8 48 0s24 4 40-6 26 6 48-2 20 8 36 0"
        fill="none"
        stroke="#1e4636"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M90 214h28M132 200v28M148 214h26"
        fill="none"
        stroke="#8a3e22"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <text x="64" y="52" fill="#8a3e22" fontSize="14" fontFamily="sans-serif">
        Sample page
      </text>
    </svg>
  );
}

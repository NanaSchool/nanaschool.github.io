import { CheckIcon, ClipboardIcon, FlameIcon } from "lucide-react";
import { useState } from "react";
import { Seo } from "@/components/Seo";
import { Chip } from "@/components/kit/Chip";
import { Stepper } from "@/components/kit/Stepper";
import { Sticker } from "@/components/kit/Sticker";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { courseArc } from "@/content/demo/tinker";
import { courseActions, useCourse } from "@/lib/course-state";

const unit = courseArc.find((u) => u.id === "u2")!;
const session = unit.sessions.find((s) => s.id === "u2-s2")!;
const STREAK_DAYS = 7;

export function TodayPage() {
  const { today, reviews } = useCourse();
  const confirmedReviews = Object.values(reviews).filter((r) => r.confirmed);
  const celebrated = confirmedReviews.some((r) => r.celebrate);
  const mentorNote = confirmedReviews.find((r) => r.note.trim())?.note;
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const [copied, setCopied] = useState(false);

  const page = session.pages[current];
  const codes = session.pages.map((p) => p.code).join(", ");
  const message = `${codes} done. My photo is attached.`;

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <Seo
        title="Today — NanaSchool"
        description="Antonia's one next task, the page to open, and how to send a photo in Telegram. Sample data only."
      />
      <div className="flex flex-col gap-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-extrabold tracking-wide text-warm uppercase">
              Antonia · Tinker Lab
            </p>
            <h1>Today</h1>
          </div>
          <div
            className="flex items-center gap-3 rounded-full border-2 border-line bg-sand py-1 pr-4 pl-2"
            aria-label={`Maker-day streak: ${today.streak} days`}
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-sun text-ink">
              <FlameIcon className="size-5" aria-hidden />
            </span>
            <span className="font-extrabold">
              {today.streak}-day maker streak
            </span>
            <span className="hidden gap-1 sm:flex" aria-hidden>
              {Array.from({ length: STREAK_DAYS }, (_, i) => (
                <span
                  key={i}
                  className={`size-3 rounded-full border-2 ${
                    i < today.streak ? "border-ink/30 bg-sun" : "border-line bg-paper"
                  }`}
                />
              ))}
            </span>
          </div>
        </header>

        {celebrated || mentorNote ? (
          <section
            aria-label="From Mauro"
            className={`pop-in flex flex-col gap-2 rounded-[20px] border-2 p-6 ${
              celebrated ? "border-ink/20 bg-sun" : "border-line bg-sand"
            }`}
          >
            <h2>{celebrated ? "Mauro flagged Session 1 for a celebration!" : "From Mauro"}</h2>
            {mentorNote ? <p className="font-semibold">{mentorNote}</p> : null}
          </section>
        ) : null}

        {today.received ? (
          <section
            role="status"
            aria-label="Photo received"
            className="pop-in flex flex-col gap-3 rounded-[20px] border-2 border-ink/20 bg-sun p-6"
          >
            <h2>Photo received. Nice work!</h2>
            <p className="font-semibold">
              That is {today.streak} maker days in a row. Mauro will look at
              your page soon.
            </p>
            <div className="flex flex-wrap gap-3">
              <Sticker kind="marble" />
              <Sticker kind="cello" />
              <Sticker kind="paperclip" />
            </div>
            <p className="text-sm">
              These stickers are stand-ins. Antonia's own scanned stickers will
              go here.
            </p>
          </section>
        ) : null}

        <Card area="tinker">
          <div className="flex flex-col gap-4 px-6">
            <div className="flex flex-wrap items-center gap-3">
              <Chip status="Not started" />
              <span className="text-sm font-semibold text-muted-foreground">
                Unit 2 · {unit.title} · Session {session.number} · about{" "}
                {session.minutes} minutes
              </span>
            </div>
            <h2>{session.title}</h2>
            <p className="text-lg">{session.goal}</p>
            <Stepper
              steps={session.pages.map((p) => p.title)}
              current={current}
              done={today.stepsDone}
              onSelect={(index) => {
                setCurrent(index);
                setOpen(true);
              }}
            />
            <div>
              <Button
                type="button"
                size="lg"
                aria-expanded={open}
                onClick={() => setOpen((value) => !value)}
              >
                {open ? "Close today's page" : "Open today's page"}
              </Button>
            </div>

            {open ? (
              <article
                aria-label={`Page ${page.code}`}
                className="flex flex-col gap-3 rounded-xl border-2 border-line bg-paper p-5"
              >
                <p className="page-code text-muted-foreground">{page.code}</p>
                <h3>{page.title}</h3>
                <ol className="list-decimal space-y-2 pl-6">
                  {page.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ol>
                <div className="rule-lines h-28 rounded-lg" aria-hidden />
                <p className="text-sm text-muted-foreground">
                  Write on the printed page. Put {page.code} at the top so the
                  photo can be matched.
                </p>
                <div>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() =>
                      courseActions.setStepDone(current, !today.stepsDone[current])
                    }
                  >
                    {today.stepsDone[current] ? (
                      <>
                        <CheckIcon aria-hidden /> Done. Undo
                      </>
                    ) : (
                      "Mark this step done"
                    )}
                  </Button>
                </div>
              </article>
            ) : null}
          </div>
        </Card>

        <Card tone="paper">
          <div className="flex flex-col gap-3 px-6">
            <h2>I'm done: photo in Telegram</h2>
            <ol className="list-decimal space-y-1 pl-6">
              <li>Take a photo of your finished page. Keep the page code in view.</li>
              <li>Open the family Telegram chat.</li>
              <li>Send the photo with this message:</li>
            </ol>
            <p className="page-code rounded-lg border-2 border-line bg-sand p-3">
              {message}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button type="button" variant="secondary" onClick={copyMessage}>
                <ClipboardIcon aria-hidden /> Copy the message
              </Button>
              <span role="status" className="text-sm font-semibold">
                {copied ? "Copied." : ""}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              This page does not take photos and does not talk to Telegram. It
              only tells you what to send.
            </p>
          </div>
        </Card>

        <Card tone="paper" size="sm">
          <div className="flex flex-col gap-2 px-4">
            <p className="text-sm font-extrabold tracking-wide text-warm uppercase">
              Sample only
            </p>
            <p className="text-sm">
              In real use Mauro or the bot marks a photo as received. Here you
              can pretend it just arrived.
            </p>
            <div>
              <Button
                type="button"
                variant="secondary"
                disabled={today.received}
                onClick={courseActions.markPhotoReceived}
              >
                {today.received ? "Photo marked received" : "Mark a sample photo received"}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}

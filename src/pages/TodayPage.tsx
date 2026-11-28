import { CheckIcon, ClipboardIcon, FlameIcon } from "lucide-react";
import { useState } from "react";
import { ExampleDataBadge } from "@/components/ExampleDataBadge";
import { Seo } from "@/components/Seo";
import { Chip } from "@/components/kit/Chip";
import { Stepper } from "@/components/kit/Stepper";
import { Sticker } from "@/components/kit/Sticker";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { courseArc } from "@/content/demo/tinker";
import { courseActions, useCourse } from "@/lib/course-state";
import { useLang } from "@/lib/i18n";

// Today's task: session 2 of Tinker Lab unit 1. Session 1 is done.
const unit = courseArc.find((u) => u.id === "tl-7-u1")!;
const session = unit.sessions.find((s) => s.id === "tl-7-u1-s2")!;
const STREAK_DAYS = 7;

export function TodayPage() {
  const { t } = useLang("learner");
  const { today, reviews } = useCourse();
  const confirmedReviews = Object.values(reviews).filter((r) => r.confirmed);
  const celebrated = confirmedReviews.some((r) => r.celebrate);
  const mentorNote = confirmedReviews.find((r) => r.note.trim())?.note;
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const [copied, setCopied] = useState(false);

  const page = session.pages[current];
  const codes = session.pages.map((p) => p.code).join(", ");
  const message = t("today.message", { codes });
  const streak = String(today.streak);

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
      <Seo title={t("today.title")} description={t("today.description")} />
      <div className="flex flex-col gap-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-extrabold tracking-wide text-warm uppercase">
              Antonia · Tinker Lab
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <h1>{t("today.h1")}</h1>
              <ExampleDataBadge audience="learner" />
            </div>
          </div>
          <div
            className="flex items-center gap-3 rounded-full border-2 border-line bg-sand py-1 pr-4 pl-2"
            aria-label={t("today.streakLabel", { n: streak })}
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-sun text-ink">
              <FlameIcon className="size-5" aria-hidden />
            </span>
            <span className="font-extrabold">{t("today.streak", { n: streak })}</span>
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
            aria-label={t("today.fromMauro")}
            className={`pop-in flex flex-col gap-2 rounded-[20px] border-2 p-6 ${
              celebrated ? "border-ink/20 bg-sun" : "border-line bg-sand"
            }`}
          >
            <h2>{celebrated ? t("today.celebrate") : t("today.fromMauro")}</h2>
            {mentorNote ? <p className="font-semibold">{mentorNote}</p> : null}
          </section>
        ) : null}

        {today.received ? (
          <section
            role="status"
            aria-label={t("today.receivedLabel")}
            className="pop-in flex flex-col gap-3 rounded-[20px] border-2 border-ink/20 bg-sun p-6"
          >
            <h2>{t("today.receivedH")}</h2>
            <p className="font-semibold">{t("today.receivedBody", { n: streak })}</p>
            <div className="flex flex-wrap gap-3">
              <Sticker kind="marble" />
              <Sticker kind="cello" />
              <Sticker kind="paperclip" />
            </div>
            <p className="text-sm">{t("today.stickersNote")}</p>
          </section>
        ) : null}

        <Card area="tinker">
          <div className="flex flex-col gap-4 px-6">
            <div className="flex flex-wrap items-center gap-3">
              <Chip status="Not started" />
              <span className="text-sm font-semibold text-muted-foreground">
                {t("today.sessionLine", {
                  unit: "1",
                  title: unit.title,
                  n: String(session.number),
                  min: String(session.minutes),
                })}
              </span>
            </div>
            <h2>{session.title}</h2>
            <p className="text-lg">{session.goal}</p>
            <Stepper
              steps={session.pages.map((p) => p.title)}
              current={current}
              done={today.activitiesDone}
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
                {open ? t("today.close") : t("today.open")}
              </Button>
            </div>

            {open ? (
              <article
                aria-label={t("today.pageLabel", { code: page.code })}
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
                  {t("today.writeNote", { code: page.code })}
                </p>
                <div>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() =>
                      courseActions.setActivityDone(current, !today.activitiesDone[current])
                    }
                  >
                    {today.activitiesDone[current] ? (
                      <>
                        <CheckIcon aria-hidden /> {t("today.undo")}
                      </>
                    ) : (
                      t("today.markDone")
                    )}
                  </Button>
                </div>
              </article>
            ) : null}
          </div>
        </Card>

        <Card tone="paper">
          <div className="flex flex-col gap-3 px-6">
            <h2>{t("today.doneH")}</h2>
            <ol className="list-decimal space-y-1 pl-6">
              <li>{t("today.send1")}</li>
              <li>{t("today.send2")}</li>
              <li>{t("today.send3")}</li>
            </ol>
            <p className="page-code rounded-lg border-2 border-line bg-sand p-3">
              {message}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button type="button" variant="secondary" onClick={copyMessage}>
                <ClipboardIcon aria-hidden /> {t("today.copy")}
              </Button>
              <span role="status" className="text-sm font-semibold">
                {copied ? t("today.copied") : ""}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{t("today.noTelegram")}</p>
          </div>
        </Card>

        <Card tone="paper" size="sm">
          <div className="flex flex-col gap-2 px-4">
            <p className="text-sm font-extrabold tracking-wide text-warm uppercase">
              {t("today.sampleH")}
            </p>
            <p className="text-sm">{t("today.sampleBody")}</p>
            <div>
              <Button
                type="button"
                variant="secondary"
                disabled={today.received}
                onClick={courseActions.markPhotoReceived}
              >
                {today.received ? t("today.markedReceived") : t("today.markReceived")}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}

import { PrinterIcon } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { mentorGuides } from "@/content/demo/tinker";
import { courseActions, useCourse } from "@/lib/course-state";
import { useLang, type Lang, type MessageKey } from "@/lib/i18n";
import { findUnit } from "@/lib/unit-helpers";
import { UnitEmpty } from "@/components/UnitEmpty";

type Paper = "letter" | "a4";
type Width = "desktop" | "tablet" | "phone";

const widths: Record<Width, { max: string }> = {
  desktop: { max: "100%" },
  tablet: { max: "768px" },
  phone: { max: "390px" },
};

const selectClass =
  "h-11 rounded-lg border-2 border-line bg-sand px-2 text-sm font-bold outline-none focus-visible:ring-4 focus-visible:ring-ring/40";

export function GuidesPage() {
  const { id } = useParams();
  const unit = findUnit(id);
  const state = useCourse();
  const { t } = useLang("mentor");
  const [paper, setPaper] = useState<Paper>("letter");
  const [width, setWidth] = useState<Width>("desktop");
  // Language of the printed student guide. Only English exists in v1.
  const [guideLang, setGuideLang] = useState<Lang>("en");
  // Mentor-guide edits stay on this page in v1.
  const guide = unit ? mentorGuides[unit.id] : undefined;
  const [bigIdea, setBigIdea] = useState<string>(guide?.bigIdea ?? "");
  const [notes, setNotes] = useState<Record<string, string>>(() =>
    Object.fromEntries((guide?.notes ?? []).map((n) => [n.sessionId, n.text])),
  );

  if (!unit || !guide) return <UnitEmpty kind="empty.guides" unitId={id} />;
  const pages = unit.sessions.flatMap((s) => s.pages);
  const status = state.unitStatus[unit.id] ?? unit.status;
  const base = `/mentor/units/${unit.id}`;
  // Section headings are chrome; the lines under them are the guide as authored.
  const guideSections: ReadonlyArray<readonly [MessageKey, readonly string[]]> = [
    ["guides.s.prep", guide.prep],
    ["guides.s.minutesPlan", guide.minutesPlan],
    ["guides.s.questions", guide.questions],
    ["guides.s.stuck", guide.stuckPoints],
    ["guides.s.dontGiveAway", guide.dontGiveAway],
    ["guides.s.safety", guide.safety],
  ];

  function print() {
    if (status === "Approved") courseActions.setUnitStatus(unit!.id, "Printed");
    if (typeof window.print === "function") window.print();
  }

  return (
    <>
      <Seo
        title={t("guides.title", { title: unit.title })}
        description={t("guides.description")}
      />
      <style>{`@media print { @page { size: ${paper === "a4" ? "A4" : "letter"} portrait; margin: 0.5in; } }`}</style>
      <div className="flex flex-col gap-6">
        <header className="print-hide flex flex-col gap-3">
          <Button asChild variant="link" className="h-auto self-start px-0">
            <Link to={base}>{t("guides.back", { title: unit.title })}</Link>
          </Button>
          <h1>{t("guides.h1", { title: unit.title })}</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">{t("guides.intro")}</p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <section aria-labelledby="mentor-guide" className="print-hide flex flex-col gap-4">
            <h2 id="mentor-guide" className="text-xl">
              {t("guides.mentorH")}
            </h2>
            <Card tone="paper">
              <div className="flex flex-col gap-4 px-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="big-idea">{t("guides.bigIdea")}</label>
                  <Textarea
                    id="big-idea"
                    value={bigIdea}
                    onChange={(event) => setBigIdea(event.target.value)}
                  />
                </div>
                {guideSections.map(([key, lines]) => (
                  <div key={key}>
                    <h3 className="text-lg">{t(key)}</h3>
                    <ul className="mt-2 list-disc space-y-1 pl-6">
                      {lines.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                {unit.sessions.map((session) => (
                  <div key={session.id} className="flex flex-col gap-2">
                    <label htmlFor={`note-${session.id}`}>
                      {t("guides.sessionNote", { n: String(session.number) })}
                    </label>
                    <Textarea
                      id={`note-${session.id}`}
                      value={notes[session.id] ?? ""}
                      onChange={(event) =>
                        setNotes((prev) => ({
                          ...prev,
                          [session.id]: event.target.value,
                        }))
                      }
                    />
                  </div>
                ))}
                <p className="text-sm text-muted-foreground">{t("guides.editsNote")}</p>
              </div>
            </Card>
          </section>

          <section aria-labelledby="child-guide" className="flex flex-col gap-4">
            <h2 id="child-guide" className="print-hide text-xl">
              {t("guides.previewH")}
            </h2>
            <p className="print-hide rounded-lg border-2 border-line bg-sand px-3 py-2 text-sm">
              {t("banner.tinkerEnglish")}
            </p>
            <div className="print-hide flex flex-wrap items-end gap-4">
              <div className="flex flex-col gap-1">
                <label htmlFor="preview-language" className="text-sm">
                  {t("guides.language")}
                </label>
                <select
                  id="preview-language"
                  className={selectClass}
                  value={guideLang}
                  onChange={(event) => setGuideLang(event.target.value as Lang)}
                >
                  <option value="en">{t("lang.en")}</option>
                  <option value="es">{t("lang.es")}</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="preview-paper" className="text-sm">
                  {t("guides.paper")}
                </label>
                <select
                  id="preview-paper"
                  className={selectClass}
                  value={paper}
                  onChange={(event) => setPaper(event.target.value as Paper)}
                >
                  <option value="letter">{t("guides.paper.letter")}</option>
                  <option value="a4">{t("guides.paper.a4")}</option>
                </select>
              </div>
              <fieldset className="flex flex-col gap-1">
                <legend className="text-sm">{t("guides.width")}</legend>
                <div className="flex gap-1">
                  {(Object.keys(widths) as Width[]).map((key) => (
                    <Button
                      key={key}
                      type="button"
                      size="sm"
                      variant="secondary"
                      aria-pressed={width === key}
                      className={width === key ? "border-ink" : undefined}
                      onClick={() => setWidth(key)}
                    >
                      {t(`guides.width.${key}`)}
                    </Button>
                  ))}
                </div>
              </fieldset>
            </div>
            {guideLang === "es" ? (
              <p className="print-hide rounded-lg border-2 border-line bg-sand px-3 py-2 text-sm">
                {t("guides.spanishLater")}
              </p>
            ) : null}

            <div
              className="print-area mx-auto flex w-full flex-col gap-4 rounded-xl border-2 border-line bg-sand p-3"
              style={{ maxWidth: widths[width].max }}
            >
              {pages.map((page) => (
                <article
                  key={page.code}
                  aria-label={t("guides.pageLabel", { code: page.code })}
                  className="print-page flex flex-col gap-3 border-2 border-line bg-white p-6"
                  style={{ aspectRatio: paper === "a4" ? "210 / 297" : "8.5 / 11" }}
                >
                  <p className="page-code flex justify-between text-muted-foreground">
                    <span>{page.code}</span>
                    <span>Tinker Lab</span>
                  </p>
                  <h3>{page.title}</h3>
                  <ol className="list-decimal space-y-2 pl-6">
                    {page.lines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ol>
                  <div className="rule-lines mt-auto h-28" aria-hidden />
                </article>
              ))}
            </div>

            <div className="print-hide flex flex-col gap-2">
              <div>
                <Button type="button" onClick={print}>
                  <PrinterIcon aria-hidden /> {t("guides.print")}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                {t("guides.pdfHint")}{" "}
                {status === "Approved"
                  ? t("guides.printMarks")
                  : status === "Printed"
                    ? t("guides.alreadyPrinted")
                    : t("guides.approveFirst")}
              </p>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

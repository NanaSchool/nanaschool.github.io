import { Link, useSearchParams } from "react-router";
import { Seo } from "@/components/Seo";
import { Chip, type ChipStatus } from "@/components/kit/Chip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  lookAheadItems,
  type LookAheadHorizon,
  type LookAheadItem,
} from "@/content/demo/tinker";
import { packStates, useCourse, type CourseState } from "@/lib/course-state";
import { useLang } from "@/lib/i18n";

const horizons: readonly LookAheadHorizon[] = [
  "This week",
  "Next week",
  "Later this term",
];

function statusOf(state: CourseState, item: LookAheadItem): ChipStatus {
  if (item.follows === "review") {
    return state.reviews["rv-tl-7-u1-s1"]?.confirmed ? "Reviewed" : "Waiting on review";
  }
  if (item.follows === "unit-pack") {
    if (state.unitStatus["tl-7-u1"] === "Printed") return "Printed";
    return packStates(state, "tl-7-u1").allReady ? "Ready to print" : "In progress";
  }
  return item.status;
}

export function LookAheadPage() {
  const state = useCourse();
  const { lang, t } = useLang("mentor");
  const [params, setParams] = useSearchParams();
  const view = params.get("view") === "nana" ? "nana" : "mentor";

  const items = lookAheadItems
    .filter((item) => view === "mentor" || item.forNana)
    .map((item) => ({ item, status: statusOf(state, item) }));

  const count = (s: ChipStatus) => items.filter((i) => i.status === s).length;
  const next =
    view === "mentor"
      ? items.find((i) => i.status === "Waiting on review" || i.status === "Ready to print")
      : items.find((i) => i.status === "Needs you");

  return (
    <>
      <Seo title={t("look.title")} description={t("look.description")} />
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-3">
          <p className="text-sm font-extrabold tracking-wide text-warm uppercase">
            {t("look.eyebrow")}
          </p>
          <h1>{view === "mentor" ? t("look.h1.mentor") : t("look.h1.nana")}</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            {view === "mentor" ? t("look.intro.mentor") : t("look.intro.nana")}
          </p>
          <div role="group" aria-label={t("look.view")} className="flex gap-2">
            {(["mentor", "nana"] as const).map((key) => (
              <Button
                key={key}
                type="button"
                variant="secondary"
                size="sm"
                aria-pressed={view === key}
                className={view === key ? "border-ink" : undefined}
                onClick={() => setParams(key === "nana" ? { view: "nana" } : {})}
              >
                {t(key === "mentor" ? "look.view.mentor" : "look.view.nana")}
              </Button>
            ))}
          </div>
        </header>

        {view === "mentor" ? (
          <ul className="flex flex-wrap gap-3" aria-label={t("look.counts")}>
            {(["Ready to print", "In progress", "Waiting on review"] as const).map((s) => (
              <li key={s} className="flex items-center gap-2">
                <Chip status={s} />
                <span className="font-extrabold">{count(s)}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {next ? (
          <div className="flex flex-col gap-2">
            <p className="font-bold">
              {t(view === "mentor" ? "look.next.mentor" : "look.next.nana")}
              {next.item.title[lang]}
            </p>
            <div>
              <Button asChild size="lg">
                <Link to={view === "nana" ? "/today" : next.item.to}>
                  {t(view === "nana" ? "look.cta.nana" : "look.cta.mentor")}
                </Link>
              </Button>
            </div>
          </div>
        ) : null}

        {horizons.map((horizon) => {
          const inHorizon = items.filter((i) => i.item.horizon === horizon);
          if (inHorizon.length === 0) return null;
          return (
            <section
              key={horizon}
              aria-labelledby={`h-${horizon}`}
              className="flex flex-col gap-4"
            >
              <h2 id={`h-${horizon}`} className="text-xl">
                {t(`horizon.${horizon}`)}
              </h2>
              <ul className="flex flex-col gap-6">
                {inHorizon.map(({ item, status }) => (
                  <li key={item.id}>
                    <Card
                      tone="paper"
                      size="sm"
                      area={status === "Needs you" ? "nana" : undefined}
                    >
                      <div className="flex flex-col gap-2 px-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <h3 className="text-lg">{item.title[lang]}</h3>
                          <Chip status={status} />
                        </div>
                        <p className="text-muted-foreground">{item.detail[lang]}</p>
                        {view === "mentor" ? (
                          <p>
                            <Link
                              to={item.to}
                              className="inline-flex min-h-11 items-center font-bold text-sky underline"
                            >
                              {t("look.open")}
                              <span className="sr-only"> {item.title[lang]}</span>
                            </Link>
                          </p>
                        ) : null}
                      </div>
                    </Card>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}

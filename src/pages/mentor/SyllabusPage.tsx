import { ArrowDownIcon, ArrowUpIcon, GripVerticalIcon } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router";
import { DbaChips } from "@/components/DbaChips";
import { ExampleDataBadge } from "@/components/ExampleDataBadge";
import { Seo } from "@/components/Seo";
import { Chip, type ChipStatus } from "@/components/kit/Chip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getSubject, type Unit } from "@/content/demo/grade7";
import { courseArc, tinkerSubjectId } from "@/content/demo/tinker";
import { courseActions, useCourse } from "@/lib/course-state";
import { useLang } from "@/lib/i18n";
import { areaOf } from "@/lib/subject-area";
import { NotFoundPage } from "@/pages/NotFoundPage";

type Row = {
  id: string;
  title: string;
  summary?: string;
  weeks?: number;
  status: ChipStatus;
  sessionCount: number;
  data: Unit;
};

/**
 * The Plan de curso of one subject's course. Tinker Lab keeps its order and
 * approval in saved state, so only it can be reordered. Others are read-only.
 */
export function SyllabusPage({ subjectId }: { subjectId?: string }) {
  const params = useParams();
  const id = subjectId ?? params.subjectId;
  const subject = id ? getSubject(id) : undefined;
  const { lang, t } = useLang("mentor");
  const state = useCourse();
  const [dragFrom, setDragFrom] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);
  const [announce, setAnnounce] = useState("");

  const course = subject?.courses[0];
  if (!subject || !course) return <NotFoundPage />;

  const reorderable = subject.id === tinkerSubjectId;
  const area = areaOf(subject.id);
  const rows: Row[] = reorderable
    ? state.unitOrder.flatMap((unitId) => {
        const unit = courseArc.find((u) => u.id === unitId);
        const data = course.units.find((u) => u.id === unitId);
        if (!unit || !data) return [];
        return [
          {
            id: unit.id,
            title: unit.title,
            summary: unit.summary,
            weeks: unit.weeks,
            status: state.unitStatus[unit.id] ?? unit.status,
            sessionCount: unit.sessions.length,
            data,
          },
        ];
      })
    : course.units.map((unit) => ({
        id: unit.id,
        title: unit.title,
        status: unit.status,
        sessionCount: unit.sessions.length,
        data: unit,
      }));

  function move(from: number, to: number) {
    if (to < 0 || to >= rows.length) return;
    courseActions.moveUnit(from, to);
    setAnnounce(t("syllabus.moved", { title: rows[from].title, n: String(to + 1) }));
  }

  return (
    <>
      <Seo title={t("syllabus.title")} description={t("syllabus.description")} />
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-3">
          <Button asChild variant="link" className="h-auto self-start px-0">
            <Link to="/mentor/materias">{t("syllabus.all")}</Link>
          </Button>
          <p className="text-sm font-extrabold tracking-wide text-warm uppercase">
            {subject.friendlyName ?? subject.name[lang]}
          </p>
          <h1>{t("syllabus.h1")}</h1>
          <p className="text-lg font-bold">{course.title}</p>
          <p className="max-w-2xl text-lg text-muted-foreground">
            {t("syllabus.intro", { count: String(rows.length) })}{" "}
            {reorderable ? t("syllabus.reorderHint") : null}
          </p>
        </header>
        <ExampleDataBadge callout />

        {reorderable ? (
          <div className="flex flex-wrap items-center gap-4">
            <Button
              type="button"
              size="lg"
              disabled={state.arcApproved}
              onClick={courseActions.approveArc}
            >
              {state.arcApproved ? t("syllabus.approved") : t("syllabus.approve")}
            </Button>
            <p role="status" className="text-sm font-semibold">
              {state.arcApproved ? t("syllabus.approvedNote") : t("syllabus.notApproved")}
            </p>
          </div>
        ) : (
          <p className="rounded-xl border-2 border-line bg-sand px-4 py-3 font-bold">
            {t("syllabus.readonly")}
          </p>
        )}

        <p className="sr-only" role="status" aria-live="polite">
          {announce}
        </p>

        <ol className="flex flex-col gap-4" aria-label={t("syllabus.h1")}>
          {rows.map((unit, index) => (
            <li
              key={unit.id}
              draggable={reorderable}
              onDragStart={(event) => {
                if (!reorderable) return;
                setDragFrom(index);
                event.dataTransfer.effectAllowed = "move";
              }}
              onDragOver={(event) => {
                if (!reorderable) return;
                event.preventDefault();
                setOverIndex(index);
              }}
              onDrop={(event) => {
                if (!reorderable) return;
                event.preventDefault();
                if (dragFrom !== null) move(dragFrom, index);
                setDragFrom(null);
                setOverIndex(null);
              }}
              onDragEnd={() => {
                setDragFrom(null);
                setOverIndex(null);
              }}
              className={overIndex === index && dragFrom !== null ? "opacity-60" : undefined}
            >
              <Card area={area} tone={unit.sessionCount ? "sand" : "paper"} size="sm">
                <div className="flex items-start gap-3 px-4">
                  {reorderable ? (
                    <GripVerticalIcon
                      className="mt-1 hidden size-6 shrink-0 cursor-grab text-muted-foreground sm:block"
                      aria-hidden
                    />
                  ) : null}
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-xl">
                        <span className="text-muted-foreground">
                          {t("syllabus.unitN", { n: String(index + 1) })}
                        </span>
                        {unit.title}
                      </h2>
                      <Chip status={unit.status} />
                      <DbaChips unit={unit.data} subject={subject} />
                    </div>
                    {unit.summary ? <p>{unit.summary}</p> : null}
                    <p className="text-sm font-bold text-muted-foreground">
                      {unit.weeks ? `${t("syllabus.weeks", { n: String(unit.weeks) })} · ` : ""}
                      {unit.sessionCount
                        ? t("syllabus.sessions", { count: String(unit.sessionCount) })
                        : t("syllabus.noSessions")}
                    </p>
                    <p>
                      <Link
                        to={`/mentor/units/${unit.id}`}
                        className="inline-flex min-h-11 items-center font-bold text-sky underline"
                      >
                        {t("syllabus.open", { title: unit.title })}
                      </Link>
                    </p>
                  </div>
                  {reorderable ? (
                    <div className="flex shrink-0 flex-col gap-1">
                      <Button
                        type="button"
                        variant="secondary"
                        size="icon-sm"
                        disabled={index === 0}
                        onClick={() => move(index, index - 1)}
                        aria-label={t("syllabus.earlier", { title: unit.title })}
                      >
                        <ArrowUpIcon aria-hidden />
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        size="icon-sm"
                        disabled={index === rows.length - 1}
                        onClick={() => move(index, index + 1)}
                        aria-label={t("syllabus.later", { title: unit.title })}
                      >
                        <ArrowDownIcon aria-hidden />
                      </Button>
                    </div>
                  ) : null}
                </div>
              </Card>
            </li>
          ))}
        </ol>
        {reorderable ? (
          <p className="text-sm text-muted-foreground">
            {t("syllabus.codeNote", { title: courseArc[0].title })}
          </p>
        ) : null}
      </div>
    </>
  );
}

import type { Subject, Unit } from "@/content/demo/grade7";
import { useLang } from "@/lib/i18n";

const chipClass =
  "inline-flex h-7 w-fit items-center rounded-full border-2 border-line bg-paper px-3 text-sm font-bold whitespace-nowrap text-ink";

/**
 * The DBA numbers of a unit, linking to the source document. "Sin DBA" when
 * the data has none; "Orientación MEN, no DBA" for subjects that follow MEN
 * guidance instead (Tinker Lab, Piano, Chelo). Units backed by the 2006
 * Estándares show that note and link to the document.
 */
export function DbaChips({ unit, subject }: { unit: Unit; subject: Subject }) {
  const { t } = useLang("mentor");
  if (!unit.dba) {
    const label =
      subject.source.type === "orientación" ? t("dba.guidance") : t("dba.none");
    const text = unit.dbaNote ? `${label} · ${unit.dbaNote}` : label;
    if (unit.dbaNoteUrl) {
      return (
        <a
          href={unit.dbaNoteUrl}
          target="_blank"
          rel="noreferrer"
          title={unit.dbaNote}
          className={`${chipClass} text-sky underline`}
        >
          {text}
        </a>
      );
    }
    return <span className={chipClass}>{text}</span>;
  }
  return (
    <a
      href={subject.source.url}
      target="_blank"
      rel="noreferrer"
      title={t("dba.open", { doc: subject.source.doc })}
      className={`${chipClass} text-sky underline`}
    >
      {t("dba.chip", { numbers: unit.dba.join(", ") })}
      <span className="sr-only"> ({t("dba.open", { doc: subject.source.doc })})</span>
    </a>
  );
}

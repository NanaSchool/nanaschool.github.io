import { Link } from "react-router";
import { Mascot } from "@/components/Mascot";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getUnit } from "@/content/demo/grade7";
import { useLang, type MessageKey } from "@/lib/i18n";
import { NotFoundPage } from "@/pages/NotFoundPage";

/** Guides, rubric and review exist only for the filled-out Tinker Lab unit. */
export function UnitEmpty({
  kind,
  unitId,
}: {
  kind: Extract<MessageKey, "empty.guides" | "empty.rubric" | "empty.review">;
  unitId: string | undefined;
}) {
  const { t } = useLang("mentor");
  const unit = unitId ? getUnit(unitId) : undefined;
  if (!unit) return <NotFoundPage />;
  return (
    <>
      <Seo title={t("materias.title")} description={t("materias.description")} />
      <div className="flex flex-col gap-4">
        <h1>{unit.title}</h1>
        <Card tone="paper">
          <div className="flex items-center gap-4 px-6">
            <Mascot alt={t("mascot.alt")} size="sm" className="shrink-0" />
            <p>{t(kind)}</p>
          </div>
        </Card>
        <div>
          <Button asChild variant="secondary">
            <Link to={`/mentor/units/${unit.id}`}>{t("empty.back")}</Link>
          </Button>
        </div>
      </div>
    </>
  );
}

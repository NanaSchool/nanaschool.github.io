import { Link } from "react-router";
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
          <p className="px-6">{t(kind)}</p>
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

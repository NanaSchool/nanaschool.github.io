import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { audienceForPath, useLang, type Audience } from "@/lib/i18n";
import { useLocation } from "react-router";

/**
 * "Datos de ejemplo" / "Example data". Add `callout` for the one-sentence
 * reminder that none of this is a real plan yet. Language follows the screen
 * unless `audience` says otherwise.
 */
export function ExampleDataBadge({
  callout = false,
  audience,
}: {
  callout?: boolean;
  audience?: Audience;
}) {
  const { pathname } = useLocation();
  const { t } = useLang(audience ?? audienceForPath(pathname));

  if (!callout) {
    return <Badge variant="outline">{t("example.badge")}</Badge>;
  }
  return (
    <Card size="sm">
      <p className="flex flex-wrap items-center gap-2 px-6 text-sm">
        <Badge variant="outline">{t("example.badge")}</Badge>
        <span>{t("example.callout")}</span>
      </p>
    </Card>
  );
}

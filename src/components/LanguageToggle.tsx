import { LanguagesIcon } from "lucide-react";
import { useLocation } from "react-router";
import { Button } from "@/components/ui/button";
import { audienceForPath, useLang } from "@/lib/i18n";
import { useSampleUser } from "@/lib/sample-user-context";

/**
 * Picks the sample user and flips a language. On learner screens (/today)
 * it flips Antonia's language; elsewhere the current user's.
 */
export function LanguageToggle() {
  const { users, current, learner, selectUser, toggleLanguage } =
    useSampleUser();
  const audience = audienceForPath(useLocation().pathname);
  const { lang, t } = useLang(audience);
  const target = audience === "learner" ? learner : current;

  return (
    <div className="flex items-center gap-2" data-testid="language-toggle">
      <label className="sr-only" htmlFor="sample-user">
        {t("toggle.user")}
      </label>
      <select
        id="sample-user"
        value={current.id}
        onChange={(event) => selectUser(event.target.value)}
        className="h-11 rounded-lg border-2 border-line bg-sand px-2 text-sm font-bold outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
      >
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name}
          </option>
        ))}
      </select>
      <Button
        type="button"
        variant="secondary"
        size="sm"
        onClick={() => toggleLanguage(target.id)}
        aria-label={t("toggle.switchLabel", {
          name: target.name,
          language: t(lang === "es" ? "lang.es" : "lang.en"),
        })}
        title={t("toggle.title")}
      >
        <LanguagesIcon aria-hidden />
        {t(lang === "es" ? "lang.es" : "lang.en")}
      </Button>
    </div>
  );
}

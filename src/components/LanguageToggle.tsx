import { LanguagesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSampleUser } from "@/lib/sample-user-context";

/**
 * Placeholder. Picks a sample user and flips that person's language
 * preference in local state. The screens stay in English in v1.
 */
export function LanguageToggle() {
  const { users, current, languageFor, selectUser, toggleLanguage } =
    useSampleUser();
  const language = languageFor(current.id);

  return (
    <div className="flex items-center gap-2" data-testid="language-toggle">
      <label className="sr-only" htmlFor="sample-user">
        Sample user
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
        onClick={toggleLanguage}
        aria-label={`Language preference for ${current.name}: ${language}. Change it.`}
        title="Sample only. Flips a preference label, not the screens."
      >
        <LanguagesIcon aria-hidden />
        {language}
      </Button>
    </div>
  );
}

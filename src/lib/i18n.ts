import { en } from "@/content/i18n/en";
import { es, type MessageKey } from "@/content/i18n/es";
import type { Lang } from "@/content/demo/users";
import { useSampleUser } from "@/lib/sample-user-context";

export type { Lang, MessageKey };
export type Audience = "mentor" | "learner";

const dictionaries: Record<Lang, Record<MessageKey, string>> = { es, en };

export type Translate = (
  key: MessageKey,
  params?: Record<string, string>,
) => string;

export function translate(
  lang: Lang,
  key: MessageKey,
  params?: Record<string, string>,
): string {
  const text = dictionaries[lang][key];
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (_, name: string) => params[name] ?? "");
}

/** Learner screens follow Antonia's language; everything else the current user's. */
export function audienceForPath(pathname: string): Audience {
  return pathname === "/today" || pathname.startsWith("/today/")
    ? "learner"
    : "mentor";
}

/**
 * Active language and `t` for a screen. Mentor audience: the current sample
 * user's language. Learner audience: Antonia's, unless Antonia is the user.
 */
export function useLang(audience: Audience): { lang: Lang; t: Translate } {
  const { current, learner, languageFor } = useSampleUser();
  const lang = languageFor(
    audience === "learner" && !current.learner ? learner.id : current.id,
  );
  return { lang, t: (key, params) => translate(lang, key, params) };
}

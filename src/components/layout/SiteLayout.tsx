import { NavLink, Outlet } from "react-router";
import { LanguageToggle } from "@/components/LanguageToggle";
import { aboutNav, personaNav } from "@/content/nav";
import { site } from "@/content/site";
import { useSampleUser } from "@/lib/sample-user-context";

const personaClass =
  "flex min-h-11 items-center justify-center rounded-full border-2 border-transparent px-4 text-base font-extrabold text-ink outline-none hover:bg-sand focus-visible:ring-4 focus-visible:ring-ring/40 aria-[current=page]:border-line aria-[current=page]:bg-sand";

export function SiteLayout() {
  const { current, languageFor } = useSampleUser();
  const language = languageFor(current.id);

  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:border-2 focus:border-line focus:bg-paper focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <header className="print-hide border-b-2 border-line bg-paper">
        <div className="mx-auto flex w-full max-w-[960px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:px-6">
          <NavLink
            to="/"
            end
            className="text-xl font-extrabold tracking-tight text-ink outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
          >
            NanaSchool
          </NavLink>
          <nav
            aria-label="Persona"
            className="order-3 w-full md:order-none md:w-auto"
          >
            <ul className="grid grid-cols-4 gap-1 md:flex">
              {personaNav.map((link) => (
                <li key={link.id}>
                  <NavLink to={link.to} end={link.end} className={personaClass}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageToggle />
        </div>
        {language === "Spanish" ? (
          <p className="border-t-2 border-line bg-sand px-4 py-2 text-center text-sm font-semibold">
            Language preference for {current.name}: Spanish (sample). The
            screens stay in English in v1.
          </p>
        ) : null}
      </header>
      <main id="main" className="flex-1">
        <div className="mx-auto w-full max-w-[960px] px-4 py-8 sm:px-6 md:py-10">
          <Outlet />
        </div>
      </main>
      <footer className="print-hide border-t-2 border-line bg-sand">
        <div className="mx-auto flex w-full max-w-[960px] flex-col gap-4 px-4 py-8 text-sm sm:px-6">
          <nav aria-label="About the school">
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              {aboutNav.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className="inline-flex min-h-11 items-center font-bold text-sky underline"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-muted-foreground">
            {site.name} is a family homeschool. {site.placeholderNote}
          </p>
        </div>
      </footer>
    </div>
  );
}

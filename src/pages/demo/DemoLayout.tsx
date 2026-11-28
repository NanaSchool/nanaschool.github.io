import { NavLink, Outlet } from "react-router";
import { demoLinks } from "@/content/demo/meta";
import { resetDemoData } from "@/lib/demo-storage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const linkClass =
  "inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-muted-foreground outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground";

export function DemoLayout() {
  return (
    <div>
      <div className="no-print flex flex-col gap-3 rounded-xl bg-accent px-4 py-3 text-sm text-accent-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          <Badge variant="outline" className="mr-2 align-middle">
            Example data
          </Badge>
          <strong className="font-semibold">Sample data.</strong> These pages
          are prototypes. Nothing is uploaded or saved on a server. Choices
          stay in this browser until you reset them.
        </p>
        <Button
          type="button"
          variant="outline"
          className="min-h-11 shrink-0 bg-background"
          onClick={resetDemoData}
        >
          Reset demo data
        </Button>
      </div>
      <nav aria-label="Demo" className="no-print mt-4">
        <ul className="flex gap-2 overflow-x-auto pb-1">
          {demoLinks.map((link) => (
            <li key={link.to} className="shrink-0">
              <NavLink to={link.to} end={link.end} className={linkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-8">
        <Outlet />
      </div>
    </div>
  );
}

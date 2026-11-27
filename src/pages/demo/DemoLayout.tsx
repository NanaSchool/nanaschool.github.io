import { NavLink, Outlet } from "react-router";
import { demoBanner, demoLinks } from "@/content/demo/meta";

const linkClass =
  "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground";

export function DemoLayout() {
  return (
    <div>
      <p className="no-print rounded-xl bg-accent px-4 py-3 text-sm text-accent-foreground">
        <strong className="font-semibold">Demo, sample data.</strong>{" "}
        {demoBanner.replace("Demo, sample data. ", "")}
      </p>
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

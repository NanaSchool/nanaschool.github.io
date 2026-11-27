import { NavLink, Outlet } from "react-router";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About", end: false },
  { to: "/programs", label: "Programs", end: false },
  { to: "/journal", label: "Journal", end: false },
  { to: "/contact", label: "Contact", end: false },
] as const;

export function SiteLayout() {
  return (
    <>
      <header className="site-header">
        <NavLink to="/" end className="wordmark">
          NanaSchool
        </NavLink>
        <nav aria-label="Primary">
          <ul>
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.end}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="main" className="wrap">
        <Outlet />
      </main>
    </>
  );
}

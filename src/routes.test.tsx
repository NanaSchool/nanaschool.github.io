import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { AppRoutes } from "@/App";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

const cases: Array<[string, string]> = [
  ["/", "Learn by making, playing, and writing it down."],
  ["/about", "Hands first, then a sentence about what happened."],
  ["/programs", "Three areas, one week."],
  ["/journal", "Project journal"],
  ["/journal/marble-corner", "A marble run that turns a corner"],
  ["/journal/listening-map", "A listening map of a short piece"],
  ["/contact", "Contact"],
  ["/demo", "Demo"],
  ["/demo/planner", "Week plan for Student"],
  ["/demo/today", "Today for Student"],
  ["/demo/tinker", "Cardboard marble run"],
  ["/demo/review", "Review a page"],
  ["/demo/calendar", "Session calendar"],
  ["/demo/admin", "Roles and library"],
  ["/demo/sign-in", "Sign in"],
  ["/missing-page", "Page not found"],
];

describe("routes", () => {
  it.each(cases)("renders %s", async (path, heading) => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={[path]}>
          <AppRoutes />
        </MemoryRouter>
      </ThemeProvider>,
    );
    expect(
      await screen.findByRole("heading", { level: 1, name: heading }),
    ).toBeTruthy();
  });
});

import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { AppRoutes } from "@/App";
import { SampleUserProvider } from "@/components/SampleUserProvider";

const cases: Array<[string, string]> = [
  ["/", "Welcome to NanaSchool."],
  ["/today", "Today"],
  ["/look-ahead", "The weeks ahead"],
  ["/mentor/tinker", "Course arc"],
  ["/mentor/units/u2", "Her own VPS"],
  ["/mentor/units/u2/guides", "Guides: Her own VPS"],
  ["/mentor/units/u2/rubric", "Rubric: Her own VPS"],
  ["/mentor/review/rv-u2-s1", "Review Session 1"],
  ["/mentor", "Your next thing"],
  ["/mentores", "Mentors"],
  ["/tutors", "Mentors"],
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
  it("shows the sample data banner on demo pages", async () => {
    render(
      <SampleUserProvider>
        <MemoryRouter initialEntries={["/demo"]}>
          <AppRoutes />
        </MemoryRouter>
      </SampleUserProvider>,
    );
    expect(await screen.findByText(/Sample data/)).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Reset demo data" }),
    ).toBeTruthy();
  });

  it.each(cases)("renders %s", async (path, heading) => {
    render(
      <SampleUserProvider>
        <MemoryRouter initialEntries={[path]}>
          <AppRoutes />
        </MemoryRouter>
      </SampleUserProvider>,
    );
    expect(
      await screen.findByRole("heading", { level: 1, name: heading }),
    ).toBeTruthy();
  });
});

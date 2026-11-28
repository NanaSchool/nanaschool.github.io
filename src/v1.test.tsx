import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { AppRoutes } from "@/App";
import { SampleUserProvider } from "@/components/SampleUserProvider";
import { resetCourseState } from "@/lib/course-state";

function renderAt(path: string) {
  return render(
    <SampleUserProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </SampleUserProvider>,
  );
}

beforeEach(() => {
  localStorage.clear();
  resetCourseState();
});

describe("language toggle", () => {
  it("defaults per person, flips, and remembers the choice", async () => {
    const view = renderAt("/");
    await screen.findByRole("heading", { level: 1 });
    expect(document.documentElement.lang).toBe("en");
    fireEvent.change(screen.getByLabelText("Sample user"), {
      target: { value: "nana" },
    });
    expect(document.documentElement.lang).toBe("es");
    expect(screen.getByRole("link", { name: "Saltar al contenido" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Mentores" })).toBeTruthy();
    expect(screen.getByText(/siguen en inglés/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Idioma de Nana/ }));
    expect(screen.getByRole("button", { name: /Language for Nana: English/ })).toBeTruthy();
    expect(screen.queryByText(/siguen en inglés/)).toBeNull();
    expect(JSON.parse(localStorage.getItem("nanaschool.lang.v1") ?? "{}").nana).toBe("en");
    view.unmount();
    renderAt("/");
    fireEvent.change(screen.getByLabelText("Sample user"), {
      target: { value: "nana" },
    });
    expect(document.documentElement.lang).toBe("en");
  });

  it("toggles Antonia's language on /today", async () => {
    renderAt("/today");
    await screen.findByRole("heading", { level: 1 });
    fireEvent.click(
      screen.getByRole("button", { name: /Language for Antonia: English/ }),
    );
    expect(document.documentElement.lang).toBe("es");
    expect(JSON.parse(localStorage.getItem("nanaschool.lang.v1") ?? "{}")).toMatchObject({
      antonia: "es",
      mauro: "en",
    });
  });
});

describe("Today", () => {
  it("opens the page and celebrates a received sample photo", async () => {
    renderAt("/today");
    fireEvent.click(
      await screen.findByRole("button", { name: "Open today's page" }),
    );
    expect(screen.getAllByText("TL-U2-S2-P1").length).toBeGreaterThan(0);
    expect(screen.queryByRole("status", { name: "Photo received" })).toBeNull();
    fireEvent.click(
      screen.getByRole("button", { name: "Mark a sample photo received" }),
    );
    expect(screen.getByRole("status", { name: "Photo received" })).toBeTruthy();
    expect(screen.getAllByText(/4-day maker streak/).length).toBeGreaterThan(0);
  });
});

describe("Unit view", () => {
  it("lists sessions in order and holds Approve until all packs are Ready", async () => {
    renderAt("/mentor/units/u2");
    await screen.findByRole("heading", { level: 1, name: "Her own VPS" });
    const headings = screen
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.textContent);
    expect(headings[0]).toBe("Session 1: Meet the server");
    expect(headings).toHaveLength(5);
    expect(screen.getByTestId("next-up").textContent).toMatch(/review the photo/);
    const approve = screen.getByRole("button", { name: "Approve and print" });
    expect((approve as HTMLButtonElement).disabled).toBe(true);
  });
});

describe("Guides", () => {
  it("shows child-guide pages with page codes and a paper size control", async () => {
    renderAt("/mentor/units/u2/guides");
    await screen.findByRole("heading", { level: 1, name: "Guides: Her own VPS" });
    expect(screen.getByLabelText("Page TL-U2-S1-P1")).toBeTruthy();
    expect(screen.getByLabelText("Paper size")).toBeTruthy();
    expect(screen.getByLabelText("Language")).toBeTruthy();
  });
});

describe("Syllabus board", () => {
  it("reorders units and reopens approval", async () => {
    renderAt("/mentor/tinker");
    await screen.findByRole("heading", { level: 1, name: "Course arc" });
    fireEvent.click(screen.getByRole("button", { name: "Approve arc" }));
    expect(screen.getByRole("button", { name: "Arc approved" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Move GitHub earlier" }));
    const titles = screen
      .getAllByRole("heading", { level: 2 })
      .map((h) => h.textContent);
    expect(titles[1]).toContain("GitHub");
    expect(titles[2]).toContain("Her own VPS");
    expect(screen.getByRole("button", { name: "Approve arc" })).toBeTruthy();
  });
});

describe("Rubric builder", () => {
  it("keeps 3 to 5 criteria and unlocks Approve once saved", async () => {
    const view = renderAt("/mentor/units/u2/rubric");
    await screen.findByRole("heading", { level: 1, name: "Rubric: Her own VPS" });
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(4);
    fireEvent.click(screen.getByRole("button", { name: /Add criterion/ }));
    expect(
      (screen.getByRole("button", { name: /Add criterion/ }) as HTMLButtonElement)
        .disabled,
    ).toBe(true);
    // The new criterion is blank, so saving is refused.
    fireEvent.click(screen.getByRole("button", { name: "Save rubric" }));
    expect(screen.getByText(/needs wording a child can read/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Remove criterion 5" }));
    fireEvent.click(screen.getByRole("button", { name: "Save rubric" }));
    expect(screen.getByText(/Rubric saved/)).toBeTruthy();
    view.unmount();

    renderAt("/mentor/units/u2");
    const approve = await screen.findByRole("button", { name: "Approve and print" });
    expect((approve as HTMLButtonElement).disabled).toBe(false);
  });
});

describe("Review", () => {
  it("confirms levels, awards stamps, and handles not-enough-evidence", async () => {
    renderAt("/mentor/review/rv-u2-s1");
    await screen.findByRole("heading", { level: 1, name: "Review Session 1" });
    const confirm = screen.getByRole("button", { name: "Confirm review" });
    expect((confirm as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(
      screen.getByRole("button", { name: "Use the Tutor-bot draft for all" }),
    );
    expect(screen.getAllByText(/Not enough evidence yet/)).toHaveLength(2);
    fireEvent.click(screen.getByLabelText("Flag this for a celebration"));
    expect((confirm as HTMLButtonElement).disabled).toBe(false);
    fireEvent.click(confirm);
    const result = screen.getByRole("status", { name: "Review result" });
    expect(result.textContent).toMatch(/I can log in to my own server/);
    expect(result.textContent).toMatch(/2 criteria need more evidence/);
    expect(result.textContent).toMatch(/Flagged for a celebration/);
  });
});

describe("Look-ahead", () => {
  it("groups by week for Mentor and thins out for Nana", async () => {
    const view = renderAt("/look-ahead");
    await screen.findByRole("heading", { level: 1, name: "The weeks ahead" });
    expect(screen.getByRole("heading", { level: 2, name: "This week" })).toBeTruthy();
    expect(screen.getAllByText("Review the Session 1 photo").length).toBeGreaterThan(0);
    view.unmount();

    renderAt("/look-ahead?view=nana");
    await screen.findByRole("heading", { level: 1, name: "What is coming for Nana" });
    expect(screen.queryByText("Review the Session 1 photo")).toBeNull();
    expect(screen.getAllByText("Needs you").length).toBeGreaterThan(0);
  });
});

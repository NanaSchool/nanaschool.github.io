import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { AppRoutes } from "@/App";
import { SampleUserProvider } from "@/components/SampleUserProvider";
import { resetCourseState } from "@/lib/course-state";

const unit1 = "Talking to the computer: terminal basics";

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
    expect(screen.getByText("Make and break")).toBeTruthy();
    expect(screen.getAllByText("TL-U1-S2-P1").length).toBeGreaterThan(0);
    // Small badge by the heading, no callout inside Antonia's flow.
    expect(screen.getAllByText("Example data")).toHaveLength(1);
    expect(screen.queryByText(/None of this is a real plan/)).toBeNull();
    expect(screen.queryByRole("status", { name: "Photo received" })).toBeNull();
    fireEvent.click(
      screen.getByRole("button", { name: "Mark a sample photo received" }),
    );
    expect(screen.getByRole("status", { name: "Photo received" })).toBeTruthy();
    expect(screen.getAllByText(/4-day maker streak/).length).toBeGreaterThan(0);
  });

  it("speaks Spanish when Antonia's language is flipped, content stays English", async () => {
    renderAt("/today");
    await screen.findByRole("heading", { level: 1, name: "Today" });
    fireEvent.click(
      screen.getByRole("button", { name: /Language for Antonia: English/ }),
    );
    expect(screen.getByRole("heading", { level: 1, name: "Hoy" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Abrir la página de hoy" })).toBeTruthy();
    expect(screen.getByText("Datos de ejemplo")).toBeTruthy();
    expect(screen.getByText("Make and break")).toBeTruthy();
  });
});

describe("Unit view", () => {
  it("lists sessions in order and holds Approve until all packs are Ready", async () => {
    renderAt("/mentor/units/tl-7-u1");
    await screen.findByRole("heading", { level: 1, name: unit1 });
    const headings = screen
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.textContent);
    expect(headings[0]).toBe("Session 1: Where am I?");
    expect(headings).toHaveLength(3);
    expect(screen.getByText(/Hand-drawn map of the folder tree/)).toBeTruthy();
    expect(screen.getByTestId("next-up").textContent).toMatch(/review the photo/);
    const approve = screen.getByRole("button", { name: "Approve and print" });
    expect((approve as HTMLButtonElement).disabled).toBe(true);
  });
});

describe("Guides", () => {
  it("shows child-guide pages with page codes and a paper size control", async () => {
    renderAt("/mentor/units/tl-7-u1/guides");
    await screen.findByRole("heading", { level: 1, name: `Guides: ${unit1}` });
    expect(screen.getByLabelText("Page TL-U1-S1-P1")).toBeTruthy();
    expect(screen.getAllByLabelText(/^Page TL-U1-/)).toHaveLength(6);
    expect(screen.getByText("Safety")).toBeTruthy();
    expect(screen.getByLabelText("Paper size")).toBeTruthy();
    expect(screen.getByLabelText("Language")).toBeTruthy();
  });
});

describe("Syllabus board", () => {
  it("reorders units and reopens approval", async () => {
    renderAt("/mentor/tinker");
    await screen.findByRole("heading", { level: 1, name: "Syllabus" });
    fireEvent.click(screen.getByRole("button", { name: "Approve syllabus" }));
    expect(screen.getByRole("button", { name: "Syllabus approved" })).toBeTruthy();
    fireEvent.click(
      screen.getByRole("button", {
        name: "Move Design a tiny product: sketch, build, test earlier",
      }),
    );
    const titles = screen
      .getAllByRole("heading", { level: 2 })
      .map((h) => h.textContent);
    expect(titles[1]).toContain("Design a tiny product");
    expect(titles[2]).toContain("Git as a time machine");
    expect(screen.getByRole("button", { name: "Approve syllabus" })).toBeTruthy();
  });
});

describe("Rubric builder", () => {
  it("keeps 3 to 5 criteria and unlocks Approve once saved", async () => {
    const view = renderAt("/mentor/units/tl-7-u1/rubric");
    await screen.findByRole("heading", { level: 1, name: `Rubric: ${unit1}` });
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

    renderAt("/mentor/units/tl-7-u1");
    const approve = await screen.findByRole("button", { name: "Approve and print" });
    expect((approve as HTMLButtonElement).disabled).toBe(false);
  });
});

describe("Review", () => {
  it("confirms levels, awards stamps, and handles not-enough-evidence", async () => {
    renderAt("/mentor/review/rv-tl-7-u1-s1");
    await screen.findByRole("heading", { level: 1, name: "Review Session 1" });
    const confirm = screen.getByRole("button", { name: "Confirm review" });
    expect((confirm as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(
      screen.getByRole("button", { name: "Use the Tutor-bot draft for all" }),
    );
    expect(screen.getAllByText(/Not enough evidence yet/)).toHaveLength(1);
    fireEvent.click(screen.getByLabelText("Flag this for a celebration"));
    expect((confirm as HTMLButtonElement).disabled).toBe(false);
    fireEvent.click(confirm);
    const result = screen.getByRole("status", { name: "Review result" });
    expect(result.textContent).toMatch(/I can say where I am/);
    expect(result.textContent).toMatch(/One criterion needs more evidence/);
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

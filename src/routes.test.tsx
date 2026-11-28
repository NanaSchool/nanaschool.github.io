import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { AppRoutes } from "@/App";
import { SampleUserProvider } from "@/components/SampleUserProvider";

const U1 = "Talking to the computer: terminal basics";

const cases: Array<[string, string]> = [
  ["/", "Welcome to NanaSchool."],
  ["/today", "Today"],
  ["/look-ahead", "The weeks ahead"],
  ["/mentor/tinker", "Syllabus"],
  ["/mentor/materias", "School"],
  ["/mentor/materias/mat", "Syllabus"],
  ["/mentor/materias/tl", "Syllabus"],
  ["/mentor/units/tl-7-u1", U1],
  ["/mentor/units/tl-7-u1/guides", `Guides: ${U1}`],
  ["/mentor/units/tl-7-u1/rubric", `Rubric: ${U1}`],
  ["/mentor/units/mat-7-u2", "Razones, proporciones y porcentajes"],
  ["/mentor/units/mat-7-u2/guides", "Razones, proporciones y porcentajes"],
  ["/mentor/units/tl-7-u2/rubric", "Git as a time machine"],
  ["/mentor/review/rv-tl-7-u1-s1", "Review Session 1"],
  ["/mentor", "Your next thing"],
  ["/mentores", "Mentors"],
  ["/tutors", "Mentors"],
  ["/about", "Hands first, then a sentence about what happened."],
  ["/programs", "Subjects"],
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

function Where() {
  return <p data-testid="where">{useLocation().pathname}</p>;
}

function renderAt(path: string) {
  return render(
    <SampleUserProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
        <Where />
      </MemoryRouter>
    </SampleUserProvider>,
  );
}

beforeEach(() => localStorage.clear());

describe("routes", () => {
  it("shows the sample data banner on demo pages", async () => {
    renderAt("/demo");
    expect(await screen.findByText(/Sample data/)).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Reset demo data" }),
    ).toBeTruthy();
  });

  it.each(cases)("renders %s", async (path, heading) => {
    renderAt(path);
    expect(
      await screen.findByRole("heading", { level: 1, name: heading }),
    ).toBeTruthy();
  });
});

describe("legacy ids", () => {
  const redirects: Array<[string, string]> = [
    ["/mentor/units/u1", "/mentor/units/tl-7-u1"],
    ["/mentor/units/u2", "/mentor/units/tl-7-u1"],
    ["/mentor/units/u3", "/mentor/units/tl-7-u2"],
    ["/mentor/units/u4", "/mentor/units/tl-7-u3"],
    ["/mentor/units/u5", "/mentor/units/tl-7-u3"],
    ["/mentor/units/u2/guides", "/mentor/units/tl-7-u1/guides"],
    ["/mentor/units/u2/rubric", "/mentor/units/tl-7-u1/rubric"],
    ["/mentor/review/rv-u2-s1", "/mentor/review/rv-tl-7-u1-s1"],
  ];

  it.each(redirects)("redirects %s to %s", async (from, to) => {
    renderAt(from);
    await screen.findByRole("heading", { level: 1 });
    expect(screen.getByTestId("where").textContent).toBe(to);
  });

  it("ignores state saved under the old key", async () => {
    localStorage.setItem(
      "nanaschool-v1-course",
      JSON.stringify({ unitOrder: ["u5", "u4"], rubrics: {} }),
    );
    renderAt("/mentor/tinker");
    await screen.findByRole("heading", { level: 1, name: "Syllabus" });
    expect(
      screen.getByRole("button", { name: /Move Git as a time machine earlier/ }),
    ).toBeTruthy();
  });
});

describe("/programs", () => {
  it("lists the 8 grade 7 subjects with the example badge", async () => {
    renderAt("/programs");
    await screen.findByRole("heading", { level: 1, name: "Subjects" });
    expect(screen.getAllByText("Example data").length).toBeGreaterThan(0);
    expect(screen.getAllByTestId(/^program-/)).toHaveLength(8);
    const pia = within(screen.getByTestId("program-pia"));
    expect(pia.getByText(/Kenny \(maestro\)/)).toBeTruthy();
    expect(pia.getByText(/MEN guidance, not DBA/)).toBeTruthy();
    expect(within(screen.getByTestId("program-len")).getByText("No mentor yet")).toBeTruthy();
    expect(within(screen.getByTestId("program-mat")).getByText(/9 DBA in total/)).toBeTruthy();
    expect(screen.queryByText(/\bages?\b/i)).toBeNull();
  });

  it("speaks Spanish for Nana", async () => {
    renderAt("/programs");
    await screen.findByRole("heading", { level: 1, name: "Subjects" });
    fireEvent.change(screen.getByLabelText("Sample user"), {
      target: { value: "nana" },
    });
    expect(screen.getByRole("heading", { level: 1, name: "Asignaturas" })).toBeTruthy();
    expect(screen.getAllByText("Datos de ejemplo").length).toBeGreaterThan(0);
    expect(screen.getByText("Matemáticas")).toBeTruthy();
  });
});

describe("home", () => {
  it("is in Spanish for Nana, shows the badge and links to the school", async () => {
    renderAt("/");
    await screen.findByRole("heading", { level: 1, name: "Welcome to NanaSchool." });
    expect(screen.getAllByText("Example data").length).toBeGreaterThan(0);
    fireEvent.change(screen.getByLabelText("Sample user"), {
      target: { value: "nana" },
    });
    expect(
      screen.getByRole("heading", { level: 1, name: "Bienvenidos a NanaSchool." }),
    ).toBeTruthy();
    expect(screen.getByRole("link", { name: "Abrir el Hoy de Antonia" })).toBeTruthy();
    expect(
      screen
        .getByRole("link", { name: "Escuela: asignaturas, cursos y unidades" })
        .getAttribute("href"),
    ).toBe("/mentor/materias");
  });
});

describe("/mentor/materias", () => {
  it("shows the whole school to an admin, with mentors, DBA and sessions", async () => {
    renderAt("/mentor/materias");
    await screen.findByRole("heading", { level: 1, name: "School" });
    expect(screen.getAllByText("Example data").length).toBeGreaterThan(0);
    expect(screen.getAllByTestId(/^subject-/)).toHaveLength(8);
    const len = within(screen.getByTestId("subject-len"));
    expect(len.getByText("No mentor yet")).toBeTruthy();
    const pia = within(screen.getByTestId("subject-pia"));
    expect(pia.getByText(/Kenny \(maestro\)/)).toBeTruthy();
    expect(pia.getAllByText("MEN guidance, not DBA").length).toBeGreaterThan(0);
    const mat = within(screen.getByTestId("subject-mat"));
    const dba = mat.getAllByRole("link", { name: /DBA 1, 2/ });
    expect(dba[0].getAttribute("href")).toMatch(/^https:\/\//);
    expect(mat.getByText(/Recetas a escala/)).toBeTruthy();
    expect(screen.getAllByText("No DBA").length).toBeGreaterThan(0);
  });

  it("filters by the current user's subjects, in Spanish for Nana", async () => {
    renderAt("/mentor/materias");
    await screen.findByRole("heading", { level: 1, name: "School" });
    fireEvent.change(screen.getByLabelText("Sample user"), {
      target: { value: "nana" },
    });
    expect(screen.getByRole("heading", { level: 1, name: "Escuela" })).toBeTruthy();
    expect(screen.getAllByTestId(/^subject-/)).toHaveLength(8);
    fireEvent.click(screen.getByRole("button", { name: "Mis asignaturas" }));
    expect(
      screen.getAllByTestId(/^subject-/).map((el) => el.dataset.testid),
    ).toEqual(["subject-mat", "subject-nat", "subject-soc"]);
    fireEvent.click(screen.getByRole("button", { name: "Todas" }));
    expect(screen.getAllByTestId(/^subject-/)).toHaveLength(8);
  });

  it("starts on My subjects for a mentor who is not an admin", async () => {
    renderAt("/mentor/materias");
    await screen.findByRole("heading", { level: 1, name: "School" });
    fireEvent.change(screen.getByLabelText("Sample user"), {
      target: { value: "patricia" },
    });
    expect(
      screen.getAllByTestId(/^subject-/).map((el) => el.dataset.testid),
    ).toEqual(["subject-mat"]);
  });

  it("explains an empty unit pack and keeps Approve disabled", async () => {
    renderAt("/mentor/units/mat-7-u1");
    await screen.findByRole("heading", { level: 1 });
    expect(screen.getByText(/No pack yet/)).toBeTruthy();
    expect(
      (screen.getByRole("button", { name: "Approve" }) as HTMLButtonElement).disabled,
    ).toBe(true);
  });

  it("makes other subjects' syllabi read-only", async () => {
    renderAt("/mentor/materias/mat");
    await screen.findByRole("heading", { level: 1, name: "Syllabus" });
    expect(screen.getByText(/read-only/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: /Approve/ })).toBeNull();
  });
});

describe("mentor screens by language", () => {
  const U1 = "Talking to the computer: terminal basics";
  // [path, Mauro's English h1, Nana's Spanish h1, English title, Spanish title]
  const screens: Array<[string, string, string, string, string]> = [
    ["/mentor", "Your next thing", "Lo siguiente", "Mentor — NanaSchool", "Mentor — NanaSchool"],
    ["/mentor/materias/tl", "Syllabus", "Plan de curso", "Syllabus — NanaSchool", "Plan de curso — NanaSchool"],
    ["/mentor/units/tl-7-u1", U1, U1, `Unit 1: ${U1} — NanaSchool`, `Unidad 1: ${U1} — NanaSchool`],
    ["/mentor/units/tl-7-u1/guides", `Guides: ${U1}`, `Guías: ${U1}`, `Guides for ${U1} — NanaSchool`, `Guías de ${U1} — NanaSchool`],
    ["/mentor/units/tl-7-u1/rubric", `Rubric: ${U1}`, `Rúbrica: ${U1}`, `Rubric for ${U1} — NanaSchool`, `Rúbrica de ${U1} — NanaSchool`],
    ["/mentor/review/rv-tl-7-u1-s1", "Review Session 1", "Revisión de la sesión 1", "Review — NanaSchool", "Revisión — NanaSchool"],
    ["/look-ahead", "The weeks ahead", "Las semanas que vienen", "Look-ahead — NanaSchool", "Las semanas que vienen — NanaSchool"],
  ];

  it.each(screens)("%s: English for Mauro, Spanish for Nana", async (path, en, es, enTitle, esTitle) => {
    renderAt(path);
    await screen.findByRole("heading", { level: 1, name: en });
    expect(document.title).toBe(enTitle);
    fireEvent.change(screen.getByLabelText("Sample user"), { target: { value: "nana" } });
    expect(screen.getByRole("heading", { level: 1, name: es })).toBeTruthy();
    expect(document.title).toBe(esTitle);
    expect(document.documentElement.lang).toBe("es");
  });
});

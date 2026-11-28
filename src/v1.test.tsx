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
  it("flips a sample user's preference and shows a label", async () => {
    renderAt("/");
    await screen.findByRole("heading", { level: 1 });
    fireEvent.change(screen.getByLabelText("Sample user"), {
      target: { value: "nana" },
    });
    expect(
      screen.getByRole("button", { name: /Nana: Spanish/ }),
    ).toBeTruthy();
    expect(screen.getByText(/screens stay in English in v1/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Nana: Spanish/ }));
    expect(screen.getByRole("button", { name: /Nana: English/ })).toBeTruthy();
    expect(screen.queryByText(/screens stay in English in v1/)).toBeNull();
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

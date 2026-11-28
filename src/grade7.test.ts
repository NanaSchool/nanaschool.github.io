import { describe, expect, it } from "vitest";
import {
  getSessionsForUnit,
  getSubject,
  getUnit,
  legacyUnitIds,
  subjects,
  subjectsForPerson,
} from "@/content/demo/grade7";
import { displayLabel, mentorsOf, subjectMentors } from "@/content/demo/users";

describe("grade 7 data", () => {
  it("has 8 subjects with one course each, and four units in Ciencias", () => {
    expect(subjects).toHaveLength(8);
    for (const subject of subjects) {
      expect(subject.courses).toHaveLength(1);
      const expected = subject.id === "nat" ? 4 : 3;
      expect(subject.courses[0].units).toHaveLength(expected);
    }
  });

  it("maps legacy unit ids", () => {
    expect(Object.keys(legacyUnitIds)).toEqual(["u1", "u2", "u3", "u4", "u5"]);
    expect(getUnit("u2")?.id).toBe("tl-7-u1");
    expect(getUnit("u3")?.id).toBe("tl-7-u2");
    expect(getUnit("u5")?.id).toBe("tl-7-u3");
    expect(getUnit("mat-7-u2")?.sessions).toHaveLength(3);
    expect(getSessionsForUnit("u2")).toHaveLength(3);
    expect(getUnit("nope")).toBeUndefined();
  });

  it("keeps the DBA mapping reviewed by Mr Feynman, and flags placeholders", () => {
    expect(getUnit("mat-7-u2")?.dba).toEqual([1, 4]);
    expect(getUnit("mat-7-u3")?.dba).toBeNull();
    expect(getUnit("mat-7-u3")?.dbaNote).toMatch(/Estándares 6º-7º/);
    expect(getUnit("len-7-u1")?.dba).toEqual([4, 6, 8]);
    expect(getUnit("len-7-u2")?.dba).toEqual([6, 8]);
    expect(getUnit("len-7-u3")?.dba).toEqual([2, 8]);
    expect(getUnit("ing-7-u1")?.title).toMatch(/short story/);
    expect(getUnit("ing-7-u2")?.dba).toEqual([2, 6]);
    expect(getUnit("ing-7-u3")?.dba).toEqual([3, 6]);
    expect(getUnit("soc-7-u1")?.dba).toBeNull();
    expect(getUnit("soc-7-u1")?.dbaNote).toMatch(/Estándares 6º-7º/);
    expect(getUnit("soc-7-u2")?.dba).toEqual([4, 6]);
    expect(getUnit("nat-7-u1")?.dba).toEqual([1]);
    expect(getUnit("nat-7-u2")?.dba).toEqual([2]);
    expect(getUnit("nat-7-u3")?.dba).toEqual([3]);
    expect(getUnit("nat-7-u4")?.dba).toEqual([4]);
    expect(getSessionsForUnit("nat-7-u1")).toHaveLength(3);
    expect(getSubject("ing")?.source.note).toMatch(/A2\.1/);
    expect(getSubject("pia")?.titlePlaceholder).toBe(true);
    expect(getSubject("tl")?.friendlyName).toBe("Tinker Lab");
  });
});

describe("mentor ACL", () => {
  it("follows the brief", () => {
    expect(subjectMentors.nana).toEqual(["mat", "nat", "soc"]);
    expect(subjectMentors.patricia).toEqual(["mat"]);
    expect(subjectMentors.mauro).toEqual(["tl"]);
    expect(subjectMentors.antonia).toEqual([]);
    expect(mentorsOf("len")).toEqual([]);
    expect(mentorsOf("ing")).toEqual([]);
    expect(mentorsOf("mat").map((p) => p.id)).toEqual(["nana", "patricia"]);
    expect(subjectsForPerson("kenny").map((s) => s.id)).toEqual(["pia"]);
  });

  it("calls the music mentors maestro", () => {
    const [kenny] = mentorsOf("pia");
    const [andres] = mentorsOf("che");
    expect(displayLabel(kenny, getSubject("pia")!)).toBe("maestro");
    expect(displayLabel(andres, getSubject("che")!)).toBe("maestro");
    expect(displayLabel(mentorsOf("tl")[0], getSubject("tl")!)).toBe("mentor");
  });
});

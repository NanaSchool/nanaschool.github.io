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
  it("has 8 subjects with one course and 3 units each", () => {
    expect(subjects).toHaveLength(8);
    for (const subject of subjects) {
      expect(subject.courses).toHaveLength(1);
      expect(subject.courses[0].units).toHaveLength(3);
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

  it("keeps DBA numbers from the source and flags placeholders", () => {
    expect(getUnit("soc-7-u2")?.dba).toEqual([4, 6]);
    expect(getUnit("nat-7-u1")?.dba).toBeNull();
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

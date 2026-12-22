import { describe, expect, it } from "vitest";
import { missingLetters, scramble, searchKey, spellingOptions, unitWords, worksheetUnits } from "./worksheet";

describe("worksheet vocabulary", () => {
  it("searches without requiring accents", () => {
    expect(searchKey("  Río ")).toBe("rio");
  });

  it("preserves vocabulary identities when filtering subsections", () => {
    const unit = worksheetUnits.find((u) => u.vocabulary.some((w) => w.subsection));
    expect(unit).toBeDefined();
    if (!unit) return;
    const subsection = unit.vocabulary.find((w) => w.subsection)!.subsection;
    const all = unitWords(unit, "");
    const filtered = unitWords(unit, subsection);
    expect(filtered.length).toBeGreaterThan(0);
    expect(filtered.every((w) => all.some((entry) => entry.id === w.id))).toBe(true);
    expect(unit.subsections.some((s) => s.title === subsection)).toBe(true);
  });

  it("creates spelling activities without changing the source word", () => {
    expect(missingLetters("plant")).toBe("pl_nt");
    expect(scramble("river")).toBe("revir");
    expect(spellingOptions("plant", 0)).toEqual(["plnt", "plant"]);
    expect(spellingOptions("plant", 1)).toEqual(["plant", "plnat"]);
    expect(spellingOptions("plant", 2)).toEqual(["plaant", "plant"]);
    expect(spellingOptions("plant", 3)).toEqual(["plant", "plent"]);
  });
});

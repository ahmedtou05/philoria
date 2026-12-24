import { describe, expect, it } from "vitest";
import { normalizeArabic, number } from "../../src/lib/format";
import { filterWorks } from "../../src/modules/catalog/types";
import { sampleChapters, sampleWork } from "../../src/modules/catalog/fixture";

describe("Arabic catalog", () => {
  it("normalizes common spelling and number variants for search", () => {
    expect(normalizeArabic("  أبــوَاب ١٢  ")).toBe("ابواب 12");
    expect(number(12)).toBe("12");
  });

  it("returns empty, one-title, and genre-filtered results", () => {
    expect(filterWorks([], "", "", normalizeArabic)).toEqual([]);
    expect(filterWorks([sampleWork], "مَدِينَة  الابواب", "غموض", normalizeArabic)).toEqual([sampleWork]);
    expect(filterWorks([sampleWork], "مَدِينَة", "تاريخ", normalizeArabic)).toEqual([]);
  });

  it("keeps narrative text out of chapter listings", () => {
    expect(sampleChapters[0].paragraphs.length).toBeGreaterThan(1);
    expect(sampleWork.chapters[0]).not.toHaveProperty("paragraphs");
    expect(sampleWork.chapters[0]).not.toHaveProperty("revision");
  });
});

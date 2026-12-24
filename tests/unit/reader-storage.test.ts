// @vitest-environment jsdom

import { act, renderHook } from "@testing-library/react";
import { beforeEach, expect, it } from "vitest";
import { savePosition, toggleSave, useLocalLibrary } from "../../src/modules/reading/local";

beforeEach(() => localStorage.clear());

it("keeps completion when the reader returns to an earlier position", () => {
  const { result } = renderHook(() => useLocalLibrary());
  const position = {
    work: "sample", chapter: "chapter-1", revision: "first", paragraph: "p-3", updatedAt: 100, progress: 1,
  };
  act(() => {
    toggleSave("sample");
    savePosition(position, true);
    savePosition({ ...position, updatedAt: 200, paragraph: "p-1", progress: 0 });
    savePosition(position);
  });
  expect(result.current.saves).toEqual(["sample"]);
  expect(result.current.completions).toEqual(["sample/chapter-1"]);
  expect(result.current.progress.sample.paragraph).toBe("p-1");
});

import { expect, it } from "vitest";
// @ts-expect-error a plain script, without types
import { streaks } from "../scripts/github.mjs";

const days = (counts: number[]) => new Map(counts.map((n, i) => [`2026-01-${String(i + 1).padStart(2, "0")}`, n]));

it("counts streaks, and lets today still be saved", () => {
  expect(streaks(days([1, 2, 1, 0, 1, 1]), "2026-01-06")).toEqual({ longest: 3, current: 2 });
  expect(streaks(days([1, 2, 1, 0]), "2026-01-04")).toEqual({ longest: 3, current: 3 });
  expect(streaks(days([1, 2, 1, 0, 0]), "2026-01-05")).toEqual({ longest: 3, current: 0 });
  expect(streaks(days([1, 1, 0, 0]), "2026-01-02")).toEqual({ longest: 2, current: 2 });
});

import { expect, it } from "vitest";
import { PROJECTS } from "../data/career";
import { ART, SIZE } from "./Landmarks";

it("gives every project a landmark", () => {
  const ids = PROJECTS.map((p) => p.id).sort();
  expect(Object.keys(ART).sort()).toEqual(ids);
  expect(Object.keys(SIZE).sort()).toEqual(ids);
});

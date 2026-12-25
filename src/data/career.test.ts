import { expect, it } from "vitest";
import { TECH_ICON } from "../components/ToolIcon";
import { PROJECTS, ROLES } from "./career";

it("gives every role work, with unique anchors", () => {
  for (const r of ROLES) expect(r.projects.length, r.id).toBeGreaterThan(0);
  const ids = [...ROLES, ...PROJECTS].map((x) => x.id);
  expect(new Set(ids).size).toBe(ids.length);
});

it("leaves no gap between roles", () => {
  for (let i = 1; i < ROLES.length; i++) {
    expect(ROLES[i]!.period.split(" to ")[1]).toBe(ROLES[i - 1]!.period.split(" to ")[0]);
  }
});

it("has an icon for every technology", () => {
  for (const p of PROJECTS) for (const t of p.tech) expect(TECH_ICON[t], `${p.name}: ${t}`).toBeDefined();
});

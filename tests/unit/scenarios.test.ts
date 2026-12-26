import { describe, expect, it } from "vitest";
import scenarios from "@/content/scenarios/scenarios.json";

function emptyText(value: unknown, path: string): string[] {
  if (typeof value === "string") return value.trim() ? [] : [path];
  if (value === null || value === undefined) return [path];
  if (typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) => emptyText(child, `${path}.${key}`));
  }
  return [];
}

const textFields = [
  "id",
  "skill",
  "question",
  "firstAnswer",
  "firstWhy",
  "change",
  "changedAnswer",
  "changedWhy",
  "takeaway",
] as const;

it("has scenarios with unique ids", () => {
  const ids = scenarios.map((s) => s.id);
  expect(ids.length).toBeGreaterThan(0);
  expect(new Set(ids).size).toBe(ids.length);
});

describe.each(scenarios.map((s) => [s.id, s] as const))("scenario %s", (_, s) => {
  it("has every text field, none empty", () => {
    for (const field of textFields) expect(typeof s[field], field).toBe("string");
    expect(emptyText(s, s.id)).toEqual([]);
    expect(Object.keys(s.patients).length).toBeGreaterThan(0);
  });

  it("has distinct options that include both answers", () => {
    expect(s.options.length).toBeGreaterThan(1);
    expect(new Set(s.options).size).toBe(s.options.length);
    expect(s.options).toContain(s.firstAnswer);
    expect(s.options).toContain(s.changedAnswer);
  });

  it("sets flips to whether the answer changes", () => {
    expect(s.flips).toBe(s.firstAnswer !== s.changedAnswer);
  });

  it("has at least one source, all https", () => {
    expect(s.sources.length).toBeGreaterThan(0);
    for (const source of s.sources) expect(new URL(source.url).protocol).toBe("https:");
  });
});

import { describe, expect, it } from "vitest";
import { summarize } from "@/lib/summary";
import type { LogEntry } from "@/lib/types";

let n = 0;
function entry(overrides: Partial<LogEntry> = {}): LogEntry {
  n += 1;
  return {
    id: `id-${n}`,
    user_id: "user",
    created_at: new Date(1_700_000_000_000 + n).toISOString(),
    question_type: "see_first",
    topic: "Topic",
    confidence: 3,
    first_correct: true,
    changed: false,
    final_correct: true,
    knew_content: true,
    stuck_between: null,
    ...overrides,
  } as LogEntry;
}

const wrong = { first_correct: false, final_correct: false };
const times = (count: number, overrides: Partial<LogEntry>) =>
  Array.from({ length: count }, () => entry(overrides));
const decision = (count: number) => times(count, { ...wrong, knew_content: true });
const content = (count: number) => times(count, { ...wrong, knew_content: false });
const right = (count: number) => times(count, {});

describe("summarize: counters", () => {
  it("returns zeros for no entries", () => {
    expect(summarize([])).toEqual({
      total: 0,
      misses: 0,
      decisionMisses: 0,
      contentMisses: 0,
      changes: { total: 0, helped: 0, hurt: 0, neutral: 0 },
      confidentWrong: 0,
      unsureRight: 0,
      verdict: "need_more",
    });
  });

  it("splits misses by whether the content was known", () => {
    expect(summarize([...decision(2), ...content(3), ...right(4)])).toMatchObject({
      total: 9,
      misses: 5,
      decisionMisses: 2,
      contentMisses: 3,
    });
  });

  it("counts a miss from the final answer, not the first", () => {
    const hurt = entry({ changed: true, first_correct: true, final_correct: false });
    const helped = entry({ changed: true, first_correct: false, final_correct: true });
    expect(summarize([hurt])).toMatchObject({ misses: 1, decisionMisses: 1 });
    expect(summarize([helped])).toMatchObject({ misses: 0, decisionMisses: 0, contentMisses: 0 });
  });

  it("counts helped, hurt and neutral changes, ignoring unchanged entries", () => {
    const logs = [
      ...times(3, { changed: true, first_correct: false, final_correct: true }),
      ...times(2, { changed: true, first_correct: true, final_correct: false }),
      ...times(1, { changed: true, ...wrong }),
      ...times(4, wrong),
      ...right(5),
    ];
    expect(summarize(logs).changes).toEqual({ total: 6, helped: 3, hurt: 2, neutral: 1 });
  });

  it("counts confident wrong answers at confidence 4 and 5 only", () => {
    const logs = [1, 2, 3, 4, 5].flatMap((confidence) => [
      entry({ confidence, ...wrong }),
      entry({ confidence }),
    ]);
    expect(summarize(logs).confidentWrong).toBe(2);
  });

  it("counts unsure right answers at confidence 1 and 2 only", () => {
    const logs = [1, 2, 3, 4, 5].flatMap((confidence) => [
      entry({ confidence, ...wrong }),
      entry({ confidence }),
      entry({ confidence }),
    ]);
    expect(summarize(logs).unsureRight).toBe(4);
  });

  it("uses the final answer for confidentWrong and unsureRight", () => {
    const logs = [
      entry({ confidence: 5, changed: true, first_correct: false, final_correct: true }),
      entry({ confidence: 5, changed: true, first_correct: true, final_correct: false }),
      entry({ confidence: 1, changed: true, first_correct: false, final_correct: true }),
      entry({ confidence: 1, changed: true, first_correct: true, final_correct: false }),
    ];
    expect(summarize(logs)).toMatchObject({ confidentWrong: 1, unsureRight: 1 });
  });

  it("does not change its input", () => {
    const logs = [...decision(1), ...content(1)];
    const copy = structuredClone(logs);
    summarize(logs);
    expect(logs).toEqual(copy);
  });
});

describe("summarize: verdict", () => {
  it.each([
    ["4 misses, all decision", [...decision(4)], "need_more"],
    ["4 misses among many entries", [...content(4), ...right(20)], "need_more"],
    ["5 misses, all decision", [...decision(5)], "decision"],
    ["5 misses, all content", [...content(5)], "content"],
    ["exactly 60% decision", [...decision(3), ...content(2)], "decision"],
    ["exactly 60% content", [...content(3), ...decision(2)], "content"],
    ["exactly 60% decision with right answers", [...decision(6), ...content(4), ...right(30)], "decision"],
    ["58% decision", [...decision(7), ...content(5)], "mixed"],
    ["58% content", [...content(7), ...decision(5)], "mixed"],
    ["an even split", [...decision(5), ...content(5)], "mixed"],
  ])("%s", (_, logs, expected) => {
    expect(summarize(logs).verdict).toBe(expected);
  });
});

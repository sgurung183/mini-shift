import { describe, expect, it } from "vitest";
import { parseLogForm } from "@/lib/validation";

type Fields = Record<string, string | undefined>;

const base: Fields = {
  question_type: "see_first",
  topic: "Heart failure",
  confidence: "3",
  first_correct: "yes",
  changed: "no",
  knew_content: "yes",
  stuck_between: "",
};

function parse(overrides: Fields = {}) {
  const fd = new FormData();
  for (const [name, value] of Object.entries({ ...base, ...overrides })) {
    if (value !== undefined) fd.set(name, value);
  }
  return parseLogForm(fd);
}

function dataOf(overrides: Fields = {}) {
  const result = parse(overrides);
  if (!result.ok) throw new Error(`expected ok, got ${JSON.stringify(result.errors)}`);
  return result.data;
}

/** Only the named field is wrong, so only it may be reported. */
function expectOnlyError(overrides: Fields, field: string) {
  const result = parse(overrides);
  expect(result.ok).toBe(false);
  if (result.ok) return;
  expect(Object.keys(result.errors)).toEqual([field]);
  expect(result.errors[field].trim()).not.toBe("");
}

describe("parseLogForm: valid input", () => {
  it("returns real booleans and numbers, and nothing but the known fields", () => {
    const data = dataOf({ user_id: "someone-else", id: "x", created_at: "2000-01-01" });
    expect(data).toEqual({
      question_type: "see_first",
      topic: "Heart failure",
      confidence: 3,
      first_correct: true,
      changed: false,
      final_correct: true,
      knew_content: true,
      stuck_between: null,
    });
  });

  it.each(["see_first", "do_first", "delegate", "bow_tie", "other"])("accepts kind %s", (kind) => {
    expect(dataOf({ question_type: kind }).question_type).toBe(kind);
  });

  it.each([1, 2, 3, 4, 5])("accepts confidence %i", (n) => {
    expect(dataOf({ confidence: String(n) }).confidence).toBe(n);
  });

  it("reads knew_content=no as false", () => {
    expect(dataOf({ knew_content: "no" }).knew_content).toBe(false);
  });

  it("trims the topic", () => {
    expect(dataOf({ topic: "  Sepsis \n" }).topic).toBe("Sepsis");
  });

  it("keeps stuck_between text", () => {
    expect(dataOf({ stuck_between: "A or C" }).stuck_between).toBe("A or C");
  });

  it.each([
    ["empty", ""],
    ["blank", "   \n "],
    ["absent", undefined],
  ])("turns %s stuck_between into null", (_, value) => {
    expect(dataOf({ stuck_between: value }).stuck_between).toBeNull();
  });
});

describe("parseLogForm: missing and tampered fields", () => {
  const required = ["question_type", "topic", "confidence", "first_correct", "changed", "knew_content"];

  it.each(required)("rejects a missing %s", (field) => {
    expectOnlyError({ [field]: undefined }, field);
  });

  it.each(required)("rejects an empty %s", (field) => {
    expectOnlyError({ [field]: "" }, field);
  });

  it("reports every missing field at once", () => {
    const result = parseLogForm(new FormData());
    expect(result.ok).toBe(false);
    if (!result.ok) expect(Object.keys(result.errors)).toEqual(expect.arrayContaining(required));
  });

  it.each([
    ["question_type", "hacked"],
    ["question_type", "SEE_FIRST"],
    ["question_type", "constructor"],
    ["question_type", "__proto__"],
    ["first_correct", "maybe"],
    ["first_correct", "true"],
    ["changed", "on"],
    ["changed", "1"],
    ["knew_content", "YES"],
    ["knew_content", "toString"],
  ])("rejects tampered %s=%s", (field, value) => {
    expectOnlyError({ [field]: value }, field);
  });

  it.each(["0", "6", "3.5", "-1", "abc", " ", "NaN", "Infinity", "3abc"])(
    "rejects confidence %j",
    (value) => {
      expectOnlyError({ confidence: value }, "confidence");
    },
  );

  it.each(["topic", "stuck_between", "confidence", "question_type"])(
    "rejects a file posted as %s without throwing",
    (field) => {
      const fd = new FormData();
      for (const [k, v] of Object.entries(base)) fd.set(k, v!);
      fd.set(field, new File(["x"], "x.txt"));
      expect(parseLogForm(fd).ok).toBe(false);
    },
  );
});

describe("parseLogForm: length limits", () => {
  it("accepts a 120 character topic and rejects 121", () => {
    expect(dataOf({ topic: "a".repeat(120) }).topic).toHaveLength(120);
    expectOnlyError({ topic: "a".repeat(121) }, "topic");
  });

  it("measures the topic after trimming", () => {
    expect(dataOf({ topic: `  ${"a".repeat(120)}  ` }).topic).toHaveLength(120);
    expectOnlyError({ topic: "    " }, "topic");
    expect(dataOf({ topic: "a" }).topic).toBe("a");
  });

  it("accepts 300 characters of stuck_between and rejects 301", () => {
    expect(dataOf({ stuck_between: "b".repeat(300) }).stuck_between).toHaveLength(300);
    expectOnlyError({ stuck_between: "b".repeat(301) }, "stuck_between");
  });
});

describe("parseLogForm: first and final answers", () => {
  it.each([
    ["yes", undefined, true],
    ["yes", "no", true],
    ["yes", "garbage", true],
    ["no", undefined, false],
    ["no", "yes", false],
    ["no", "no", false],
  ])("unchanged: first=%s, posted final=%s gives final %s", (first, posted, expected) => {
    const data = dataOf({ changed: "no", first_correct: first, final_correct: posted });
    expect(data.changed).toBe(false);
    expect(data.first_correct).toBe(expected);
    expect(data.final_correct).toBe(expected);
  });

  it.each([
    ["yes", "no", true, false],
    ["no", "yes", false, true],
    ["no", "no", false, false],
  ])("changed: accepts first=%s, final=%s", (first, final, firstBool, finalBool) => {
    const data = dataOf({ changed: "yes", first_correct: first, final_correct: final });
    expect(data).toMatchObject({ changed: true, first_correct: firstBool, final_correct: finalBool });
  });

  it("changed: rejects first and final both right", () => {
    const result = parse({ changed: "yes", first_correct: "yes", final_correct: "yes" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(Object.keys(result.errors).length).toBeGreaterThan(0);
  });

  it.each([undefined, "", "maybe"])("changed: rejects final answer %j", (value) => {
    expectOnlyError({ changed: "yes", first_correct: "no", final_correct: value }, "final_correct");
  });
});

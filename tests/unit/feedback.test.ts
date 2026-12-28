import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

const load = async () => { vi.resetModules(); return import("../../prototype/api/feedback.mjs"); };
const good = { id: "abc-123", kind: "wrong", note: " the rate is off ", question: "dka", door: 2, screen: "play", page: "learn", checked: true, picks: ["A", "B"] };
const post = (body: unknown, origin: string | null = "https://mini.test") =>
  new Request("https://mini.test/api/feedback", {
    method: "POST",
    headers: { host: "mini.test", ...(origin && { origin }) },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
const sheet = vi.fn<(url: string, init: RequestInit) => Promise<Response>>();

describe("the Vercel function", () => {
  beforeEach(() => {
    vi.stubEnv("FEEDBACK_URL", "https://script.test/exec");
    vi.stubEnv("FEEDBACK_SECRET", "hush");
    vi.stubEnv("VERCEL_GIT_COMMIT_SHA", "0123456789abcdef");
    sheet.mockReset().mockImplementation(async () => Response.json({ saved: true }));
    vi.stubGlobal("fetch", sheet);
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

  test("passes on the known fields with the secret, and never returns it", async () => {
    const { POST } = await load();
    const res = await POST(post({ ...good, extra: "no", step: 9 }));
    expect([res.status, await res.text()]).toEqual([201, '{"saved":true}']);
    expect(JSON.parse(sheet.mock.calls[0][1].body as string)).toEqual({
      id: "abc-123", kind: "wrong", note: "the rate is off", question: "dka", door: 2, screen: "play", page: "learn",
      step: "", checked: true, picks: "A | B", version: "0123456", secret: "hush",
    });
  });

  test("refuses other sites and unusable notes", async () => {
    const { POST } = await load();
    for (const origin of [null, "null", "https://evil.test"]) expect((await POST(post(good, origin))).status).toBe(403);
    for (const bad of ["{", "null", { ...good, kind: "x" }, { ...good, id: "" }, { ...good, note: "x".repeat(1001) }, { ...good, kind: "idea", note: " " }, "x".repeat(8001)])
      expect((await POST(post(bad))).status).toBe(400);
    expect(sheet).not.toHaveBeenCalled();
  });

  test("counts only the sheet's own yes as saved", async () => {
    const { POST } = await load();
    for (const answer of [new Response("<html>Error</html>"), Response.json({ saved: false }), new Response("", { status: 500 })]) {
      sheet.mockResolvedValueOnce(answer);
      expect((await POST(post(good))).status).toBe(502);
    }
    sheet.mockRejectedValueOnce(new Error("down"));
    expect((await POST(post(good))).status).toBe(502);
    vi.stubEnv("FEEDBACK_SECRET", "");
    expect((await POST(post(good))).status).toBe(503);
  });

  test("stops after 30 notes in an hour", async () => {
    const { POST } = await load();
    for (let i = 0; i < 30; i++) expect((await POST(post(good))).status).toBe(201);
    expect((await POST(post(good))).status).toBe(429);
  });
});

describe("the sheet script", () => {
  /** Runs Code.gs against a sheet held in an array. */
  function script() {
    const rows: unknown[][] = [];
    const tab = {
      appendRow: (row: unknown[]) => rows.push(row),
      getLastRow: () => rows.length,
      getRange: (from: number, _: number, count: number) => ({ getValues: () => rows.slice(from - 1, from - 1 + count) }),
    };
    const context = {
      Date,
      PropertiesService: { getScriptProperties: () => ({ getProperty: () => "hush" }) },
      LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock: () => {} }) },
      SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: () => tab }), flush: () => {} },
      ContentService: { MimeType: { JSON: "json" }, createTextOutput: (text: string) => ({ setMimeType: () => JSON.parse(text) }) },
    };
    runInNewContext(readFileSync("feedback/Code.gs", "utf8"), context);
    const { doPost } = context as unknown as { doPost: (e: unknown) => { saved: boolean } };
    return { rows, send: (note: object) => doPost({ postData: { contents: JSON.stringify(note) } }).saved };
  }

  test("writes a row with text that can't run as a formula, once per id, and only with the secret", () => {
    const { rows, send } = script();
    expect(send({ id: "a", secret: "guess" })).toBe(false);
    const note = { id: "a", secret: "hush", kind: "idea", note: '=IMPORTDATA("http://x")', door: 1, checked: false };
    expect(send(note)).toBe(true);
    // A real sheet hides the apostrophe and returns the id without it.
    rows[1][1] = "a";
    expect(send(note)).toBe(true);
    expect(rows).toHaveLength(2);
    expect(rows[1][3]).toBe('\'=IMPORTDATA("http://x")');
  });

  test("stops at 100 rows in a day", () => {
    const { rows, send } = script();
    for (let i = 0; i < 100; i++) expect(send({ id: `n${i}`, secret: "hush" })).toBe(true);
    expect(send({ id: "late", secret: "hush" })).toBe(false);
    expect(rows).toHaveLength(101);
  });
});

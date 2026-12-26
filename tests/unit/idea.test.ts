import { afterEach, beforeEach, expect, test, vi } from "vitest";

const load = async () => { vi.resetModules(); return import("../../prototype/api/idea.mjs"); };
const post = (body: unknown, origin: string | null = "https://mini.test") =>
  new Request("https://mini.test/api/idea", {
    method: "POST",
    headers: { host: "mini.test", ...(origin && { origin }) },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
const github = vi.fn<(url: string, init: RequestInit) => Promise<Response>>();

beforeEach(() => {
  vi.stubEnv("IDEAS_TOKEN", "secret");
  github.mockReset().mockImplementation(async () => new Response("{}", { status: 201 }));
  vi.stubGlobal("fetch", github);
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

test("files the note as an issue", async () => {
  const { POST } = await load();
  expect((await POST(post({ idea: " hi @someone\n~~~~\n![x](http://a) ", question: "dka" }))).status).toBe(201);
  const [url, init] = github.mock.calls[0];
  expect(url).toBe("https://api.github.com/repos/sgurung183/NCLEX-Prep/issues");
  const { title, body } = JSON.parse(init.body as string);
  expect(title).toBe("Wish: hi @someone ~~~~ ![x](http://a)");
  expect(body.match(/~~~~/g)).toHaveLength(2);
  expect(body).toContain("Question: `dka`");
});

test("refuses other sites, bad notes and odd question names", async () => {
  const { POST } = await load();
  for (const origin of [null, "null", "https://evil.test"]) expect((await POST(post({ idea: "x" }, origin))).status).toBe(403);
  for (const bad of ["{", "null", { idea: "  " }, { idea: 5 }, { idea: "x".repeat(1501) }]) expect((await POST(post(bad))).status).toBe(400);
  expect(github).not.toHaveBeenCalled();
  await POST(post({ idea: "x", question: "`@a`" }));
  expect(JSON.parse(github.mock.calls[0][1].body as string).body).toContain("Not on a question.");
});

test("says so when it is not set up, when GitHub refuses, and when it can't be reached", async () => {
  const { GET, POST } = await load();
  expect(await GET().json()).toEqual({ ready: true });
  github.mockResolvedValueOnce(new Response("", { status: 401 }));
  const refused = await POST(post({ idea: "x" }));
  expect([refused.status, await refused.text()]).toEqual([502, '{"error":"not saved"}']);
  github.mockRejectedValueOnce(new Error("down"));
  expect((await POST(post({ idea: "x" }))).status).toBe(502);
  vi.stubEnv("IDEAS_TOKEN", "");
  expect(await GET().json()).toEqual({ ready: false });
  expect((await POST(post({ idea: "x" }))).status).toBe(503);
});

test("stops after 30 notes in an hour", async () => {
  const { POST } = await load();
  for (let i = 0; i < 30; i++) expect((await POST(post({ idea: "x" }))).status).toBe(201);
  expect((await POST(post({ idea: "x" }))).status).toBe(429);
});

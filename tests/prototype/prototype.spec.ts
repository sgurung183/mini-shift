import { expect, test as base, type Locator, type Page } from "@playwright/test";

// Question texts and answers always come from the page's own QUESTIONS, so rewording can't break a test.
type Split = { right: string[]; wrong: string[] };
type Q = {
  id: string; type: "pair" | "sata" | "one" | "order" | "bowtie"; question: string; skill: string;
  why: string; takeaway: string; sources: { title: string; url: string }[];
  stem: string; patients: Record<string, string>; options: string[];
  answer: string; answer2: string; why2: string; change: string;
  right: string[]; wrong: string[]; steps: string[]; credit?: { title: string; url: string; changes: string; book?: string };
  conditions: Split; actions: Split; monitor: Split;
};
type Pick = { v: string; k?: string };
type Mode = "full" | "partial" | "wrong";
type Prog = Record<string, { box: number; due: number }>;
type Saved = { prog: Prog; round: null | { ids: string[]; at: number; results: { id: string; got: number }[]; cur: { picked: unknown } }; view: string };
declare const QUESTIONS: Q[];

const KEY = "quick-rounds-1";
const DAY = 86_400_000;
const NOW = new Date("2026-06-10T15:00:00-04:00");
const PARTS = ["actions", "conditions", "monitor"] as const;
const TYPES = ["pair", "sata", "one", "order", "bowtie"] as const;

const test = base.extend<{ problems: string[] }>({
  // Every test fails on an uncaught error or a console error. The web font is stubbed so runs are offline.
  problems: [async ({ page }, use) => {
    const problems: string[] = [];
    page.on("pageerror", (e) => problems.push(`uncaught: ${e.message}`));
    page.on("console", (m) => { if (m.type() === "error" && !m.location().url.endsWith("/favicon.ico")) problems.push(`console: ${m.text()}`); });
    await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.fulfill({ contentType: "text/css", body: "" }));
    await page.clock.setFixedTime(NOW);
    await use(problems);
    expect(problems, "page errors").toEqual([]);
  }, { auto: true }],
});

const btn = (page: Page, name: string | RegExp) => page.getByRole("button", { name, exact: typeof name === "string" });
const check = (page: Page) => btn(page, "Check");
const next = (page: Page) => btn(page, /^(Next door|Give report)$/);
const twist = (page: Page) => btn(page, "Now one thing changes");
const guess = (page: Page) => page.locator("main [data-act=guess]");
const optionButtons = (page: Page) => page.locator("main .opts button");
const option = (page: Page, { v, k }: Pick) =>
  page.locator(`main .opts button[data-v=${JSON.stringify(v)}]${k ? `[data-k="${k}"]` : ""}`);
const questions = (page: Page) => page.evaluate(() => QUESTIONS);
const saved = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), KEY) as Promise<Saved>;
const html = (page: Page) => page.locator("#app").innerHTML();
const midnightIn = (page: Page, days: number) =>
  page.evaluate((n) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d.getTime(); }, days);

/** Presses the page buttons from inside the page, which is much faster. "turning pages" uses real clicks. */
const turn = (page: Page, by: number) => page.evaluate((by) => {
  for (let i = 0; i < Math.abs(by); i++) document.querySelector<HTMLElement>(`.foot [data-act=turn][data-v="${Math.sign(by)}"]:not(:disabled)`)?.click();
}, by);
/** Turns pages, either way, until the element is on the open page. */
async function show(page: Page, target: Locator) {
  const by = await target.first().evaluate((e) => {
    const all = [...document.querySelectorAll<HTMLElement>("main .page")];
    return all.indexOf(e.closest<HTMLElement>(".page")!) - all.findIndex((p) => !p.hidden);
  });
  await turn(page, by);
}
async function lastPage(page: Page) {
  await turn(page, 99);
}
/** Clicks something on a page, or a button that waits on the last page. */
async function tap(page: Page, target: Locator) { await show(page, target); await target.click(); }
async function finish(page: Page, target: Locator) { await lastPage(page); await target.click(); }

/** The question on screen, recognised by its text. */
async function current(page: Page): Promise<Q> {
  const text = (await page.locator("main .chart").first().textContent())!;
  const q = (await questions(page)).find((x) => (x.type === "pair" ? text.includes(x.patients.A) : text.includes(x.stem)));
  expect(q, `no question matches: ${text}`).toBeTruthy();
  return q!;
}
async function seed(page: Page, prog: Prog) {
  await page.goto("/index.html");
  await page.evaluate(([k, p]) => localStorage.setItem(k as string, JSON.stringify({ prog: p, round: null, view: "home" })), [KEY, prog] as const);
  await page.reload();
}
/** Opens a question through the real Start button, by making it the only overdue one. */
async function open(page: Page, want: string) {
  await page.goto("/index.html");
  const q = (await questions(page)).find((x) => x.id === want || x.type === want)!;
  await seed(page, { [q.id]: { box: 0, due: NOW.getTime() - DAY } });
  await btn(page, "Start shift").click();
  expect((await current(page)).id).toBe(q.id);
  return q;
}

const other = (q: Q, not: string) => q.options.find((o) => o !== not)!;
function picksFor(q: Q, mode: Mode, half: 1 | 2 = 1): Pick[] {
  if (q.type === "pair") {
    const answer = half === 1 ? q.answer : q.answer2;
    const right = mode === "full" || (mode === "partial" && half === 1);
    return [{ v: right ? answer : other(q, answer) }];
  }
  if (q.type === "one") return [{ v: mode === "full" ? q.right[0] : q.wrong[0] }];
  if (q.type === "sata") {
    if (mode === "full") return q.right.map((v) => ({ v }));
    return mode === "partial" ? [...q.right, q.wrong[0]].map((v) => ({ v })) : q.wrong.map((v) => ({ v }));
  }
  if (q.type === "order") {
    const s = [...q.steps];
    if (mode === "wrong") s.push(s.shift()!);
    if (mode === "partial") [s[0], s[1]] = [s[1], s[0]];
    return s.map((v) => ({ v }));
  }
  return PARTS.flatMap((k) => {
    const n = q[k].right.length;
    const from = mode === "full" ? q[k].right : mode === "wrong" ? q[k].wrong : k === "conditions" ? q[k].wrong : [q[k].right[0], ...q[k].wrong];
    return from.slice(0, n).map((v) => ({ v, k }));
  });
}
function points(q: Q, mode: Mode) {
  const of = q.type === "pair" ? 2 : q.type === "sata" ? q.right.length : q.type === "order" || q.type === "one" ? 1 : 5;
  const some = { pair: 1, sata: q.type === "sata" ? q.right.length - 1 : 0, one: 0, order: 0, bowtie: 2 }[q.type];
  return { got: mode === "full" ? of : mode === "wrong" ? 0 : some, of };
}
async function choose(page: Page, picks: Pick[]) {
  for (const p of picks) await tap(page, option(page, p));
}
async function answer(page: Page, q: Q, mode: Mode) {
  await choose(page, picksFor(q, mode));
  await finish(page, check(page));
  if (q.type !== "pair") return;
  await finish(page, twist(page));
  await choose(page, picksFor(q, mode, 2));
  await finish(page, check(page));
}
/** Plays the round on screen to its end and returns the question ids in the order served. */
async function playRound(page: Page, mode: Mode | ((q: Q) => Mode) = "full") {
  const ids: string[] = [];
  for (let i = 0; i < 5; i++) {
    const q = await current(page);
    ids.push(q.id);
    await answer(page, q, typeof mode === "function" ? mode(q) : mode);
    await finish(page, next(page));
  }
  await expect(page.getByRole("heading", { level: 1 })).toContainText("shift");
  return ids;
}
async function expectLabels(page: Page, q: Q, picks: Pick[], half: 1 | 2 = 1) {
  if (q.type === "order") {
    for (const [i, step] of q.steps.entries()) {
      const at = picks.findIndex((p) => p.v === step);
      const row = optionButtons(page).nth(i);
      await expect(row).toContainText(step);
      await expect(row.locator(".tag")).toHaveText(at === i ? "Correct" : `You put ${at + 1}`);
    }
    return;
  }
  const groups: { k?: string; right: string[]; all: string[] }[] =
    q.type === "pair" ? [{ right: [half === 1 ? q.answer : q.answer2], all: q.options }]
    : q.type === "sata" || q.type === "one" ? [{ right: q.right, all: [...q.right, ...q.wrong] }]
    : PARTS.map((k) => ({ k, right: q[k].right, all: [...q[k].right, ...q[k].wrong] }));
  for (const g of groups) for (const v of g.all) {
    const on = picks.some((p) => p.v === v && p.k === g.k);
    // A checked bow-tie keeps only the picks and the right answers.
    if (q.type === "bowtie" && !on && !g.right.includes(v)) { await expect(option(page, { v, k: g.k })).toHaveCount(0); continue; }
    const label = g.right.includes(v) ? (on ? "Correct" : "Missed") : on ? "Not this one" : null;
    const tag = option(page, { v, k: g.k }).locator(".tag");
    if (label) await expect(tag, `${v}`).toHaveText(label); else await expect(tag, `${v}`).toHaveCount(0);
  }
}
async function expectLocked(page: Page) {
  const before = await html(page);
  for (const b of await optionButtons(page).all()) {
    await expect(b).toBeDisabled();
    await b.dispatchEvent("click");
  }
  expect(await html(page)).toBe(before);
  await expect(check(page)).toHaveCount(0);
}

test.describe("answering and scoring", () => {
  for (const type of TYPES) for (const mode of ["full", "partial", "wrong"] as const) {
    test(`${type}, ${mode}`, async ({ page }) => {
      const q = await open(page, type);
      const picks = picksFor(q, mode);
      await lastPage(page);
      await expect(check(page)).toBeDisabled();
      for (const [i, p] of picks.entries()) {
        await tap(page, option(page, p));
        await lastPage(page);
        const complete = type === "sata" || i === picks.length - 1;
        await expect(check(page)).toBeEnabled({ enabled: complete });
      }
      await finish(page, check(page));
      let last = picks;
      if (type === "pair") {
        await expectLabels(page, q, picks);
        await expectLocked(page);
        await expect(page.locator("main")).toContainText(q.why);
        await expect(guess(page)).toHaveCount(0);
        await finish(page, twist(page));
        await expect(page.locator("main :is(.change, .loud)")).toContainText(q.change);
        await lastPage(page);
        await expect(check(page)).toBeDisabled();
        last = picksFor(q, mode, 2);
        await choose(page, last);
        await finish(page, check(page));
      }
      await expectLabels(page, q, last, 2);
      await expectLocked(page);
      const fb = page.locator("main");
      await expect(fb).toContainText(type === "pair" ? q.why2 : q.why);
      await expect(fb).toContainText(q.takeaway);
      await tap(page, fb.locator("summary"));
      for (const s of q.sources) await expect(fb.getByRole("link", { name: s.title, exact: true })).toHaveAttribute("href", s.url);
      await expect(guess(page)).toHaveCount(mode === "full" ? 1 : 0);

      const { got, of } = points(q, mode);
      expect((await saved(page)).round!.results).toMatchObject([{ id: q.id, got, of }]);
      await finish(page, next(page));
      for (let i = 1; i < 5; i++) { await answer(page, await current(page), "full"); await finish(page, next(page)); }
      await expect(page.getByText(`${got === of ? 5 : 4} of 5 call lights off.`)).toBeVisible();
      const row = page.locator(".list li").first();
      await expect(row).toContainText(q.skill);
      await expect(row).toContainText(got === of ? "Right" : `${got} of ${of}`);
      await expect(row).toContainText(got === of ? "Back in 3 days" : "Back tomorrow");
    });
  }

  test("sata takes a point off per wrong pick and never goes below zero", async ({ page }) => {
    for (const [r, w] of [[1, 0], [2, 1], [1, 1], [1, 2], [0, 1], [0, 3], [3, 3]]) {
      const q = await open(page, "sata");
      await choose(page, [...q.right.slice(0, r), ...q.wrong.slice(0, w)].map((v) => ({ v })));
      await finish(page, check(page));
      await expect(page.locator("#result"), `${r} right, ${w} wrong`).toHaveText(`${Math.max(0, r - w)} of ${q.right.length} points`);
    }
  });

  test("a pair with only the second half right scores 1 of 2", async ({ page }) => {
    const q = await open(page, "pair");
    await tap(page, option(page, { v: other(q, q.answer) }));
    await finish(page, check(page));
    await finish(page, twist(page));
    await tap(page, option(page, { v: q.answer2 }));
    await finish(page, check(page));
    await expect(guess(page)).toHaveCount(0);
    expect((await saved(page)).round!.results[0].got).toBe(1);
  });

  test("sata: taking the last pick back disables Check again", async ({ page }) => {
    const q = await open(page, "sata");
    await tap(page, option(page, { v: q.wrong[0] }));
    await tap(page, option(page, { v: q.wrong[0] }));
    await expect(check(page)).toBeDisabled();
  });

  test("order: undoing a step renumbers the rest", async ({ page }) => {
    const q = await open(page, "order");
    await choose(page, q.steps.map((v) => ({ v })));
    await tap(page, option(page, { v: q.steps[0] }));
    await expect(check(page)).toBeDisabled();
    await expect(option(page, { v: q.steps[1] }).locator(".num")).toHaveText("1");
    await expect(option(page, { v: q.steps[0] }).locator(".num")).toHaveText("");
  });

  test("bow-tie: limits per column, the condition swaps, a third action is refused", async ({ page }) => {
    const q = await open(page, "bowtie");
    await choose(page, [{ v: q.conditions.wrong[0], k: "conditions" }, { v: q.conditions.right[0], k: "conditions" }]);
    await expect(page.locator('[data-k="conditions"][aria-pressed="true"]')).toHaveCount(1);
    await expect(option(page, { v: q.conditions.right[0], k: "conditions" })).toHaveAttribute("aria-pressed", "true");
    for (const k of ["actions", "monitor"] as const) {
      await choose(page, [...q[k].right, q[k].wrong[0]].map((v) => ({ v, k })));
      await expect(page.locator(`[data-k="${k}"][aria-pressed="true"]`)).toHaveCount(2);
      await expect(option(page, { v: q[k].wrong[0], k })).toHaveAttribute("aria-pressed", "false");
    }
    await finish(page, check(page));
    await expect(page.locator("#result")).toHaveText("Right");
  });

  test("every question in the set can be answered fully right", async ({ page }) => {
    await page.goto("/index.html");
    for (const { id } of await questions(page)) {
      const q = await open(page, id);
      await answer(page, q, "full");
      await expect(guess(page), id).toHaveCount(1);
    }
  });
});

test.describe("scheduling", () => {
  test("right answers in a row come back after 3, 7, 14, 30, 30 days, a miss after 1", async ({ page }) => {
    const q = await open(page, "sata");
    let day = NOW.getTime();
    for (const [mode, days] of [["full", 3], ["full", 7], ["full", 14], ["full", 30], ["full", 30], ["wrong", 1], ["full", 3], ["partial", 1]] as const) {
      expect((await current(page)).id).toBe(q.id);
      await answer(page, q, mode);
      const { due } = (await saved(page)).prog[q.id];
      expect(due, `after ${mode}, ${days} days`).toBe(await midnightIn(page, days));
      expect(due).toBeGreaterThan(day);
      // One millisecond early it is not ready. At local midnight it is, and it leads the next round.
      await page.clock.setFixedTime(due - 1);
      await page.reload();
      await expect(page.locator(".home")).not.toContainText("ready to come back");
      await page.clock.setFixedTime(due);
      await page.reload();
      await expect(page.locator(".home")).toContainText("1 question is ready to come back");
      await btn(page, "Start a new shift instead").click();
      day = due;
    }
  });

  test("a guess comes back tomorrow, and taking it back restores the wait", async ({ page }) => {
    const q = await open(page, "order");
    await answer(page, q, "full");
    for (const [pressed, days] of [["true", 1], ["false", 3], ["true", 1]] as const) {
      await tap(page, guess(page));
      await expect(guess(page)).toHaveAttribute("aria-pressed", pressed);
      expect((await saved(page)).prog[q.id].due).toBe(await midnightIn(page, days));
    }
    await finish(page, next(page));
    for (let i = 1; i < 5; i++) { await answer(page, await current(page), "full"); await finish(page, next(page)); }
    await expect(page.locator(".list li").first()).toContainText("Guessed");
    await expect(page.locator(".list li").first()).toContainText("Back tomorrow");
  });

  for (const [name, at] of [["spring", "2026-03-07T23:30:00-05:00"], ["autumn", "2026-10-31T23:30:00-04:00"]]) {
    test(`local midnight holds across the ${name} clock change`, async ({ page }) => {
      await page.clock.setFixedTime(new Date(at));
      await page.goto("/index.html");
      await btn(page, "Start shift").click();
      await playRound(page, (q) => (q.type === "pair" ? "wrong" : "full"));
      const s = await saved(page);
      for (const [i, r] of s.round!.results.entries()) {
        const days = r.got ? 3 : 1;
        expect(s.prog[r.id].due).toBe(await midnightIn(page, days));
        await expect(page.locator(".list li").nth(i)).toContainText(days === 1 ? "Back tomorrow" : "Back in 3 days");
      }
    });
  }
});

test.describe("what a round serves", () => {
  test("rounds cover every question in file order, then the misses come back first", async ({ page }) => {
    await page.goto("/index.html");
    const all = (await questions(page)).map((q) => q.id);
    expect(all.length % 5).toBe(0);
    await btn(page, "Start shift").click();
    const seen: string[] = [];
    let second: string[] = [];
    for (let i = 0; i < all.length / 5; i++) {
      if (i) await finish(page, btn(page, "Another shift"));
      const ids = await playRound(page, i === 1 ? "wrong" : "full");
      if (i === 1) second = ids;
      seen.push(...ids);
    }
    expect(seen).toEqual(all);
    // Same day: nothing is due and nothing is new, so the soonest due (round 2, all missed) come up.
    await finish(page, btn(page, "Done for now"));
    await expect(page.locator(".home")).toContainText("Nothing is due today");
    await btn(page, "Start shift").click();
    expect((await saved(page)).round!.ids).toEqual(second);
  });

  test("overdue first by how long, then unseen, then soonest due", async ({ page }) => {
    await page.goto("/index.html");
    const ids = (await questions(page)).map((q) => q.id);
    const t = NOW.getTime();
    const prog: Prog = Object.fromEntries(ids.map((id, i) => [id, { box: 1, due: t + (ids.length + 1 - i) * DAY }]));
    prog[ids[2]].due = t - DAY;
    prog[ids[9]].due = t - 5 * DAY;
    delete prog[ids[6]];
    await seed(page, prog);
    await expect(page.locator(".home")).toContainText("2 questions are ready");
    await btn(page, "Start shift").click();
    expect((await saved(page)).round!.ids).toEqual([ids[9], ids[2], ids[6], ids.at(-1), ids.at(-2)]);
  });
});

test.describe("reloading", () => {
  const reloadAndResume = async (page: Page, at: number) => {
    const before = await html(page);
    const state = await saved(page);
    await page.reload();
    await btn(page, `Continue at door ${at}`).click();
    expect(await html(page)).toBe(before);
    const now = await saved(page);
    expect(now.round).toEqual(state.round);
    expect(now.prog).toEqual(state.prog);
  };
  for (const type of TYPES) {
    test(`${type}: half-answered, then after Check`, async ({ page }) => {
      const q = await open(page, type);
      const picks = picksFor(q, "partial");
      await choose(page, picks.slice(0, Math.max(1, picks.length - 1)));
      await reloadAndResume(page, 1);
      await choose(page, picks.slice(Math.max(1, picks.length - 1)));
      await finish(page, check(page));
      await reloadAndResume(page, 1);
      if (type === "pair") {
        await finish(page, twist(page));
        await reloadAndResume(page, 1);
        await choose(page, picksFor(q, "partial", 2));
        await reloadAndResume(page, 1);
        await finish(page, check(page));
        await reloadAndResume(page, 1);
      }
      expect((await saved(page)).round!.results).toHaveLength(1);
      await finish(page, next(page));
      await reloadAndResume(page, 2);
    });
  }

  test("a guess mark survives a reload and still toggles", async ({ page }) => {
    const q = await open(page, "sata");
    await answer(page, q, "full");
    await tap(page, guess(page));
    await reloadAndResume(page, 1);
    await tap(page, guess(page));
    expect((await saved(page)).prog[q.id].due).toBe(await midnightIn(page, 3));
  });

  test("on the end screen: home offers Start, nothing is counted twice", async ({ page }) => {
    await page.goto("/index.html");
    await btn(page, "Start shift").click();
    const ids = await playRound(page, "partial");
    const { prog } = await saved(page);
    await page.reload();
    await expect(btn(page, "Start shift")).toBeVisible();
    await expect(btn(page, /Continue/)).toHaveCount(0);
    expect((await saved(page)).prog).toEqual(prog);
    await btn(page, "Start shift").click();
    expect((await saved(page)).round!.ids.filter((id) => ids.includes(id))).toEqual([]);
  });

  test("Pause and Continue keep the question", async ({ page }) => {
    const q = await open(page, "sata");
    await tap(page, option(page, { v: q.right[0] }));
    const before = await html(page);
    await btn(page, "Pause").click();
    await btn(page, "Continue at door 1").click();
    expect(await html(page)).toBe(before);
  });
});

test.describe("rapid double clicks", () => {
  // A real double click: the second press lands on whatever is under the pointer by then.
  const dbl = async (page: Page, target: Locator) => {
    await target.scrollIntoViewIfNeeded();
    const b = (await target.boundingBox())!;
    await page.mouse.dblclick(b.x + b.width / 2, b.y + b.height / 2);
  };
  for (const [width, height] of [[390, 844], [390, 664], [1280, 800]]) {
    test(`on Check and Next, ${width}x${height}`, async ({ page }) => {
      test.setTimeout(90_000);
      await page.setViewportSize({ width, height });
      await page.goto("/index.html");
      for (const { id } of await questions(page)) {
        const q = await open(page, id);
        await choose(page, picksFor(q, "full"));
        await lastPage(page);
        await dbl(page, check(page));
        if (q.type === "pair") {
          await expect.soft(twist(page), `${id}: Check twice must leave the first explanation showing`).toBeVisible({ timeout: 300 });
          if (await twist(page).count()) await finish(page, twist(page));
          await choose(page, picksFor(q, "full", 2));
          await lastPage(page);
          await dbl(page, check(page));
        }
        let s = await saved(page);
        expect.soft({ at: s.round!.at, n: s.round!.results.length }, `${id}: Check twice must stay on the result`).toEqual({ at: 0, n: 1 });
        expect.soft(s.prog[id].due, `${id}: Check twice must not mark a guess`).toBe(await midnightIn(page, 3));
        if (s.round!.at !== 0) continue;
        await lastPage(page);
        await dbl(page, next(page));
        s = await saved(page);
        expect.soft({ at: s.round!.at, n: s.round!.results.length }, `${id}: Next twice must move one question`).toEqual({ at: 1, n: 1 });
        await expect.soft(page.locator('main [aria-pressed="true"]'), `${id}: Next twice must not answer the next question`).toHaveCount(0);
      }
    });
  }
});

test.describe("broken storage", () => {
  const id = "PLACEHOLDER";
  const bad: Record<string, string> = {
    "not JSON": "{oops", "null": "null", "a number": "42", "a string": '"hi"', "an array": "[]", "an empty object": "{}",
    "prog null": '{"prog":null,"round":null}',
    "an unknown question": '{"prog":{"gone":{"box":1,"due":1}},"round":{"ids":["gone"],"at":0},"view":"play"}',
    "a null prog entry": `{"prog":{"${id}":null},"round":null}`,
    "a round whose ids is not a list": '{"prog":{},"round":{"ids":"abc"}}',
    "an empty round": '{"prog":{},"round":{}}',
    "a round with no current question": `{"prog":{},"round":{"ids":["${id}"],"at":0},"view":"play"}`,
  };
  for (const [name, value] of Object.entries(bad)) {
    test(`corrupt: ${name}`, async ({ page }) => {
      await page.goto("/index.html");
      await page.evaluate(([k, v]) => localStorage.setItem(k, v.replace("PLACEHOLDER", QUESTIONS[0].id)), [KEY, value]);
      await page.reload();
      await btn(page, /^(Start shift|Continue at door 1)$/).click();
      await answer(page, await current(page), "full");
      await expect(page.locator("#result")).toHaveText("Right");
    });
  }
  test("localStorage that throws on every access", async ({ page }) => {
    await page.addInitScript(() => Object.defineProperty(window, "localStorage", { get() { throw new DOMException("denied", "SecurityError"); } }));
    await page.goto("/index.html");
    await btn(page, "Start shift").click();
    const first = await playRound(page, "full");
    await finish(page, btn(page, "Another shift"));
    expect(await playRound(page, "full")).not.toEqual(first);
  });
  test("localStorage that is full", async ({ page }) => {
    await page.addInitScript(() => { Storage.prototype.setItem = () => { throw new DOMException("full", "QuotaExceededError"); }; });
    await page.goto("/index.html");
    await btn(page, "Start shift").click();
    await playRound(page, "full");
  });
});

test("keyboard only: a whole round, focus never lost", async ({ page }) => {
  await page.goto("/index.html");
  const focused = () => page.evaluate(() => {
    const e = document.activeElement as HTMLElement;
    return { tag: e.tagName, id: e.id, v: e.dataset.v ?? "", k: e.dataset.k ?? "", text: e.textContent!.trim() };
  });
  const tabTo = async (hit: (f: Awaited<ReturnType<typeof focused>>) => boolean, what: string, key = "Tab") => {
    for (let i = 0; i < 40; i++) {
      await page.keyboard.press(key);
      if (hit(await focused())) {
        const o = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
        expect(o, `${what} shows a focus ring`).not.toBe("none");
        return;
      }
    }
    throw new Error(`Tab never reached ${what}`);
  };
  const flipTo = async (target: Locator | null) => {
    for (let i = 0; i < 12; i++) {
      const by = await page.evaluate((e) => {
        const all = [...document.querySelectorAll<HTMLElement>("main .page")];
        return (e ? all.indexOf(e.closest<HTMLElement>(".page")!) : all.length - 1) - all.findIndex((p) => !p.hidden);
      }, target ? await target.elementHandle() : null);
      if (!by) return;
      await page.keyboard.press(by > 0 ? "ArrowRight" : "ArrowLeft");
      expect(await page.evaluate(() => !!document.activeElement!.closest("main .page:not([hidden])")), "focus follows the page").toBe(true);
    }
  };
  const last = async (text: string) => { await flipTo(null); await press(text); };
  const press = async (text: string) => { await tabTo((f) => f.tag === "BUTTON" && f.text === text, text); await page.keyboard.press("Enter"); };
  const pickAll = async (picks: Pick[]) => {
    for (const p of picks) {
      const hit = (f: { v: string; k: string }) => f.v === p.v && f.k === (p.k ?? "");
      // Options are shuffled, so the next one may be above or below.
      await flipTo(option(page, p));
      await page.locator("main .page:not([hidden])").focus();
      await tabTo(hit, p.v);
      await page.keyboard.press("Space");
      expect(hit(await focused()), `focus stays on ${p.v}`).toBe(true);
    }
  };
  const onResult = async () => {
    expect((await focused()).id).toBe("result");
    await expect(page.locator("#result")).toBeInViewport();
  };
  await press("Start shift");
  for (let i = 0; i < 5; i++) {
    expect(["H2", "SECTION"]).toContain((await focused()).tag);
    const q = await current(page);
    await pickAll(picksFor(q, "full"));
    await last("Check");
    await onResult();
    if (q.type === "pair") {
      await last("Now one thing changes");
      expect(["H2", "SECTION"]).toContain((await focused()).tag);
      await pickAll(picksFor(q, "full", 2));
      await last("Check");
      await onResult();
    }
    await flipTo(guess(page));
    await press("I guessed, bring it back sooner");
    expect((await focused()).text).toBe("I guessed, bring it back sooner");
    await press(i === 4 ? "Give report" : "Next door");
  }
  expect((await focused()).tag).toBe("H1");
  await last("Another shift");
  expect(["H2", "SECTION"]).toContain((await focused()).tag);
  await tabTo((f) => f.text === "Pause", "Pause", "Shift+Tab");
  await page.keyboard.press("Enter");
  expect((await focused()).tag).toBe("H1");
  await press("Continue at door 1");
  expect(["H2", "SECTION"]).toContain((await focused()).tag);
});

/** Visits home, every question (blank, picked, checked both ways) and the end screen. */
async function tour(page: Page, one: (where: string) => Promise<void>) {
  const look = async (where: string) => {
    const pages = await page.locator("main .page").count();
    if (!pages) return one(where);
    for (let i = 0; i < pages; i++) { await show(page, page.locator("main .page").nth(i)); await one(`${where}, page ${i + 1}`); }
  };
  await page.goto("/index.html");
  const all = await questions(page);
  await look("home");
  for (const mode of ["wrong", "full"] as const) for (const { id } of all) {
    const q = await open(page, id);
    const at = `${q.type} ${id}`;
    if (mode === "wrong") await look(`${at}, blank`);
    await choose(page, picksFor(q, mode));
    if (mode === "wrong") await look(`${at}, picked`);
    await finish(page, check(page));
    if (q.type === "pair") {
      await look(`${at}, first half ${mode}`);
      await finish(page, twist(page));
      if (mode === "wrong") await look(`${at}, changed`);
      await choose(page, picksFor(q, mode, 2));
      await finish(page, check(page));
    }
    await page.locator("main details").evaluate((d) => { (d as HTMLDetailsElement).open = true; });
    await look(`${at}, checked ${mode}`);
    if (mode === "full") { await tap(page, guess(page)); await look(`${at}, guessed`); }
  }
  await btn(page, "Pause").click();
  await look("home with a round open");
  await btn(page, "Start a new shift instead").click();
  await playRound(page, "partial");
  await look("end");
}

for (const width of [320, 360, 390, 700, 1280]) {
  test(`layout at ${width}px: no sideways scroll, nothing clipped`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height: 800 });
    const found: string[] = [];
    const look = async (where: string) => {
      const bad = await page.evaluate(() => {
        const out: string[] = [], w = document.documentElement.clientWidth;
        window.scrollTo(9999, window.scrollY);
        if (window.scrollX) out.push("page scrolls sideways");
        window.scrollTo(0, window.scrollY);
        // The body clips overflow, so also look for anything past the edge.
        for (const e of document.querySelectorAll<HTMLElement>("#app *:not(svg, svg *)")) {
          const r = e.getBoundingClientRect();
          if (r.width && (r.left < -0.5 || r.right > w + 0.5)) out.push(`past the edge: ${e.tagName} ${e.textContent!.slice(0, 40)}`);
          if (e.scrollWidth > e.clientWidth + 1 && e.clientWidth && !e.querySelector("svg") && !e.closest("button")) out.push(`overflows: ${e.tagName} ${e.textContent!.slice(0, 40)}`);
        }
        for (const b of document.querySelectorAll("button")) {
          const box = b.getBoundingClientRect(), text = document.createRange();
          text.selectNodeContents(b);
          for (const r of text.getClientRects())
            if (r.left < box.left || r.right > box.right + 0.5 || r.top < box.top - 0.5 || r.bottom > box.bottom + 0.5) { out.push(`text outside its button: ${b.textContent!.slice(0, 40)}`); break; }
          // Measure the words, not their boxes: a squeezed box lets its text run into the next one.
          const words = [...b.children].map((c) => { text.selectNodeContents(c); return text.getBoundingClientRect(); });
          if (words.some((r, i) => i && r.width && r.left < words[i - 1].right && r.top < words[i - 1].bottom - 1)) out.push(`words overlap: ${[...b.children].map((c) => c.textContent).join(" | ")}`);
        }
        return out;
      });
      found.push(...bad.map((b) => `${where}: ${b}`));
    };
    await tour(page, look);
    // Each answer button of a pair gets its own label, so try every one in both halves.
    for (const { id, options } of (await questions(page)).filter((q) => q.type === "pair")) for (const v of options) {
      await open(page, id);
      await tap(page, option(page, { v }));
      await finish(page, check(page));
      await look(`${id}, first half ${v}`);
      await finish(page, twist(page));
      await tap(page, option(page, { v }));
      await finish(page, check(page));
      await look(`${id}, second half ${v}`);
    }
    expect(found).toEqual([]);
  });
}

for (const [system, theme] of [["light", null], ["dark", null], ["light", "dark"], ["dark", "light"]] as const) {
  test(`contrast: system ${system}, data-theme ${theme ?? "unset"}`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.emulateMedia({ colorScheme: system });
    if (theme) await page.addInitScript((t) => {
      new MutationObserver((_, o) => { if (document.documentElement) { document.documentElement.dataset.theme = t; o.disconnect(); } }).observe(document, { childList: true });
    }, theme);
    const found = new Set<string>();
    await tour(page, async (where) => {
      const { bad, page: bg } = await page.evaluate(() => {
        const ctx = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true })!;
        const over = (colours: string[]) => {
          ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, 1, 1);
          for (const c of colours) { ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1); }
          return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3);
        };
        const lum = (rgb: number[]) => {
          const [r, g, b] = rgb.map((v) => { const s = v / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; });
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        const bad: string[] = [];
        const walk = document.createTreeWalker(document.getElementById("app")!, NodeFilter.SHOW_TEXT);
        while (walk.nextNode()) {
          const e = walk.currentNode.parentElement!;
          if (!walk.currentNode.textContent!.trim() || !e.getClientRects().length) continue;
          // Drawn text sits on a fixed white label. An unavailable Check button is exempt under WCAG 1.4.3.
          if (e.closest("svg") || e.closest(".go:disabled")) continue;
          const layers: string[] = [];
          for (let n: Element | null = e; n; n = n.parentElement) layers.unshift(getComputedStyle(n).backgroundColor);
          const ink = getComputedStyle(e).color;
          const a = lum(over([...layers, ink])), b = lum(over(layers));
          const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
          if (ratio < 4.5) bad.push(`${ratio.toFixed(2)} ${ink} "${e.textContent!.trim().slice(0, 30)}"`);
        }
        return { bad, page: lum(over([getComputedStyle(document.body).backgroundColor])) };
      });
      for (const b of bad) found.add(`${where}: ${b}`);
      expect(bg > 0.5, `${where} uses the ${theme ?? system} palette`).toBe((theme ?? system) === "light");
    });
    expect([...found]).toEqual([]);
  });
}

test("adapted questions show the credit, license and changes", async ({ page }) => {
  await page.goto("/index.html");
  const adapted = (await questions(page)).filter((q) => q.credit);
  expect(adapted.length).toBeGreaterThan(0);
  for (const q of adapted) {
    await open(page, q.id);
    await answer(page, q, "full");
    const fb = page.locator("main");
    await expect(fb).toContainText("Open RN and Chippewa Valley Technical College");
    await expect(fb).toContainText(q.credit!.book ?? "Nursing Management and Professional Concepts 2e");
    await expect(fb).toContainText(q.credit!.changes);
    await tap(page, fb.locator("summary"));
    await expect(fb.getByRole("link", { name: "CC BY 4.0" })).toHaveAttribute("href", "https://creativecommons.org/licenses/by/4.0/");
  }
});

test("every question has a drawing with a description", async ({ page }) => {
  await page.goto("/index.html");
  for (const q of await questions(page)) {
    await open(page, q.id);
    const art = page.locator("main .comic svg");
    expect(await art.count(), q.id).toBeGreaterThan(0);
    for (const label of await art.evaluateAll((all) => all.map((e) => e.getAttribute("aria-label")))) expect(label, q.id).toMatch(/\w{3}/);
    expect(await page.locator("main").innerHTML(), q.id).not.toMatch(/undefined|NaN/);
  }
});

test.describe("I wish", () => {
  // Stands in for the page host: a small in-memory store.
  const host = (page: Page, { can = true, fail = false } = {}) => page.addInitScript(([can, fail]) => {
    const w = window as unknown as Record<string, unknown>;
    const docs: Record<string, unknown> = (w.docs = { "ideas/me": { notes: [{ at: "x", idea: "old", question: null }] } });
    const doc = (path: string) => ({
      get: async () => ({ exists: path in docs, data: () => docs[path], metadata: { fromCache: false } }),
      set: async (v: unknown) => { if (fail) throw { code: "invalid_argument" }; docs[path] = v; },
    });
    w.claude = { use: async (n: string) => (n === "db" ? { doc } : n === "user" ? { id: async () => "me", can: async () => can } : null) };
  }, [can, fail]);
  const box = (page: Page) => page.locator("#idea");

  test("the button is on every screen and stays in view while scrolling", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    await page.goto("/index.html");
    await expect(btn(page, "I wish…")).toBeInViewport();
    const q = (await questions(page))[0];
    await open(page, q.id);
    await answer(page, q, "full");
    await expect(btn(page, "I wish…")).toBeInViewport();
  });

  test("saves a note beside older ones, with the question, and goes back to the same place", async ({ page }) => {
    await host(page);
    await page.goto("/index.html");
    const q = (await questions(page))[0];
    await open(page, q.id);
    await answer(page, q, "full");
    await btn(page, "I wish…").click();
    await box(page).fill("have <b>night</b> shifts");
    await btn(page, "Send").click();
    await expect(page.getByRole("status")).toContainText("Saved");
    await expect(box(page)).toHaveValue("");
    const notes = await page.evaluate(() => (window as unknown as { docs: Record<string, { notes: { idea: string; question: string }[] }> }).docs["ideas/me"].notes);
    expect(notes.map((n) => [n.idea, n.question])).toEqual([["old", null], ["have <b>night</b> shifts", q.id]]);
    await btn(page, "Back").click();
    await expect(page.locator("main")).toContainText(q.takeaway);
  });

  test("someone who can't save copies the note instead", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await host(page, { can: false });
    await page.goto("/index.html");
    await btn(page, "I wish…").click();
    await box(page).fill("have sound");
    await btn(page, "Copy to send in a text").click();
    await expect(page.getByRole("status")).toContainText("Copied");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("Mini shift idea: have sound");
  });

  for (const [ready, status] of [[true, 201], [true, 502], [false, 0]] as const) {
    test(`on our own site: ${ready ? `answer ${status}` : "not set up"}`, async ({ page, problems }) => {
      const sent: unknown[] = [];
      await page.route("https://mini.test/**", async (route) => {
        const path = new URL(route.request().url()).pathname;
        if (path !== "/api/idea") return route.fulfill({ path: `prototype${path}` });
        if (route.request().method() === "GET") return route.fulfill({ json: { ready } });
        sent.push(route.request().postDataJSON());
        return route.fulfill({ status, json: {} });
      });
      await page.goto("https://mini.test/index.html");
      await btn(page, "I wish…").click();
      await box(page).fill("have sound");
      if (!ready) return expect(btn(page, "Copy to send in a text")).toBeVisible();
      await btn(page, "Send").click();
      await expect(page.getByRole("status")).toContainText(status === 201 ? "Saved" : "did not save");
      expect(sent).toEqual([{ idea: "have sound", question: null }]);
      await expect(box(page)).toHaveValue(status === 201 ? "" : "have sound");
      problems.length = 0; // The browser logs the 502 itself.
    });
  }

  test("a failed save keeps the words and offers the copy button", async ({ page }) => {
    await host(page, { fail: true });
    await page.goto("/index.html");
    await btn(page, "I wish…").click();
    await box(page).fill("have sound");
    await btn(page, "Send").click();
    await expect(page.getByRole("status")).toContainText("did not save");
    await expect(box(page)).toHaveValue("have sound");
    await expect(btn(page, "Copy to send in a text")).toBeEnabled();
  });

  test("an empty note is refused and a draft survives a reload as plain text", async ({ page }) => {
    await page.goto("/index.html");
    await btn(page, "I wish…").click();
    await btn(page, "Copy to send in a text").click();
    await expect(page.getByRole("status")).toHaveText("Write something first.");
    const nasty = "</textarea><img src=x onerror=alert(1)>";
    await box(page).fill(nasty);
    await page.reload();
    await btn(page, "I wish…").click();
    await expect(box(page)).toHaveValue(nasty);
    await expect(page.locator("img")).toHaveCount(0);
  });
});

// Sizes are what is left inside the app frame on a small laptop and on common phones.
for (const [width, height] of [[1280, 640], [1024, 700], [390, 700], [412, 760]]) {
  test(`pages fit without scrolling, ${width}x${height}`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height });
    const long: string[] = [];
    await tour(page, async (where) => {
      // Opening the source list is the reader's choice, so it may scroll.
      await page.locator("main details").evaluateAll((all) => all.forEach((d) => { (d as HTMLDetailsElement).open = false; }));
      const over = await page.evaluate(() => { const p = document.querySelector("main .page:not([hidden])"); return p ? p.scrollHeight - p.clientHeight : 0; });
      if (over > 1) long.push(`${where}: ${over}px`);
    });
    expect(long).toEqual([]);
  });
}

test.describe("turning pages", () => {
  test("the leaf turns, then only the new page is left", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await open(page, "pair");
    for (const [name, label] of [["Turn page", "Page 2 of 4"], ["Back", "Page 1 of 4"]]) {
      await btn(page, name).click();
      await expect(page.locator(".leaf")).toHaveCount(0);
      await expect(page.locator("main .page:not([hidden])")).toHaveAttribute("aria-label", label);
    }
    await btn(page, "Turn page").click();
    expect(await page.locator(".leaf[inert][aria-hidden=true]").count()).toBe(1);
  });

  test("a swipe turns, an up-and-down drag does not", async ({ page }) => {
    await open(page, "pair");
    const drag = (x: number, y: number) => page.evaluate(([x, y]) => {
      const el = document.querySelector("main .page:not([hidden])")!;
      const at = (clientX: number, clientY: number) => [{ clientX, clientY }];
      for (const [type, touches] of [["touchstart", at(200, 300)], ["touchend", at(200 + x, 300 + y)]] as const)
        el.dispatchEvent(Object.assign(new Event(type, { bubbles: true }), { touches, changedTouches: touches }));
    }, [x, y]);
    const at = page.locator(".count");
    await drag(-120, 10); await expect(at).toHaveText("2 / 4");
    await drag(-80, 200); await expect(at).toHaveText("2 / 4");
    await drag(120, 0); await expect(at).toHaveText("1 / 4");
    await drag(120, 0); await expect(at).toHaveText("1 / 4");
  });

  test("picks survive turning back, and resizing keeps the place", async ({ page }) => {
    const q = await open(page, "pair");
    await tap(page, option(page, { v: "A" }));
    await btn(page, "Back").click();
    await expect(page.locator(".count")).toHaveText("3 / 4");
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(page.locator(".count")).toHaveText("2 / 3");
    await expect(page.locator("main .page:not([hidden])")).toContainText(q.patients.B);
    await btn(page, "Turn page").click();
    await expect(option(page, { v: "A" })).toHaveAttribute("aria-pressed", "true");
  });
});

test.describe("a new shift", () => {
  test("asks first, then serves questions that were not in the unfinished one", async ({ page }) => {
    await page.goto("/index.html");
    await btn(page, "Start shift").click();
    const q = await current(page);
    await answer(page, q, "full");
    const old = (await saved(page)).round!.ids;
    await btn(page, "New shift").click();
    await btn(page, "Keep going").click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    expect((await saved(page)).round!.ids).toEqual(old);
    await btn(page, "New shift").click();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await btn(page, "New shift").click();
    await btn(page, "Start new shift").click();
    const { round, prog } = await saved(page);
    expect(round!.ids.filter((id) => old.includes(id))).toEqual([]);
    expect(round!.results).toEqual([]);
    expect(Object.keys(prog)).toEqual([q.id]);
    await btn(page, "New shift").click();
    await btn(page, "Start new shift").click();
    expect((await saved(page)).round!.ids.filter((id) => round!.ids.includes(id))).toEqual([]);
  });
});

test.describe("sound", () => {
  type Sound = { names: string[]; playing: string | null };
  const heard = (page: Page) => page.evaluate(() => {
    const s = (0, eval)("SOUND") as Sound;
    return { names: s.names.splice(0), music: s.playing };
  });

  test("each moment has its sound, and the music follows the story", async ({ page }) => {
    await page.goto("/index.html");
    expect(await heard(page)).toEqual({ names: [], music: null });
    const q = await open(page, "pair");
    expect(await heard(page)).toEqual({ names: ["call"], music: "calm" });
    await btn(page, "Turn page").click();
    expect((await heard(page)).names).toEqual(["page"]);
    await tap(page, option(page, { v: q.answer }));
    await heard(page);
    await check(page).click();
    expect(await heard(page)).toEqual({ names: ["right"], music: "calm" });
    await twist(page).click();
    expect(await heard(page)).toEqual({ names: ["alert"], music: "tense" });
    await tap(page, option(page, { v: other(q, q.answer2) }));
    await heard(page);
    await check(page).click();
    expect(await heard(page)).toEqual({ names: ["wrong"], music: "calm" });
    await btn(page, "Pause").click();
    expect((await heard(page)).music).toBeNull();
  });

  test("the lab call rings", async ({ page }) => {
    const q = await open(page, "critical-lab-call");
    await tap(page, option(page, { v: q.answer }));
    await check(page).click();
    await heard(page);
    await twist(page).click();
    expect((await heard(page)).names).toEqual(["ring"]);
  });

  test("off is silent, is remembered, and can be turned back on", async ({ page }) => {
    await page.goto("/index.html");
    await btn(page, "Sound on").click();
    await page.reload();
    await btn(page, "Start shift").click();
    await btn(page, "Turn page").click();
    expect(await heard(page)).toEqual({ names: [], music: null });
    await btn(page, "Sound off").click();
    expect((await heard(page)).music).toBe("calm");
    await btn(page, "Turn page").click();
    expect((await heard(page)).names).toEqual(["page"]);
  });

  test("a browser without audio still plays the shift", async ({ page }) => {
    await page.addInitScript(() => { for (const k of ["AudioContext", "webkitAudioContext"]) Object.defineProperty(window, k, { value: undefined }); });
    await page.goto("/index.html");
    await btn(page, "Start shift").click();
    await playRound(page, "full");
  });
});

test.describe("progress stays honest", () => {
  test("getting a question right again before it is due leaves its date alone, a miss still resets it", async ({ page }) => {
    const q = await open(page, "sata");
    const due = NOW.getTime() + 5 * DAY;
    for (const [mode, box, at] of [["full", 2, due], ["wrong", 0, await midnightIn(page, 1)], ["full", 0, await midnightIn(page, 1)]] as const) {
      const prog = mode === "full" && box === 2 ? { [q.id]: { box: 2, due } } : (await saved(page)).prog;
      // Put this question alone in play, with that progress.
      await page.evaluate(([k, prog, id]) => {
        const q = QUESTIONS.find((x) => x.id === id)!;
        localStorage.setItem(k as string, JSON.stringify({ prog, round: { ids: [id], at: 0, cur: { opts: [...q.right, ...q.wrong], picked: [] }, checked: false, results: [] }, view: "play" }));
      }, [KEY, prog, q.id] as const);
      await page.reload();
      await btn(page, "Continue at door 1").click();
      await answer(page, q, mode);
      expect((await saved(page)).prog[q.id], mode).toMatchObject({ box, due: at });
    }
  });

  test("an older tab keeps what a newer one saved", async ({ page, context }) => {
    await page.goto("/index.html");
    const newer = await context.newPage();
    await newer.clock.setFixedTime(NOW);
    await newer.goto("/index.html");
    await btn(newer, "Start shift").click();
    const ids = await playRound(newer);
    await btn(page, "Sound on").click();
    expect(Object.keys((await saved(page)).prog).sort()).toEqual([...ids].sort());
    await btn(page, "Start shift").click();
    expect((await saved(page)).round!.ids.filter((id) => ids.includes(id))).toEqual([]);
  });
});

test("the patient's details are on every page with choices", async ({ page }) => {
  await page.goto("/index.html");
  for (const { id } of await questions(page)) {
    const q = await open(page, id);
    const facts = q.type === "pair" ? Object.values(q.patients) : [q.stem];
    for (const text of await page.locator("main .page:has(.opts)").allTextContents()) for (const f of facts) expect(text, id).toContain(f);
  }
});

test("a phone bow-tie asks for the condition first", async ({ page }) => {
  await open(page, "bowtie");
  const heads = await page.locator("main .tie h3").allTextContents();
  expect(heads.map((h) => h.replace(/ \(.*/, ""))).toEqual(["Most likely condition", "Actions to take", "What to monitor"]);
});

test("the drawings don't give a priority answer away", async ({ page }) => {
  await page.goto("/index.html");
  const seen = await page.evaluate(() => {
    const { STORIES, FACES } = (0, eval)("({STORIES, FACES})") as { STORIES: Record<string, { open: { art: () => string }[]; twist: { art: () => string }[] }>; FACES: Record<string, string> };
    const moods = (svg: string) => Object.keys(FACES).filter((f) => svg.includes(FACES[f]));
    const back = (svg: string) => svg.match(/fill="(#\w+)"/)![1];
    return Object.entries(STORIES).map(([id, s]) => ({ id, beds: s.open.slice(1).map((p) => moods(p.art())), change: s.twist.map((p) => ({ moods: moods(p.art()), back: back(p.art()) })) }));
  });
  for (const { id, beds, change } of seen) {
    for (const b of beds) expect(b, id).toEqual(["plain"]);
    for (const c of change) {
      expect(c.back, id).toBe("#fbe7b0");
      // Asleep is a finding, and the angry face is a relative.
      expect(c.moods.filter((m) => !["plain", "focus", "sleep", "angry"].includes(m)), id).toEqual([]);
    }
  }
});

test("patients go by name, never by letter", async ({ page }) => {
  await page.goto("/index.html");
  for (const q of (await questions(page)).filter((x) => x.type === "pair")) {
    const names = await page.evaluate((id) => ((0, eval)("STORIES") as Record<string, { names: Record<string, string> }>)[id].names, q.id);
    for (const mode of ["wrong", "full"] as const) {
      await open(page, q.id);
      await answer(page, q, mode);
      const text = (await page.locator("main").textContent())!;
      for (const k of ["A", "B"]) expect(text, q.id).toContain(names[k]);
      // A letter that stands for a patient is followed by a verb or 's, or comes after "patient" or a small word.
      expect(text, q.id).not.toMatch(/\bB\b|[Pp]atient A\b|\bA(?:'s| (?:is|has|needs|now|was|could)\b)|\b(?:to|with|so|and|but|help|check|assess|keep) A\b/);
    }
  }
});

test("explanations are labelled, so they can't pass for another question", async ({ page }) => {
  await page.goto("/index.html");
  for (const { id } of await questions(page)) {
    const q = await open(page, id);
    await choose(page, picksFor(q, "wrong"));
    await finish(page, check(page));
    const why = page.locator("main div", { has: page.getByRole("heading", { name: /^Why (this is the answer|the answer is )/, includeHidden: true }) }).last();
    await expect(why, id).toContainText(q.why);
    if (q.type === "pair") {
      await finish(page, twist(page));
      await choose(page, picksFor(q, "wrong", 2));
      await finish(page, check(page));
      await expect(why, id).toContainText(q.why2);
    }
    await expect(page.locator("main .remember"), id).toContainText(`Remember this${q.takeaway}`);
  }
});

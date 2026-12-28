import { expect, test as base, type Locator, type Page } from "@playwright/test";

// Question texts and answers always come from the page's own QUESTIONS, so rewording can't break a test.
type Split = { right: string[]; wrong: string[] };
type Q = {
  id: string; type: "pair" | "sata" | "one" | "order" | "bowtie"; question: string; skill: string;
  why: string; takeaway: string; sources: { title: string; url: string }[];
  stem: string; patients: Record<string, string>; options: string[];
  answer: string; answer2: string; why2: string; change: string; brief: Record<string, string>;
  right: string[]; wrong: string[]; steps: string[]; credit?: { title: string; url: string; changes: string; book?: string };
  conditions: Split; actions: Split; monitor: Split;
};
type Pick = { v: string; k?: string };
type Mode = "full" | "partial" | "wrong";
type Prog = Record<string, { box: number; due: number }>;
type Saved = { prog: Prog; round: null | { ids: string[]; at: number; results: { id: string; got: number; of: number; torn: boolean }[]; cur: { picked: unknown } }; view: string };
declare const QUESTIONS: Q[];
declare const STORIES: Record<string, { names: Record<string, string> }>;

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
const check = (page: Page) => btn(page, "I\u2019m sure");
const torn = (page: Page) => btn(page, "I\u2019m torn");
/** Starts a shift from the home screen. */
async function begin(page: Page) {
  await btn(page, "Start shift").click();
}
/** Restart goes to the welcome page, and the new shift begins from there. */
async function restart(page: Page, press = "Restart with new patients") {
  await btn(page, press).click();
  await expect(page.locator(".welcome .strip figure")).toHaveCount(3);
  await begin(page);
}
const next = (page: Page) => btn(page, /^(Next door|Give report)$/);
const twist = (page: Page) => btn(page, "Now one thing changes");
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
  await page.evaluate(([k, p]) => localStorage.setItem(k as string, JSON.stringify({ prog: p, round: null, view: "home", name: "Maya" })), [KEY, prog] as const);
  await page.reload();
}
/** Opens a question through the real Start button, by making it the only overdue one. */
async function open(page: Page, want: string) {
  await page.goto("/index.html");
  const q = (await questions(page)).find((x) => x.id === want || x.type === want)!;
  await seed(page, { [q.id]: { box: 0, due: NOW.getTime() - DAY } });
  await begin(page);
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
      await expect(page.locator("main .tempt"), id).toHaveCount(0);
      expect((await saved(page)).round!.results[0].got, id).toBe((await saved(page)).round!.results[0].of);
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
      await restart(page);
      day = due;
    }
  });

  test("right but torn keeps the same wait, right and sure moves up", async ({ page }) => {
    for (const [box, days] of [[0, 1], [2, 7]] as const) {
      const q = await open(page, "order");
      await seed(page, { [q.id]: { box, due: NOW.getTime() - DAY } });
      await begin(page);
      await choose(page, picksFor(q, "full"));
      await finish(page, torn(page));
      const s = await saved(page);
      expect(s.round!.results[0]).toMatchObject({ got: 1, torn: true });
      expect(s.prog[q.id]).toMatchObject({ box, due: await midnightIn(page, days) });
      await expect(page.locator("main")).toContainText("You were torn and got it right.");
    }
  });

  test("torn on the first half of a pair still counts at the end, and a torn miss starts over", async ({ page }) => {
    const q = await open(page, "pair");
    await choose(page, picksFor(q, "full"));
    await finish(page, torn(page));
    await finish(page, twist(page));
    await choose(page, picksFor(q, "full", 2));
    await finish(page, check(page));
    expect((await saved(page)).round!.results[0]).toMatchObject({ got: 2, torn: true });
    await finish(page, next(page));
    const miss = await current(page);
    await choose(page, picksFor(miss, "wrong"));
    await finish(page, torn(page));
    if (miss.type !== "pair") expect((await saved(page)).prog[miss.id].due).toBe(await midnightIn(page, 1));
  });

  for (const [name, at] of [["spring", "2026-03-07T23:30:00-05:00"], ["autumn", "2026-10-31T23:30:00-04:00"]]) {
    test(`local midnight holds across the ${name} clock change`, async ({ page }) => {
      await page.clock.setFixedTime(new Date(at));
      await page.goto("/index.html");
      await begin(page);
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
  test("rounds cover every question once, then the misses come back first", async ({ page }) => {
    await page.goto("/index.html");
    const all = (await questions(page)).map((q) => q.id);
    expect(all.length % 5).toBe(0);
    await begin(page);
    const seen: string[] = [];
    let second: string[] = [];
    for (let i = 0; i < all.length / 5; i++) {
      if (i) await finish(page, btn(page, "Another shift"));
      const ids = await playRound(page, i === 1 ? "wrong" : "full");
      if (i === 1) second = ids;
      seen.push(...ids);
    }
    expect([...seen].sort()).toEqual([...all].sort());
    // Same day: nothing is due and nothing is new, so the soonest due (round 2, all missed) come up.
    await finish(page, btn(page, "Done for now"));
    await expect(page.locator(".home")).toContainText("Nothing is due today");
    await begin(page);
    expect([...(await saved(page)).round!.ids].sort()).toEqual([...second].sort());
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
    await begin(page);
    expect((await saved(page)).round!.ids).toHaveLength(5);
    // Within a group the order is shuffled.
    const got = (await saved(page)).round!.ids;
    expect(got.slice(0, 2).sort()).toEqual([ids[9], ids[2]].sort());
    expect(got[2]).toBe(ids[6]);
    expect(got.slice(3).sort()).toEqual([ids.at(-1)!, ids.at(-2)!].sort());
  });

  test("a browser that keeps nothing still gets different questions each visit, in a mix of kinds", async ({ page }) => {
    await page.goto("/index.html");
    const type = Object.fromEntries((await questions(page)).map((q) => [q.id, q.type]));
    const rounds: string[][] = [];
    for (let i = 0; i < 12; i++) {
      await page.evaluate(() => localStorage.clear());
      await page.reload();
      await begin(page);
      rounds.push((await saved(page)).round!.ids);
    }
    expect(new Set(rounds.map((r) => r[0])).size).toBeGreaterThan(3);
    expect(new Set(rounds.flat()).size).toBeGreaterThan(15);
    for (const r of rounds) expect(new Set(r.map((id) => type[id])).size).toBe(5);
  });

  test("leaving before the first answer: same day it continues, another day it starts fresh", async ({ page }) => {
    await page.goto("/index.html");
    await begin(page);
    await page.reload();
    await expect(btn(page, "Continue at door 1")).toBeVisible();
    await page.clock.setFixedTime(NOW.getTime() + DAY);
    await page.reload();
    await expect(btn(page, "Start shift")).toBeVisible();
    // Once something is answered, the shift waits as long as it takes.
    await begin(page);
    await answer(page, await current(page), "full");
    await finish(page, next(page));
    await page.clock.setFixedTime(NOW.getTime() + 3 * DAY);
    await page.reload();
    await expect(btn(page, "Continue at door 2")).toBeVisible();
  });

  test("home warns when progress may not be kept", async ({ page, browser }) => {
    await page.goto("/index.html");
    await expect(page.locator(".lose")).toHaveCount(0);
    const inside = await browser.newContext({ userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Instagram 350.0" });
    const p = await inside.newPage();
    await p.goto(page.url());
    await expect(p.locator(".lose")).toContainText("inside another app");
    await inside.close();
    await page.addInitScript(() => { Storage.prototype.setItem = () => { throw new DOMException("full", "QuotaExceededError"); }; });
    await page.reload();
    await expect(page.locator(".lose")).toContainText("saving your progress");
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

  test("a shift saved before I'm torn existed still opens, with its guess shown as torn", async ({ page }) => {
    const q = await open(page, "sata");
    await answer(page, q, "full");
    await page.evaluate((k) => {
      const s = JSON.parse(localStorage.getItem(k)!);
      delete s.name; delete s.round.results[0].torn; s.round.results[0].guess = true;
      localStorage.setItem(k, JSON.stringify(s));
    }, KEY);
    await page.reload();
    await btn(page, "Continue at door 1").click();
    await finish(page, next(page));
    for (let i = 1; i < 5; i++) { await answer(page, await current(page), "full"); await finish(page, next(page)); }
    await expect(page.locator(".list li").first()).toContainText("Right, torn");
  });

  test("on the end screen: home offers Start, nothing is counted twice", async ({ page }) => {
    await page.goto("/index.html");
    await begin(page);
    const ids = await playRound(page, "partial");
    const { prog } = await saved(page);
    await page.reload();
    await expect(btn(page, "Start shift")).toBeVisible();
    await expect(btn(page, /Continue/)).toHaveCount(0);
    expect((await saved(page)).prog).toEqual(prog);
    await begin(page);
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

test.describe("coming back to an unfinished shift", () => {
  const box = (page: Page) => page.locator(".nowat");

  test("the summary says what happened, without hinting at an open answer", async ({ page }) => {
    const q = await open(page, "pair");
    const name = (k: string) => page.evaluate(([id, k]) => (0, eval)("STORIES")[id].names[k] ?? k, [q.id, k] as const) as Promise<string>;
    await page.reload();
    await expect(page.getByRole("heading", { name: "Welcome back, Maya" })).toBeVisible();
    await expect(page.locator(".back")).toContainText("door 1 of 5");
    for (const brief of Object.values(q.brief)) await expect(box(page)).toContainText(brief);
    await expect(box(page)).toContainText("answered this one yet");
    // Nothing about what the question teaches, what changes next, or which answer is right.
    for (const secret of [q.skill, q.change, q.why, q.takeaway, "(right)", "(not quite)"]) await expect(page.locator(".back")).not.toContainText(secret);
    await btn(page, "Continue at door 1").click();

    const wrong = other(q, q.answer);
    await tap(page, option(page, { v: wrong }));
    await page.reload();
    await expect(box(page)).toContainText(`Not checked yet. You picked: ${await name(wrong)}.`);
    await btn(page, "Continue at door 1").click();
    await finish(page, check(page));
    await page.reload();
    await expect(box(page)).toContainText(`You picked ${await name(wrong)} (not quite).`);
    await expect(box(page)).not.toContainText(q.change);
    await btn(page, "Continue at door 1").click();

    await finish(page, twist(page));
    await page.reload();
    await expect(box(page)).toContainText(`First you picked ${await name(wrong)} (not quite).`);
    await expect(box(page)).toContainText(q.change);
    await expect(box(page)).toContainText("answered since the change");
    await btn(page, "Continue at door 1").click();
    await tap(page, option(page, { v: q.answer2 }));
    await finish(page, check(page));
    await page.reload();
    await expect(box(page)).toContainText(`Then you picked ${await name(q.answer2)} (right). Next is door 2.`);
    await btn(page, "Continue at door 1").click();

    await finish(page, next(page));
    const second = await current(page);
    await page.reload();
    await expect(page.locator(".sofar li")).toHaveCount(1);
    await expect(page.locator(".sofar")).toContainText(q.skill);
    await expect(page.locator(".sofar")).toContainText("1 of 2");
    await expect(page.locator(".sofar")).toContainText(`You picked ${await name(wrong)}. After the change, ${await name(q.answer2)}.`);
    await expect(box(page)).toContainText(second.question);
  });

  test("the recap shows the latest two doors, and See all opens every pick", async ({ page }) => {
    await page.goto("/index.html");
    await begin(page);
    const played: Q[] = [];
    for (let i = 0; i < 4; i++) {
      const q = await current(page);
      played.push(q);
      await answer(page, q, "partial");
      await finish(page, next(page));
    }
    await page.reload();
    await expect(page.locator(".story .sofar li")).toHaveCount(2);
    await expect(page.locator(".story .sofar li").first()).toContainText(`Door 3: ${played[2].skill}`);
    await btn(page, "See all").click();
    const all = page.getByRole("dialog").locator("li");
    await expect(all).toHaveCount(4);
    for (const [i, q] of played.entries()) if (q.type !== "pair") for (const p of picksFor(q, "partial")) await expect(all.nth(i)).toContainText(p.v);
    await btn(page, "Close").click();
    await expect(btn(page, "See all")).toBeFocused();
    // A shift from before picks were kept shows the results alone.
    await page.evaluate((k) => {
      const s = JSON.parse(localStorage.getItem(k)!);
      for (const r of s.round.results) delete r.picks;
      localStorage.setItem(k, JSON.stringify(s));
    }, KEY);
    await page.reload();
    await expect(page.locator(".story .sofar li")).toHaveCount(2);
    await expect(page.locator(".story .sofar p")).toHaveCount(0);
  });

  test("Restart deals new patients and keeps what was answered", async ({ page }) => {
    const q = await open(page, "sata");
    await answer(page, q, "full");
    await finish(page, next(page));
    const before = await saved(page);
    await page.reload();
    await restart(page);
    const now = await saved(page);
    expect(now.prog).toEqual(before.prog);
    expect(now.round!.results).toEqual([]);
    expect(now.round!.ids.filter((id) => before.round!.ids.includes(id))).toEqual([]);
  });

  test("a page left open shows the summary after a long break, not after a short one", async ({ page }) => {
    await open(page, "sata");
    const away = async (minutes: number) => {
      const hide = (hidden: boolean) => page.evaluate((h) => {
        Object.defineProperty(document, "hidden", { value: h, configurable: true });
        document.dispatchEvent(new Event("visibilitychange"));
      }, hidden);
      const from = await page.evaluate(() => Date.now());
      await hide(true);
      await page.clock.setFixedTime(from + minutes * 60_000);
      await hide(false);
    };
    await away(5);
    await expect(page.locator("main")).toBeVisible();
    await away(20);
    await expect(btn(page, "Continue at door 1")).toBeVisible();
  });

  test("on a phone, Continue and Restart are on screen without scrolling", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 700 });
    await page.goto("/index.html");
    const all = await questions(page);
    for (const q of all) {
      const pair = q.type === "pair", before = all.filter((x) => x !== q).slice(0, 4);
      const cur = pair ? { picked: [], step: 2, first: other(q, q.answer) }
        : q.type === "bowtie" ? { opts: Object.fromEntries(PARTS.map((k) => [k, [...q[k].right, ...q[k].wrong]])), picked: { actions: q.actions.right, conditions: q.conditions.right, monitor: q.monitor.right } }
        : { opts: q.steps ?? [...q.right, ...q.wrong], picked: [] };
      const round = { ids: [...before, q].map((x) => x.id), at: 4, cur, checked: false, results: before.map((x) => ({ id: x.id, got: 0, of: 1, torn: true, picks: x.type === "pair" ? [x.answer, x.answer2] : picksFor(x, "full").map((p) => p.v) })) };
      await page.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, JSON.stringify({ prog: {}, round, view: "home", name: "Maya" })]);
      await page.reload();
      for (const b of ["Continue at door 5", "Restart with new patients"]) await expect(btn(page, b), `${q.id}: ${b}`).toBeInViewport({ ratio: 1 });
    }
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
        expect.soft(s.prog[id].due, `${id}: Check twice must not change the schedule`).toBe(await midnightIn(page, 3));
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
      if (await btn(page, "Start shift").count()) await begin(page); else await btn(page, "Continue at door 1").click();
      await answer(page, await current(page), "full");
      await expect(page.locator("#result")).toHaveText("Right");
    });
  }
  test("localStorage that throws on every access", async ({ page }) => {
    await page.addInitScript(() => Object.defineProperty(window, "localStorage", { get() { throw new DOMException("denied", "SecurityError"); } }));
    await page.goto("/index.html");
    await begin(page);
    const first = await playRound(page, "full");
    await finish(page, btn(page, "Another shift"));
    expect(await playRound(page, "full")).not.toEqual(first);
  });
  test("localStorage that is full", async ({ page }) => {
    await page.addInitScript(() => { Storage.prototype.setItem = () => { throw new DOMException("full", "QuotaExceededError"); }; });
    await page.goto("/index.html");
    await begin(page);
    await playRound(page, "full");
  });
});

test("keyboard only: a whole round, focus never lost", async ({ page }) => {
  await page.goto("/index.html");
  const focused = () => page.evaluate(() => {
    const e = document.activeElement as HTMLElement;
    return { tag: e.tagName, id: e.id, act: e.dataset.act ?? "", v: e.dataset.v ?? "", k: e.dataset.k ?? "", text: e.textContent!.trim() };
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
      // The change page also has a button per patient that opens their details.
      const hit = (f: { act: string; v: string; k: string }) => f.act === "pick" && f.v === p.v && f.k === (p.k ?? "");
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
    await last("I\u2019m sure");
    await onResult();
    if (q.type === "pair") {
      await last("Now one thing changes");
      expect(["H2", "SECTION"]).toContain((await focused()).tag);
      await pickAll(picksFor(q, "full", 2));
      await last("I\u2019m sure");
      await onResult();
    }
    await last(i === 4 ? "Give report" : "Next door");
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
  await btn(page, "Start shift").click();
  await btn(page, "Pause").click();
  await look("home, opened but not answered");
  // The longest name that fits on the badge, so the tour sees it at its widest.
  await page.evaluate((k) => { const s = JSON.parse(localStorage.getItem(k)!); localStorage.setItem(k, JSON.stringify({ ...s, name: "WWWWWWWWWWWW" })); }, KEY);
  await page.reload();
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
  }
  await btn(page, "Pause").click();
  await look("home with a round open");
  await restart(page);
  await playRound(page, "partial");
  await look("end");
}

for (const width of [320, 360, 390, 700, 1280]) {
  test(`layout at ${width}px: no sideways scroll, nothing clipped`, async ({ page }) => {
    test.setTimeout(480_000);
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
    test.setTimeout(480_000);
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
          // Drawn text sits on a fixed white label. An unavailable answer button is exempt under WCAG 1.4.3.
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

// Sizes are what is left inside the app frame on a small laptop and on common phones.
for (const [width, height] of [[1280, 640], [1024, 700], [390, 700], [412, 760]]) {
  test(`pages fit without scrolling, ${width}x${height}`, async ({ page }) => {
    test.setTimeout(480_000);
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
    for (const [name, label] of [["Turn page", "Page 2 of 3"], ["Back", "Page 1 of 3"]]) {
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
    await drag(-120, 10); await expect(at).toHaveText("2 / 3");
    await drag(-80, 200); await expect(at).toHaveText("2 / 3");
    await drag(120, 0); await expect(at).toHaveText("1 / 3");
    await drag(120, 0); await expect(at).toHaveText("1 / 3");
  });

  test("picks survive turning back, and resizing keeps the place", async ({ page }) => {
    const q = await open(page, "pair");
    await tap(page, option(page, { v: "A" }));
    await btn(page, "Back").click();
    await expect(page.locator(".count")).toHaveText("2 / 3");
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(page.locator(".count")).toHaveText("1 / 2");
    await expect(page.locator("main .page:not([hidden])")).toContainText(q.patients.B);
    await btn(page, "Turn page").click();
    await expect(option(page, { v: "A" })).toHaveAttribute("aria-pressed", "true");
  });
});

test.describe("a new shift", () => {
  test("asks first, then serves questions that were not in the unfinished one", async ({ page }) => {
    await page.goto("/index.html");
    await begin(page);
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
    await restart(page, "Start new shift");
    const { round, prog } = await saved(page);
    expect(round!.ids.filter((id) => old.includes(id))).toEqual([]);
    expect(round!.results).toEqual([]);
    expect(Object.keys(prog)).toEqual([q.id]);
    await btn(page, "New shift").click();
    await restart(page, "Start new shift");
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
    await begin(page);
    await btn(page, "Turn page").click();
    expect(await heard(page)).toEqual({ names: [], music: null });
    await btn(page, "Sound off").click();
    expect((await heard(page)).music).toBe("calm");
    await btn(page, "Back").click();
    expect((await heard(page)).names).toEqual(["page"]);
  });

  test("a browser without audio still plays the shift", async ({ page }) => {
    await page.addInitScript(() => { for (const k of ["AudioContext", "webkitAudioContext"]) Object.defineProperty(window, k, { value: undefined }); });
    await page.goto("/index.html");
    await begin(page);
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
    await begin(newer);
    const ids = await playRound(newer);
    await btn(page, "Sound on").click();
    expect(Object.keys((await saved(page)).prog).sort()).toEqual([...ids].sort());
    await begin(page);
    expect((await saved(page)).round!.ids.filter((id) => ids.includes(id))).toEqual([]);
  });
});

test("the patient's details are on every page with choices", async ({ page }) => {
  await page.goto("/index.html");
  for (const { id } of await questions(page)) {
    const q = await open(page, id);
    const facts = q.type === "pair" ? Object.values(q.patients) : [q.stem];
    // A missing field would show up as the word itself.
    expect(q.question, id).toBeTruthy();
    expect(await page.locator("main").textContent(), id).not.toMatch(/undefined|NaN/);
    const shown = async (facts: string[]) => { for (const text of await page.locator("main .page:has(.opts)").allTextContents()) for (const f of facts) expect(text, id).toContain(f); };
    await shown(facts);
    if (q.type !== "pair") continue;
    // The second answer sits beside the change, with a short line per patient. A tap opens the full details.
    await choose(page, picksFor(q, "full"));
    await finish(page, check(page));
    await finish(page, twist(page));
    await shown([q.change, ...Object.values(q.brief)]);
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
    return Object.entries(STORIES).map(([id, s]) => ({ id, beds: s.open.map((p) => moods(p.art())), change: s.twist.map((p) => ({ moods: moods(p.art()), back: back(p.art()) })) }));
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

test("there is no I wish button for now, and an old saved draft does no harm", async ({ page }) => {
  await page.addInitScript((k) => localStorage.setItem(k, JSON.stringify({ prog: {}, round: null, view: "note", note: { idea: "x", about: "", from: "home" } })), KEY);
  await page.goto("/index.html");
  await expect(btn(page, "Start shift")).toBeVisible();
  await expect(page.getByText("I wish")).toHaveCount(0);
});

test("a wrong pick says why it was tempting, a right one does not", async ({ page }) => {
  await page.goto("/index.html");
  for (const { id } of await questions(page)) {
    const q = await open(page, id);
    const notes = await page.evaluate((id) => (QUESTIONS.find((x) => x.id === id) as unknown as { tempt: unknown }).tempt, id);
    const box = page.locator("main .tempt");
    for (const half of q.type === "pair" ? [1, 2] as const : [1] as const) {
      const picks = picksFor(q, "wrong", half);
      await choose(page, picks);
      await finish(page, check(page));
      const said = q.type === "order" ? [notes as string]
        : picks.map((p) => (q.type === "pair" ? (notes as Record<string, Record<string, string>>)[half] : notes as Record<string, string>)[p.v]);
      for (const text of said) { expect(text, id).toBeTruthy(); await expect(box, id).toContainText(text); }
      if (q.type === "pair" && half === 1) await finish(page, twist(page));
    }
  }
  // Every wrong choice has a note, including the ones picksFor never picks.
  const missing = await page.evaluate(() => QUESTIONS.flatMap((q) => {
    const t = (q as unknown as { tempt: Record<string, string> & Record<number, Record<string, string>> }).tempt;
    if (q.type === "order") return typeof t === "string" ? [] : [q.id];
    if (q.type === "pair") return ([1, 2] as const).flatMap((h) => q.options.filter((o) => o !== (h === 1 ? q.answer : q.answer2) && !t[h]?.[o]).map((o) => `${q.id} ${h} ${o}`));
    return (q.type === "bowtie" ? [q.actions, q.conditions, q.monitor].flatMap((s) => s.wrong) : q.wrong).filter((w) => !t[w]).map((w) => `${q.id} ${w}`);
  }));
  expect(missing).toEqual([]);
});

test("a phone bow-tie keeps the chosen condition in view on later parts", async ({ page }) => {
  const q = await open(page, "bowtie");
  const later = page.locator("main .page:has(.tie section:not([aria-label='Most likely condition'])) .kind");
  await expect(later).toHaveText([/Your condition: not picked yet$/, /Your condition: not picked yet$/]);
  await tap(page, option(page, { v: q.conditions.wrong[0], k: "conditions" }));
  for (const line of await later.all()) await expect(line).toContainText(`Your condition: ${q.conditions.wrong[0]}`);
});

test("torn on a two-patient or pick-one question explains the choices she left", async ({ page }) => {
  await page.goto("/index.html");
  const rest = page.locator("main .others");
  for (const { id, type } of await questions(page)) {
    if (type !== "pair" && type !== "one") continue;
    const q = await open(page, id);
    const t = await page.evaluate((id) => (QUESTIONS.find((x) => x.id === id) as unknown as { tempt: Record<string, string> & Record<number, Record<string, string>> }).tempt, id);
    await choose(page, picksFor(q, "full"));
    await finish(page, torn(page));
    const notes = type === "pair" ? q.options.filter((o) => o !== q.answer).map((o) => t[1][o]) : q.wrong.map((w) => t[w]);
    for (const note of notes) await expect(rest, id).toContainText(note);
  }
  // Sure, or a kind of question with many choices: no extra page.
  for (const [type, press] of [["one", check], ["sata", torn]] as const) {
    const q = await open(page, type);
    await choose(page, picksFor(q, "full"));
    await finish(page, press(page));
    await expect(rest).toHaveCount(0);
  }
});

test("a page too tall for the screen says there is more below", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 460 });
  const q = await open(page, "sata");
  await show(page, page.locator("main .page:has(.opts)"));
  const book = page.locator("main.book"), shown = page.locator("main .page:not([hidden])");
  await expect(book, q.id).toHaveClass(/\bmore\b/);
  await shown.evaluate((e) => { e.scrollTop = e.scrollHeight; });
  await expect(book).not.toHaveClass(/\bmore\b/);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(book).not.toHaveClass(/\bmore\b/);
});

test("a checked phone bow-tie shows all three parts on one page", async ({ page }) => {
  const q = await open(page, "bowtie");
  await answer(page, q, "wrong");
  await expect(page.locator("main .page:not([hidden]) .tie section")).toHaveCount(3);
});

test.describe("the player's name", () => {
  test("is never asked on the way in, goes on the badge, and can be changed", async ({ page }) => {
    await page.goto("/index.html");
    await btn(page, "Start shift").click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.locator("main .page:not([hidden])")).toBeVisible();
    await btn(page, "Pause").click();
    // A first visit keeps the welcome page plain until something has been answered.
    await expect(btn(page, "Put your name on the badge")).toHaveCount(0);
    await btn(page, "Continue at door 1").click();
    const first = await current(page);
    await choose(page, picksFor(first, "full"));
    await finish(page, check(page));
    await btn(page, "Pause").click();
    await btn(page, "Put your name on the badge").click();
    await page.getByRole("textbox").fill("<b>Ma{badge}");
    await btn(page, "Save").click();
    // Markup and braces are only text, and the length is capped.
    expect((await saved(page) as Saved & { name: string }).name).toBe("<b>Mabadge");
    expect(await html(page)).not.toContain("<b>Ma");
    await btn(page, /Change name/).click();
    await page.getByRole("textbox").fill("Maya");
    await btn(page, "Save").click();
    await open(page, "ppe-on");
    await expect(page.locator("main .comic svg").first()).toContainText("MayaRN");
    await open(page, "vancomycin-trough");
    await expect(page.locator("main .comic svg").first()).toContainText("Nurse Maya,is it time already?");
    await page.reload();
    await restart(page);
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("without one, the badge says RN", async ({ page }) => {
    await page.goto("/index.html");
    // New questions are shuffled, and only a pair draws the nurse on its answer page, so make a pair come first.
    const pair = (await questions(page)).find((x) => x.type === "pair")!;
    await page.evaluate(([k, id, due]) => localStorage.setItem(k as string, JSON.stringify({ prog: { [id]: { box: 0, due } }, round: null })), [KEY, pair.id, NOW.getTime() - DAY] as const);
    await page.reload();
    await begin(page);
    const q = await current(page);
    await choose(page, picksFor(q, "full"));
    await finish(page, check(page));
    await expect(page.locator("main .fb .comic svg")).toContainText("RN");
    await expect(page.locator("main .fb .comic svg")).toContainText("You");
    await btn(page, "Pause").click();
    await expect(btn(page, "Put your name on the badge")).toBeVisible();
  });
});

test.describe("sending the report", () => {
  const toEnd = async (page: Page) => {
    await open(page, "sata");
    await playRound(page, (q) => (q.type === "sata" ? "wrong" : "full"));
  };
  test("hands the text to the share menu, and nothing goes out before that", async ({ page }) => {
    await page.addInitScript(() => {
      const w = window as unknown as { shared: string[] };
      w.shared = [];
      Object.defineProperty(navigator, "share", { value: async (d: { text: string }) => { w.shared.push(d.text); } });
    });
    await toEnd(page);
    const shared = () => page.evaluate(() => (window as unknown as { shared: string[] }).shared);
    expect(await shared()).toEqual([]);
    await finish(page, btn(page, "Send my report"));
    const [text] = await shared();
    expect(text).toContain("Mini shift report from Maya, RN");
    expect(text).toMatch(/\d of 5 call lights off/);
    expect(text.split("\n").filter((l) => /^[✅❌]/u.test(l))).toHaveLength(5);
  });
  test("closing the share menu is quiet, and without one the text can be copied", async ({ page }) => {
    await page.addInitScript(() => Object.defineProperty(navigator, "share", { configurable: true, value: async () => { throw new DOMException("closed", "AbortError"); } }));
    await toEnd(page);
    await finish(page, btn(page, "Send my report"));
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await page.evaluate(() => Object.defineProperty(navigator, "share", { value: undefined }));
    await btn(page, "Send my report").click();
    await expect(page.getByRole("textbox")).toHaveValue(/Mini shift report from Maya, RN/);
  });
});

test("the change and answer pages say who both patients are", async ({ page }) => {
  await page.goto("/index.html");
  for (const q of (await questions(page)).filter((x) => x.type === "pair")) {
    // Every number in a short line comes from the full description.
    for (const k of ["A", "B"]) for (const n of q.brief[k].match(/\d+/g) ?? []) if (!["1", "2", "5"].includes(n)) expect(q.patients[k], `${q.id} ${k}`).toContain(n);
    await open(page, q.id);
    await choose(page, picksFor(q, "full"));
    await finish(page, check(page));
    const who = page.locator("main .page:not([hidden]) .who");
    await expect(who.getByRole("button")).toHaveCount(2);
    await twist(page).click();
    await show(page, page.locator("main .loud"));
    for (const k of ["A", "B"]) await expect(who.locator(`[data-v=${k}]`)).toContainText(q.brief[k]);
    await who.locator("[data-v=B]").click();
    await expect(page.getByRole("dialog")).toContainText(q.patients.B);
    await page.getByRole("button", { name: "Close" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(who.locator("[data-v=B]")).toBeFocused();
  }
});

test.describe("the first-visit page", () => {
  const comic = (page: Page) => page.locator(".welcome .strip figure");

  test("says what this is, who checked it, and starts a shift", async ({ page }) => {
    await page.goto("/index.html");
    await expect(page.getByRole("heading", { name: "Mini shift" })).toBeVisible();
    await expect(page.locator(".pitch")).toHaveText("Free NCLEX-RN practice, as a comic. You\u2019re the nurse.");
    await expect(comic(page)).toHaveText([/Choose who to see first/, /One detail changes/, /Stay or switch/]);
    await expect(page.locator(".welcome small")).toContainText("Checked by AI, not by a licensed nurse.");
    await expect(page.locator(".welcome small")).toContainText("adapted from Open RN");
    const footer = page.getByRole("contentinfo");
    await expect(footer).toHaveText("Built by Sushant Gurung \u00b7 Suggest something");
    await expect(footer.getByRole("link", { name: "Sushant Gurung" })).toHaveAttribute("href", "https://github.com/sgurung183");
    const box = (await footer.boundingBox())!, size = page.viewportSize()!;
    expect([box.x, box.width, Math.round(box.y + box.height)]).toEqual([0, size.width, size.height]);
    await begin(page);
    await expect(page.locator("main .book, main.book")).toBeVisible();
  });

  test("the comic uses nobody from a real question", async ({ page }) => {
    await page.goto("/index.html");
    const text = await page.evaluate(() => JSON.stringify(QUESTIONS) + JSON.stringify(Object.values(STORIES).map((s) => s.names)));
    for (const name of ["Mr. Reed", "Ms. Noor"]) expect(text).not.toContain(name);
  });

  test("stays until an answer is checked, then gives way to the returning page", async ({ page }) => {
    await page.goto("/index.html");
    await begin(page);
    await btn(page, "Pause").click();
    await expect(comic(page)).toHaveCount(3);
    await restart(page);
    await btn(page, "Pause").click();
    await btn(page, "Continue at door 1").click();
    const q = await current(page);
    await choose(page, picksFor(q, "full"));
    await finish(page, check(page));
    await btn(page, "Pause").click();
    await expect(comic(page)).toHaveCount(0);
    await expect(btn(page, "Continue at door 1")).toBeVisible();
    await page.reload();
    await expect(comic(page)).toHaveCount(0);
  });

  test("the first half of a two-patient question already counts as answered", async ({ page }) => {
    await page.goto("/index.html");
    const pair = (await questions(page)).find((q) => q.type === "pair")!;
    // Nothing is saved as seen, so only the open shift can say that something was answered.
    await page.evaluate(([k, id]) => localStorage.setItem(k, JSON.stringify({ prog: {}, name: "", view: "home",
      round: { ids: [id], at: 0, cur: { picked: [], step: 1, first: null }, checked: false, results: [] } })), [KEY, pair.id]);
    const home = async (figures: number) => {
      await btn(page, "Pause").click();
      await expect(comic(page)).toHaveCount(figures);
      await btn(page, "Continue at door 1").click();
    };
    await page.reload();
    await btn(page, "Continue at door 1").click();
    await home(3);
    await choose(page, picksFor(pair, "full"));
    await finish(page, check(page));
    await home(0);
    await finish(page, twist(page));
    await home(0);
  });

  test("Restart shows the welcome page, also after a reload, and nothing is lost", async ({ page }) => {
    const q = await open(page, "sata");
    await answer(page, q, "full");
    const { prog } = await saved(page);
    await btn(page, "Pause").click();
    await btn(page, "Restart with new patients").click();
    for (const again of [false, true]) {
      if (again) await page.reload();
      await expect(comic(page)).toHaveCount(3);
      await expect(page.locator(".note")).toContainText("questions you haven\u2019t seen yet");
      await expect(btn(page, "Start shift")).toBeVisible();
      await expect(btn(page, /Continue/)).toHaveCount(0);
    }
    expect((await saved(page)).prog).toEqual(prog);
  });

  for (const [width, height] of [[1280, 720], [1366, 650], [1536, 730], [1920, 950]])
    test(`is centered on a computer, ${width}x${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/index.html");
      for (const visit of ["first", "later"]) {
        if (visit === "later") await seed(page, { [(await questions(page))[0].id]: { box: 0, due: NOW.getTime() - DAY } });
        const off = await page.evaluate(() => {
          const box = (s: string) => document.querySelector(s)!.getBoundingClientRect();
          const text = box(".welcome h1"), comic = box(".welcome .strip"), end = (document.querySelector(".welcome .links") ?? document.querySelector(".welcome .go")!).getBoundingClientRect();
          return { sides: text.left - (document.documentElement.clientWidth - comic.right), middle: (text.top + end.bottom) / 2 - (comic.top + comic.bottom) / 2, page: (comic.top + comic.bottom) / 2 - innerHeight / 2 };
        });
        expect(Math.abs(off.sides), `${visit}: left and right space`).toBeLessThanOrEqual(8);
        expect(Math.abs(off.middle), `${visit}: text beside comic`).toBeLessThanOrEqual(12);
        expect(Math.abs(off.page), `${visit}: comic on the page`).toBeLessThanOrEqual(30);
      }
    });

  test("a visitor whose progress may be lost is not told that it stays", async ({ page }) => {
    await page.addInitScript(() => { Storage.prototype.setItem = () => { throw new DOMException("full", "QuotaExceededError"); }; });
    await page.goto("/index.html");
    await expect(page.locator(".welcome .lose")).toBeVisible();
    await expect(page.locator(".welcome small")).not.toContainText("Progress stays");
  });

  for (const [width, height] of [[390, 700], [375, 553], [360, 640], [320, 568], [844, 390], [1280, 800]]) {
    test(`the main button is on screen, ${width}x${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/index.html");
      await expect(btn(page, "Start shift")).toBeInViewport({ ratio: 1 });
      if (height >= 700) expect(await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)).toBeLessThanOrEqual(0);
      await begin(page);
      await btn(page, "Pause").click();
      await expect(btn(page, "Continue at door 1")).toBeInViewport({ ratio: 1 });
    });
  }
});

test.describe("feedback", () => {
  type Sent = Record<string, unknown>;
  /** Stands in for the Vercel function, which the static server doesn't run. */
  async function capture(page: Page, saved = () => true) {
    const sent: Sent[] = [];
    await page.route("**/api/feedback", (r) => {
      sent.push(r.request().postDataJSON() as Sent);
      return r.fulfill({ status: 200, json: { saved: saved() } });
    });
    return sent;
  }
  const flag = (page: Page) => btn(page, "Report a problem or suggest something");
  const sheet = (page: Page) => page.locator("dialog.fbk");

  test("a flag carries the question, the page and the picks, and leaves the shift alone", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 700 });
    const sent = await capture(page);
    const q = await open(page, "sata");
    await tap(page, option(page, { v: q.right[0] }));
    const before = await saved(page), count = await page.locator(".count").textContent();
    await flag(page).click();
    await expect(sheet(page).getByRole("button", { name: "Send" })).toBeDisabled();
    await sheet(page).getByRole("button", { name: "A fact or answer looks wrong" }).click();
    await page.keyboard.press("ArrowLeft");
    await sheet(page).getByRole("button", { name: "Send" }).click();
    await expect(sheet(page)).toContainText("Thanks, sent.");
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({ kind: "wrong", note: "", question: q.id, door: 1, screen: "play", page: "choose", checked: false, picks: [q.right[0]] });
    await sheet(page).getByRole("button", { name: "Back to my shift" }).click();
    await expect(sheet(page)).toHaveCount(0);
    await expect(page.locator(".count")).toHaveText(count!);
    expect(await saved(page)).toEqual(before);
  });

  test("a note that doesn't get through is kept, can be copied, and retries with the same id", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    let works = false;
    const sent = await capture(page, () => works);
    await open(page, "one");
    await flag(page).click();
    await sheet(page).getByRole("button", { name: "I have an idea" }).click();
    await expect(sheet(page).getByRole("button", { name: "Send" })).toBeDisabled();
    await sheet(page).getByRole("textbox").fill("Show a timer");
    await sheet(page).getByRole("button", { name: "Send" }).click();
    await expect(sheet(page)).toContainText("Couldn\u2019t send");
    await sheet(page).getByRole("button", { name: "Copy to send in a text" }).click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("Show a timer");
    await sheet(page).getByRole("button", { name: "Cancel" }).click();
    await flag(page).click();
    await expect(sheet(page).getByRole("textbox")).toHaveValue("Show a timer");
    works = true;
    await sheet(page).getByRole("button", { name: "Send" }).click();
    await expect(sheet(page)).toContainText("Thanks, sent.");
    expect(sent.map((s) => s.id)).toEqual([sent[0].id, sent[0].id]);
  });

  test("suggestions can be sent from home, welcome back and the end report", async ({ page }) => {
    const sent = await capture(page);
    const suggest = async (screen: string) => {
      await tap2(btn(page, "Suggest something for the game"));
      await sheet(page).getByRole("textbox").fill("More bow-ties");
      await sheet(page).getByRole("button", { name: "Send" }).click();
      await sheet(page).getByRole("button", { name: "Close" }).click();
      expect(sent.at(-1)).toMatchObject({ kind: "idea", note: "More bow-ties", screen });
      expect(sent.at(-1)).not.toHaveProperty("question");
    };
    const tap2 = async (target: Locator) => {
      await lastPage(page);
      await target.click();
    };
    await page.goto("/index.html");
    await suggest("home");
    await begin(page);
    await answer(page, await current(page), "full");
    await btn(page, "Pause").click();
    await suggest("home");
    await restart(page);
    await playRound(page);
    await suggest("end");
  });
});

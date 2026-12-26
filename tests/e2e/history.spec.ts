import {
  addRows,
  entry,
  expect,
  fillForm,
  horizontalOverflow,
  signIn,
  status,
  storedRows,
  submitButton,
  test,
} from "./helpers";
import { createUser, deleteUser } from "../support/supabase";

const topics = ["Oldest topic", "Middle topic", "Newest topic"];

test("lists entries newest first", async ({ page, user }) => {
  await addRows(user, topics.map((topic) => ({ topic })));
  await signIn(page, user);
  await page.goto("/history");
  const tops: number[] = [];
  for (const topic of [...topics].reverse()) {
    const box = await page.getByText(topic, { exact: false }).first().boundingBox();
    expect(box, topic).not.toBeNull();
    tops.push(box!.y);
  }
  expect(tops).toEqual([...tops].sort((x, y) => x - y));
  await expect(page.getByRole("button", { name: /^Delete/ })).toHaveCount(3);
});

test("an entry saved in the form shows up in history", async ({ page, user }) => {
  await signIn(page, user);
  await page.getByRole("link", { name: "History" }).click();
  await expect(page).toHaveURL(/\/history$/);
  await expect(page.getByRole("button", { name: /^Delete/ })).toHaveCount(0);
  await page.getByRole("link", { name: "Log", exact: true }).click();
  await fillForm(page, { topic: "Fresh entry" });
  await submitButton(page).click();
  await expect(status(page)).toBeVisible();
  await page.getByRole("link", { name: "History" }).click();
  await expect(entry(page, "Fresh entry")).toBeVisible();
});

test("Keep leaves the entry; Yes, delete removes only that one", async ({ page, user }) => {
  await addRows(user, topics.map((topic) => ({ topic })));
  await signIn(page, user);
  await page.goto("/history");
  const question = page.getByText("Delete this entry?");

  await entry(page, "Middle topic").getByRole("button", { name: /^Delete/ }).click();
  await expect(question).toHaveCount(1);
  expect(await storedRows(user)).toHaveLength(3);
  await page.getByRole("button", { name: "Keep" }).click();
  await expect(question).toHaveCount(0);
  await expect(page.getByText("Middle topic")).toBeVisible();
  expect(await storedRows(user)).toHaveLength(3);

  await entry(page, "Middle topic").getByRole("button", { name: /^Delete/ }).click();
  await page.getByRole("button", { name: "Yes, delete" }).click();
  await expect(page.getByText("Middle topic")).toHaveCount(0);
  await expect(page.getByText("Oldest topic")).toBeVisible();
  await expect(page.getByText("Newest topic")).toBeVisible();
  expect((await storedRows(user)).map((r) => r.topic)).toEqual(["Newest topic", "Oldest topic"]);
});

test("a second user on the same device sees none of the first user's entries", async ({ page, user }) => {
  await addRows(user, [{ topic: "Private to the first user" }]);
  const second = await createUser("e2e-second");
  try {
    await signIn(page, user);
    await page.getByRole("link", { name: "History" }).click();
    await expect(page.getByText("Private to the first user")).toBeVisible();
    await page.getByRole("button", { name: "Sign out" }).click();
    await expect(page).toHaveURL(/\/login/);

    await signIn(page, second);
    await page.getByRole("link", { name: "History" }).click();
    await expect(page).toHaveURL(/\/history$/);
    await expect(page.getByText("Nothing logged yet.")).toBeVisible();
    await expect(page.getByText("Private to the first user")).toHaveCount(0);
    await page.reload();
    await expect(page.getByText("Nothing logged yet.")).toBeVisible();
    await expect(page.getByText("Private to the first user")).toHaveCount(0);
    await expect(page.getByRole("button", { name: /^Delete/ })).toHaveCount(0);
  } finally {
    await deleteUser(second);
  }
});

test("no horizontal scroll at 360px, even with a long unbroken topic and note", async ({ page, user }) => {
  await addRows(user, [{ topic: "x".repeat(120), stuck_between: "y".repeat(300) }]);
  await signIn(page, user);
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/history");
  await expect(entry(page, "x".repeat(120))).toBeVisible();
  expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
  await page.getByRole("button", { name: /^Delete/ }).click();
  expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
});

test("summary counts misses and answer changes, and names the pattern", async ({ page, user }, testInfo) => {
  const miss = { first_correct: true, changed: true, final_correct: false, knew_content: true, confidence: 4 };
  await addRows(user, [
    { topic: "Breathing problem or new confusion", ...miss, stuck_between: "Both seemed urgent" },
    { topic: "Which patient after shift report", ...miss },
    { topic: "Low potassium", ...miss },
    { topic: "Task for the UAP", first_correct: false, changed: false, final_correct: false, knew_content: false, confidence: 2 },
    { topic: "Sepsis bow-tie", first_correct: false, changed: true, final_correct: true, knew_content: true, confidence: 2 },
  ]);
  await signIn(page, user);
  await page.goto("/history");
  const summary = page.getByRole("region", { name: "Summary" });
  await expect(summary).toContainText("Too early to see a pattern");

  await addRows(user, [{ topic: "Chest tube", ...miss }]);
  await page.reload();
  await expect(summary).toContainText("Most misses are decisions");
  const value = (label: string) =>
    summary.locator("div", { has: page.getByText(label, { exact: true }) }).last().locator("dd");
  await expect(value("Questions logged")).toHaveText("6");
  await expect(value("Missed")).toHaveText("5");
  await expect(value("Missed, knew the content")).toHaveText("4");
  await expect(value("Missed, didn't know the content")).toHaveText("1");
  await expect(value("Changes that helped")).toHaveText("1");
  await expect(value("Changes that hurt")).toHaveText("4");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: testInfo.outputPath("history.png"), fullPage: true });
  await page.goto("/log");
  await page.screenshot({ path: testInfo.outputPath("log.png"), fullPage: true });
});

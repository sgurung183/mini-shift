import type { Locator, Page } from "@playwright/test";
import {
  alert,
  choose,
  expect,
  fillForm,
  group,
  horizontalOverflow,
  legends,
  radio,
  signIn,
  status,
  storedRows,
  stuckBox,
  submitButton,
  test,
  topicBox,
} from "./helpers";

test.beforeEach(async ({ page, user }) => {
  await signIn(page, user);
});

test("every question and answer in the spec is offered", async ({ page }) => {
  await choose(page, legends.changed, "Yes");
  const expected: Record<string, string[]> = {
    [legends.kind]: ["Who to see first", "What to do first", "Delegation", "Bow-tie", "Other"],
    [legends.confidence]: ["1", "2", "3", "4", "5"],
    [legends.first]: ["Right", "Wrong"],
    [legends.changed]: ["Yes", "No"],
    [legends.final]: ["Right", "Wrong"],
    [legends.rationale]: ["I knew this", "I didn't know this"],
  };
  for (const [legend, labels] of Object.entries(expected)) {
    await expect(group(page, legend).getByRole("radio")).toHaveCount(labels.length);
    for (const label of labels) await expect(radio(page, legend, label)).toHaveCount(1);
  }
});

test("saves an unchanged answer and resets the form", async ({ page, user }) => {
  await fillForm(page, {
    kind: "Delegation",
    topic: "  Feeding a stroke patient ",
    confidence: "4",
    first: "Wrong",
    knew: "I didn't know this",
    stuck: "A or C",
  });
  await submitButton(page).click();
  await expect(status(page)).toBeVisible();

  await expect(topicBox(page)).toHaveValue("");
  await expect(stuckBox(page)).toHaveValue("");
  await expect(page.locator("input[type=radio]:checked")).toHaveCount(0);

  const rows = await storedRows(user);
  expect(rows).toHaveLength(1);
  expect(rows[0]).toMatchObject({
    user_id: user.id,
    question_type: "delegate",
    topic: "Feeding a stroke patient",
    confidence: 4,
    first_correct: false,
    changed: false,
    final_correct: false,
    knew_content: false,
    stuck_between: "A or C",
  });
});

test("saves a changed answer", async ({ page, user }) => {
  await fillForm(page, { topic: "Chest tubes", first: "Right", changed: "Yes", final: "Wrong" });
  await submitButton(page).click();
  await expect(status(page)).toBeVisible();
  expect(await storedRows(user)).toMatchObject([
    { topic: "Chest tubes", first_correct: true, changed: true, final_correct: false, stuck_between: null },
  ]);
});

test("the final answer question shows only when the answer was changed", async ({ page, user }) => {
  await expect(group(page, legends.final)).toHaveCount(0);
  await choose(page, legends.changed, "Yes");
  await expect(group(page, legends.final)).toBeVisible();
  await choose(page, legends.final, "Right");
  await choose(page, legends.changed, "No");
  await expect(group(page, legends.final)).toHaveCount(0);

  // The hidden "Right" must not be saved.
  await fillForm(page, { topic: "Hidden answer", first: "Wrong", changed: "No" });
  await submitButton(page).click();
  await expect(status(page)).toBeVisible();
  expect(await storedRows(user)).toMatchObject([
    { first_correct: false, changed: false, final_correct: false },
  ]);
});

test("a missing topic shows an alert and keeps the other answers", async ({ page, user }) => {
  await fillForm(page, { kind: "Bow-tie", topic: "", confidence: "2", first: "Wrong", stuck: "B or D" });
  await submitButton(page).click();
  await expect(alert(page).first()).toHaveText(/\S/);
  await expect(radio(page, legends.kind, "Bow-tie")).toBeChecked();
  await expect(radio(page, legends.confidence, "2")).toBeChecked();
  await expect(radio(page, legends.first, "Wrong")).toBeChecked();
  await expect(radio(page, legends.changed, "No")).toBeChecked();
  await expect(radio(page, legends.rationale, "I knew this")).toBeChecked();
  await expect(stuckBox(page)).toHaveValue("B or D");
  expect(await storedRows(user)).toEqual([]);
});

test("changed with both answers right is refused, kept, and can be fixed", async ({ page, user }) => {
  await fillForm(page, { topic: "Potassium", first: "Right", changed: "Yes", final: "Right" });
  await submitButton(page).click();
  await expect(alert(page).first()).toHaveText(/\S/);
  await expect(topicBox(page)).toHaveValue("Potassium");
  await expect(radio(page, legends.first, "Right")).toBeChecked();
  await expect(radio(page, legends.changed, "Yes")).toBeChecked();
  await expect(radio(page, legends.final, "Right")).toBeChecked();
  expect(await storedRows(user)).toEqual([]);

  await choose(page, legends.first, "Wrong");
  await submitButton(page).click();
  await expect(status(page)).toBeVisible();
  await expect(alert(page)).toHaveCount(0);
  expect(await storedRows(user)).toMatchObject([
    { topic: "Potassium", first_correct: false, changed: true, final_correct: true },
  ]);
});

test("two entries can be saved in a row", async ({ page, user }) => {
  for (const topic of ["First of two", "Second of two"]) {
    await fillForm(page, { topic });
    await submitButton(page).click();
    await expect(topicBox(page)).toHaveValue("");
    await expect(status(page)).toBeVisible();
  }
  expect((await storedRows(user)).map((r) => r.topic)).toEqual(["Second of two", "First of two"]);
});

async function tabTo(page: Page, target: Locator) {
  for (let i = 0; i < 25; i += 1) {
    if (await target.evaluate((el) => el === document.activeElement)) return;
    await page.keyboard.press("Tab");
  }
  throw new Error(`Tab never reached ${target}`);
}

/** Tab lands on a group's first radio when none is checked; arrows move and select. */
async function pickByKeyboard(page: Page, legend: string, index: number) {
  const radios = group(page, legend).getByRole("radio");
  await tabTo(page, radios.first());
  await page.keyboard.press("Space");
  for (let i = 0; i < index; i += 1) await page.keyboard.press("ArrowDown");
  await expect(radios.nth(index)).toBeChecked();
}

test("the form can be completed with the keyboard alone", async ({ page, user }) => {
  await pickByKeyboard(page, legends.kind, 1);
  await tabTo(page, topicBox(page));
  await page.keyboard.type("Keyboard topic");
  await pickByKeyboard(page, legends.confidence, 4);
  await pickByKeyboard(page, legends.first, 1);
  await pickByKeyboard(page, legends.changed, 0);
  await pickByKeyboard(page, legends.final, 0);
  await pickByKeyboard(page, legends.rationale, 1);
  await tabTo(page, stuckBox(page));
  await page.keyboard.type("A or B");
  await tabTo(page, submitButton(page));
  await page.keyboard.press("Enter");
  await expect(status(page)).toBeVisible();
  expect(await storedRows(user)).toMatchObject([
    {
      question_type: "do_first",
      topic: "Keyboard topic",
      confidence: 5,
      first_correct: false,
      changed: true,
      final_correct: true,
      knew_content: false,
      stuck_between: "A or B",
    },
  ]);
});

test("a full-length note with line breaks is accepted", async ({ page, user }) => {
  // Browsers post each line break as two characters, but count it as one.
  const note = `${"a".repeat(149)}\n${"b".repeat(150)}`;
  await fillForm(page, { topic: "Long note", stuck: note });
  await submitButton(page).click();
  await expect(status(page)).toBeVisible();
  expect(await storedRows(user)).toHaveLength(1);
});

test("no horizontal scroll at 360px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await choose(page, legends.changed, "Yes");
  expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
});

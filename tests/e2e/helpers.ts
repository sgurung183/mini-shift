import { test as base, expect, type Locator, type Page } from "@playwright/test";
import {
  createUser,
  deleteUser,
  signedInClient,
  validRow,
  type TestUser,
} from "../support/supabase";

export { expect };

/** `user` is a fresh account, removed after the test. */
export const test = base.extend<{ user: TestUser }>({
  user: async ({}, provide) => {
    const user = await createUser("e2e");
    await provide(user);
    await deleteUser(user);
  },
});

export const legends = {
  kind: "Kind of question",
  confidence: "How sure were you before submitting?",
  first: "Was your first choice right?",
  changed: "Did you change your answer?",
  final: "Was your final answer right?",
  rationale: "After the rationale",
} as const;

// Next.js renders its own empty role="alert" element for route changes.
export const alert = (page: Page) =>
  page.locator('[role="alert"]:not(#__next-route-announcer__)');
export const status = (page: Page) => page.getByRole("status").filter({ hasText: "Saved" });

export const topicBox = (page: Page) => page.getByRole("textbox", { name: /^Topic/ });
export const stuckBox = (page: Page) =>
  page.getByRole("textbox", { name: /^What were you stuck between\?/ });
export const submitButton = (page: Page) => page.locator("form:has([name=topic]) button");

export const group = (page: Page, legend: string) =>
  page.getByRole("group", { name: legend }).or(page.getByRole("radiogroup", { name: legend }));

export const radio = (page: Page, legend: string, label: string): Locator =>
  /^\d$/.test(label)
    ? group(page, legend).getByRole("radio", { name: new RegExp(`^${label}\\b`) })
    : group(page, legend).getByRole("radio", { name: label, exact: true });

export async function choose(page: Page, legend: string, label: string) {
  await radio(page, legend, label).check();
}

export async function signIn(page: Page, user: TestUser) {
  await page.goto("/login");
  await page.getByLabel("Email").fill(user.email);
  await page.getByLabel("Password").fill(user.password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/log$/);
  await expect(topicBox(page)).toBeVisible();
}

export type Answers = {
  kind?: string;
  topic: string;
  confidence?: string;
  first?: "Right" | "Wrong";
  changed?: "Yes" | "No";
  final?: "Right" | "Wrong";
  knew?: "I knew this" | "I didn't know this";
  stuck?: string;
};

export async function fillForm(page: Page, answers: Answers) {
  await choose(page, legends.kind, answers.kind ?? "Who to see first");
  await topicBox(page).fill(answers.topic);
  await choose(page, legends.confidence, answers.confidence ?? "3");
  await choose(page, legends.first, answers.first ?? "Right");
  await choose(page, legends.changed, answers.changed ?? "No");
  if (answers.final) await choose(page, legends.final, answers.final);
  await choose(page, legends.rationale, answers.knew ?? "I knew this");
  if (answers.stuck) await stuckBox(page).fill(answers.stuck);
}

/** The user's stored rows, read back through the API, newest first. */
export async function storedRows(user: TestUser) {
  const client = await signedInClient(user);
  const { data, error } = await client
    .from("question_logs")
    .select()
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

/** Adds rows one at a time so each has a later created_at than the last. */
export async function addRows(user: TestUser, rows: Partial<Record<keyof typeof validRow, unknown>>[]) {
  const client = await signedInClient(user);
  for (const row of rows) {
    const { error } = await client.from("question_logs").insert({ ...validRow, ...row });
    if (error) throw error;
  }
}

/** The innermost element holding both this topic and a Delete button. */
export const entry = (page: Page, topic: string) =>
  page
    .locator("li, article, section, div, tr")
    .filter({ hasText: topic })
    .filter({ has: page.getByRole("button", { name: /^Delete/ }) })
    .last();

export const horizontalOverflow = (page: Page) =>
  page.evaluate(() => {
    const el = document.documentElement;
    return Math.max(el.scrollWidth, document.body.scrollWidth) - el.clientWidth;
  });

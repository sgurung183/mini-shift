import { alert, expect, signIn, test, topicBox } from "./helpers";

for (const path of ["/", "/log", "/history", "/no-such-page"]) {
  test(`signed-out visitor to ${path} is sent to /login`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveURL(/\/login(\?.*)?$/);
    await expect(page.getByRole("button", { name: "Sign in" })).toBeVisible();
  });
}

test("login page has no sign-up link and none of the signed-in header", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByLabel("Email")).toBeVisible();
  await expect(page.getByText(/sign up|create account/i)).toHaveCount(0);
  await expect(page.getByRole("link", { name: "History" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Sign out" })).toHaveCount(0);
});

test("wrong password and unknown email show an alert and stay on /login", async ({ page, user }) => {
  await page.goto("/login");
  for (const email of [user.email, "nobody@example.com"]) {
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password").fill("not-the-password");
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(alert(page)).toHaveText(/\S/);
    await expect(page).toHaveURL(/\/login/);
    await page.reload();
  }
});

test("good login goes to /log, survives a reload, and / leads to /log", async ({ page, user }) => {
  await signIn(page, user);
  await page.reload();
  await expect(page).toHaveURL(/\/log$/);
  await page.goto("/");
  await expect(page).toHaveURL(/\/log$/);
  await page.getByRole("link", { name: "History" }).click();
  await expect(page).toHaveURL(/\/history$/);
  await page.getByRole("link", { name: "Log", exact: true }).click();
  await expect(page).toHaveURL(/\/log$/);
});

test("sign out ends the session", async ({ page, user }) => {
  await signIn(page, user);
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/login/);
  for (const path of ["/log", "/history"]) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/login/);
    await expect(topicBox(page)).toHaveCount(0);
  }
});

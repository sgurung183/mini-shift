import { existsSync } from "node:fs";
import { chromium, defineConfig, devices } from "@playwright/test";
import { localStack, supabaseCli } from "./tests/support/supabase";

const port = 3100;
const baseURL = `http://127.0.0.1:${port}`;
const stack = localStack();
// Workers reload this file; only the first load needs to apply migrations.
if (!process.env.TEST_WORKER_INDEX) supabaseCli("migration", "up", "--local");

// Some machines ship a system Chromium in place of Playwright's own download.
const systemChromium = "/opt/pw-browsers/chromium";
const executablePath =
  !existsSync(chromium.executablePath()) && existsSync(systemChromium) ? systemChromium : undefined;

export default defineConfig({
  testDir: "tests/e2e",
  outputDir: "node_modules/.cache/playwright-results",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 3,
  timeout: 45_000,
  expect: { timeout: 10_000 },
  reporter: [["list"]],
  use: {
    ...devices["Pixel 7"],
    baseURL,
    trace: "retain-on-failure",
    launchOptions: { executablePath },
  },
  webServer: {
    command: `npx next build && npx next start -H 127.0.0.1 -p ${port}`,
    url: `${baseURL}/login`,
    timeout: 240_000,
    reuseExistingServer: false,
    env: {
      NEXT_TELEMETRY_DISABLED: "1",
      NEXT_PUBLIC_SUPABASE_URL: stack.url,
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: stack.publishableKey,
      NEXT_PUBLIC_SUPABASE_ANON_KEY: stack.publishableKey,
    },
  },
});

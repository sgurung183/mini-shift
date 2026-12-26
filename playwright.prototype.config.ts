import { existsSync } from "node:fs";
import { defineConfig } from "@playwright/test";

// The one-page prototype only: a static server, no Supabase and no Next build.
const port = 8137;
const shell = "/opt/pw-browsers/headless_shell_as_downloaded/chrome-headless-shell";

export default defineConfig({
  testDir: "tests/prototype",
  outputDir: "node_modules/.cache/playwright-prototype-results",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 4,
  timeout: 45_000,
  expect: { timeout: 3_000 },
  reporter: [["list"]],
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    viewport: { width: 390, height: 844 },
    // One test turns motion back on.
    contextOptions: { reducedMotion: "reduce" },
    timezoneId: "America/New_York",
    actionTimeout: 4_000,
    launchOptions: { executablePath: existsSync(shell) ? shell : undefined },
  },
  webServer: {
    command: `python3 -m http.server ${port} --bind 127.0.0.1 --directory prototype`,
    url: `http://127.0.0.1:${port}/index.html`,
    reuseExistingServer: false,
  },
});

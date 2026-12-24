import { defineConfig, devices } from "@playwright/test";

const edge = process.env.PHILORIA_TEST_EDGE === "1";
const baseURL = "http://127.0.0.1:3410";

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 75000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  use: { baseURL, trace: "retain-on-failure" },
  webServer: {
    command: "pnpm dev --hostname 127.0.0.1 --port 3410",
    url: baseURL,
    timeout: 120000,
    env: { NEXT_TELEMETRY_DISABLED: "1", PHILORIA_DEMO: "1" },
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel: edge ? "msedge" : undefined } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel: edge ? "msedge" : undefined } },
  ],
});

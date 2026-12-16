import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:18773";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  workers: 1,
  timeout: 180000,
  webServer: { command: "node tests/serve.mjs", url: baseURL + "/health" },
  use: { baseURL },
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    { name: "firefox", use: { browserName: "firefox" } },
    { name: "webkit", use: { browserName: "webkit" } },
  ],
});

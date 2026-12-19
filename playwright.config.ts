import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  workers: 1,
  reporter: "list",
  use: {
    channel: process.env.CI ? undefined : "chrome",
    baseURL: "http://127.0.0.1:4181",
    viewport: { width: 1360, height: 960 },
  },
  webServer: {
    command: "pnpm exec vite preview --host 127.0.0.1 --port 4181 --strictPort",
    url: "http://127.0.0.1:4181",
  },
});

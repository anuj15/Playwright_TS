import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  fullyParallel: true,
  reporter: "list",
  use: {
    trace: "on-first-retry",
    ignoreHTTPSErrors: true,
  },
  projects: [
    {
      name: "SauceDemo",
      testDir: "./tests/sauce-ui",
      use: {
        ...devices["Desktop Chrome"],
        viewport: null,
        deviceScaleFactor: undefined,
        baseURL: "https://www.saucedemo.com",
        launchOptions: {
          headless: false,
          args: [
            "--start-maximized",
            "--disable-infobars",
            "--disable-extensions",
            "--disable-gpu",
            "--disable-dev-shm-usage",
            "--no-sandbox",
          ],
        },
      },
    },
    {
      name: "Booker-API",
      testDir: "./tests/booker-api",
      use: {
        baseURL: "https://restful-booker.herokuapp.com",
      },
    },
  ],
});

import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  fullyParallel: true, // allows parallel execution
  retries: process.env.CI ? 1 : 0, // retry once in CI, never in local
  workers: process.env.CI ? 1 : undefined, // runs tests one at a time in CI. undefined means Playwright picks a default, which is about half your CPU cores
  timeout: 60_000, // timeout for each test in milliseconds
  reporter: "list", // shows one line per test in terminal with its result
  use: {
    trace: process.env.CI ? "on-first-retry" : "retain-on-failure", // locally: Recorded every time but kept only if the test fails; CI: only on first retry of a failed test
    ignoreHTTPSErrors: true, // ignores http certificate errors
    colorScheme: "dark", // only affects sites that support dark mode
    locale: "en-US", // set user preferred locale
    acceptDownloads: true, // accepts downloading files (default is true)
    offline: false, // helps emulate network online/offline. Default is false.
  },
  expect: {
    timeout: 5_000, // max time expect should wait for conditions to be met
  },
  projects: [
    {
      name: "SauceDemo", // any name picked by user
      testDir: "./tests/sauce-ui", // path where spec files are located
      use: {
        ...devices["Desktop Chrome"],
        viewport: null, // no default viewport
        deviceScaleFactor: undefined, // no default scale factor for viewport. Playwright gives error if it is not set when viewport is set to null
        baseURL: "https://www.saucedemo.com", // base url set by user
        launchOptions: {
          headless: false, // launch browser in headed mode
          args: [
            "--start-maximized", // maximize browser
            "--disable-infobars", // hide all info bars
            "--disable-extensions", // disable all browser extensions
            "--disable-gpu", // disable gpu
            "--disable-dev-shm-usage", // makes Chrome use /tmp instead of /dev/shm for shared memory. It's mainly a Docker and low-memory workaround
            "--no-sandbox", // do not run in sandbox as it turns off Chrome's security sandbox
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

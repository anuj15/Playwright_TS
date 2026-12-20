import { test, expect } from "@playwright/test";

test.describe("Sample Test", () => {
    test("Basic Test", async ({ page }) => {
        await page.goto("/");
    });
});

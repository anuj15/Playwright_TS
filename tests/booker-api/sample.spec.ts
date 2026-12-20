import { test } from "@playwright/test";
import * as dotenv from "dotenv";

dotenv.config();

test.describe("Booker API", () => {
  test("API", async ({ request }) => {
    const header = { "Content-Type": "application/json" };
    const payload = {
      username: process.env.BOOKING_USERNAME,
      password: process.env.BOOKING_PASSWORD,
    };
    await request.post("/auth", { headers: header, data: payload });
  });
});

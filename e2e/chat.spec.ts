import { expect, test } from "@playwright/test";

test("primary chat flow from empty state to assistant reply", async ({ page }) => {
  await page.route("**/api/chat", async (route) => {
    if (route.request().method() !== "POST") {
      await route.continue();
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: "text/plain; charset=utf-8",
      headers: {
        "X-Vercel-AI-Data-Stream": "v1",
      },
      body: [
        '0:"Hello from the test assistant"\n',
        'd:{"finishReason":"stop"}\n',
      ].join(""),
    });
  });

  await page.goto("/");

  await expect(page.getByRole("heading", { name: /capstone dashboard/i })).toBeVisible();
  await expect(page.getByText(/no messages yet/i)).toBeVisible();

  await page.getByLabel("Message").fill("Hello from Playwright");
  await page.getByRole("button", { name: /send/i }).click();

  await expect(page.getByLabel("Your message")).toHaveText("Hello from Playwright");
  await expect(page.getByLabel("Assistant message")).toHaveText(
    "Hello from the test assistant"
  );
});

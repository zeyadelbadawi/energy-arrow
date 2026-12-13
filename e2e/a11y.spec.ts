import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

test("skip link is the first stop and lands on main", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium");
  await page.goto("/services");
  await page.keyboard.press("Tab");
  const skip = page.locator(":focus");
  await expect(skip).toHaveAttribute("href", "#main");
  await skip.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("in-page nav follows the reader and resets at the top", async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) < 1024, "the staff shows on wide screens");
  await page.goto("/services/water-sewerage");
  const nav = page.locator("nav.staff");
  const first = nav.locator("a").first();
  const last = nav.locator("a").last();
  await expect(first).toHaveAttribute("aria-current", "location");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(last).toHaveAttribute("aria-current", "location");
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(first).toHaveAttribute("aria-current", "location");
});

test("interactive elements have accessible names", async ({ page }) => {
  for (const path of ["/", "/contact", "/en/services/roads-asphalt"]) {
    await page.goto(path);
    const unnamed = await page.locator("a, button, input:not([type=hidden]), textarea, select").evaluateAll((els) =>
      els
        .filter((el) => {
          const e = el as HTMLElement;
          if (e.closest("[aria-hidden='true']") || e.offsetParent === null) return false;
          const label = (e as HTMLInputElement).labels?.length ? "x" : "";
          return !(e.getAttribute("aria-label") || e.getAttribute("aria-labelledby") || label || e.textContent?.trim() || e.getAttribute("title"));
        })
        .map((e) => e.outerHTML.slice(0, 120)),
    );
    expect(unnamed, path).toEqual([]);
  }
});

test("phone menu opens as a dialog and closes with Escape", async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) >= 1024, "phone layout only");
  await page.goto("/");
  const toggle = page.locator('button[aria-haspopup="dialog"]');
  await toggle.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(dialog.getByRole("link", { name: "خدماتنا" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

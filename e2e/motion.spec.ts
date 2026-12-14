import { expect, test, type Page } from "@playwright/test";

const pages = ["/", "/about", "/services/roads-asphalt", "/projects", "/quality", "/domo", "/en/projects/restaurant-chains"];

const hiddenCount = (page: Page) =>
  page.evaluate(
    () =>
      Array.from(document.querySelectorAll<HTMLElement>("#main *")).filter(
        (el) =>
          getComputedStyle(el).opacity === "0" &&
          !el.closest(".scene") &&
          // Hover previews stay hidden until the pointer is over their row.
          !el.matches("[data-pv] .pv-img") &&
          el.getBoundingClientRect().height > 0,
      ).length,
  );

test.describe("section motion", () => {
  for (const path of pages) {
    test(`${path}: everything is shown after reading down the page`, async ({ page }) => {
      await page.goto(path);
      await page.waitForLoadState("load");
      await page.waitForTimeout(800);
      // Read down to the very end (the home splash holds the scroll for its first moments).
      for (let i = 0; i < 200; i++) {
        await page.mouse.wheel(0, 500);
        await page.waitForTimeout(60);
        const atEnd = await page.evaluate(() => window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2);
        if (atEnd) break;
      }
      await page.waitForTimeout(2200);
      expect(await hiddenCount(page)).toBe(0);
    });
  }

  test("a jump to the end still shows what was skipped", async ({ page }) => {
    await page.goto("/about");
    await page.waitForLoadState("load");
    await page.waitForTimeout(800);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(600);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(2200);
    expect(await hiddenCount(page)).toBe(0);
  });

  test("reduced motion hides nothing", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/about");
    await page.waitForLoadState("load");
    expect(await page.locator("[data-ms]").count()).toBe(0);
    expect(await hiddenCount(page)).toBe(0);
  });

  test("the layout never shifts while sections animate", async ({ page }) => {
    await page.goto("/about");
    await page.evaluate(() => {
      (window as unknown as { cls: number }).cls = 0;
      new PerformanceObserver((l) => {
        for (const e of l.getEntries() as unknown as { value: number; hadRecentInput: boolean }[])
          if (!e.hadRecentInput) (window as unknown as { cls: number }).cls += e.value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    for (let i = 0; i < 20; i++) {
      await page.mouse.wheel(0, 500);
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(1500);
    expect(await page.evaluate(() => (window as unknown as { cls: number }).cls)).toBeLessThan(0.02);
  });
});

import { expect, test, type Page } from "@playwright/test";

const scene = (page: Page) => page.locator("[data-scene]");

async function scrollScene(page: Page, f: number) {
  await page.evaluate((f) => {
    const s = document.querySelector<HTMLElement>("[data-scene]")!;
    const st = s.querySelector<HTMLElement>(".scene-stage")!;
    window.scrollTo(0, (s.offsetHeight - st.offsetHeight) * f);
  }, f);
}

test.describe("motion tier", () => {
  test("splash releases, footage plays and follows the scroll", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-motion", "on");
    await expect(page.locator("html")).toHaveAttribute("data-splash", "seen", { timeout: 15_000 });
    await expect(scene(page)).toHaveAttribute("data-playing", "true");
    await expect(page.locator("h1")).toBeVisible();

    await scrollScene(page, 0.4);
    await expect.poll(async () => Number(await scene(page).evaluate((s) => s.style.getPropertyValue("--seq-progress")))).toBeGreaterThan(0.3);

    const marks = page.locator(".scene-callouts [data-at]");
    const isPhone = (page.viewportSize()?.width ?? 0) < 768;
    await scrollScene(page, 0.95);
    if (isPhone) {
      await expect(page.locator(".scene-callouts")).toBeHidden();
    } else {
      await expect(marks).toHaveCount(4);
      for (const m of await marks.all()) await expect(m).toHaveAttribute("data-shown", "true");
    }

    // back to the top: copy returns
    await scrollScene(page, 0);
    await expect(page.locator(".scene-copy")).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("skip link jumps past the section", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-splash", "seen", { timeout: 15_000 });
    await page.locator(".scene-skip").click();
    await expect(page.locator("#facts")).toBeInViewport();
  });
});

test.describe("still tier", () => {
  test.use({ reducedMotion: "reduce" });

  test("reduced motion gets the still frame with marks and no splash", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
    await expect(page.locator(".splash")).toBeHidden();
    const still = page.locator(".scene-still img");
    await expect(still).toBeVisible();
    await expect(still).toHaveAttribute("alt", /.+/);
    expect(await still.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
    await expect(page.locator(".scene-canvas")).toBeHidden();
    if ((page.viewportSize()?.width ?? 0) >= 768) {
      for (const m of await page.locator(".scene-callouts [data-at]").all()) await expect(m).toBeVisible();
    }
    // page scrolls normally
    await page.mouse.wheel(0, 1200);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(500);
  });
});

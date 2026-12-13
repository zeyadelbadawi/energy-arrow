import { expect, test } from "@playwright/test";

/** Every URL in the sitemap, as a path. */
async function sitemapPaths(request: import("@playwright/test").APIRequestContext) {
  const xml = await (await request.get("/sitemap.xml")).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
}

test("sitemap lists both locales of every page", async ({ request }) => {
  const paths = await sitemapPaths(request);
  expect(paths.length).toBeGreaterThanOrEqual(30);
  for (const p of paths.filter((p) => !p.startsWith("/en"))) {
    expect(paths, `English twin of ${p}`).toContain(p === "/" ? "/en" : `/en${p}`);
  }
});

test("every sitemap page renders cleanly", async ({ page, request }) => {
  test.setTimeout(180_000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`${page.url()}: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`${page.url()}: ${m.text()}`);
  });

  for (const path of await sitemapPaths(request)) {
    const res = await page.goto(path, { waitUntil: "domcontentloaded" });
    expect(res?.status(), path).toBe(200);

    const en = path === "/en" || path.startsWith("/en/");
    await expect(page.locator("html"), path).toHaveAttribute("lang", en ? "en" : "ar");
    await expect(page.locator("html"), path).toHaveAttribute("dir", en ? "ltr" : "rtl");
    await expect(page.locator("h1"), path).toHaveCount(1);
    await expect(page.locator("main"), path).toHaveCount(1);

    const title = await page.title();
    expect(title.length, `${path} title`).toBeGreaterThan(5);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical && new URL(canonical).pathname.replace(/\/$/, "") || "/", path).toBe(path.replace(/\/$/, "") || "/");
    await expect(page.locator('link[rel="alternate"][hreflang="ar"]'), path).toHaveCount(1);
    await expect(page.locator('link[rel="alternate"][hreflang="en"]'), path).toHaveCount(1);
    await expect(page.locator('meta[name="description"]'), path).toHaveCount(1);

    // every image says what it is, or says it is decorative
    expect(await page.locator("img:not([alt])").count(), `${path} images without alt`).toBe(0);
  }
  expect(errors).toEqual([]);
});

test("Arabic URLs with the /ar prefix redirect to the bare path", async ({ request }) => {
  const res = await request.get("/ar/about", { maxRedirects: 0 });
  expect(res.status()).toBe(308);
  expect(res.headers().location).toMatch(/\/about$/);
});

test("unknown pages return 404 with a way back", async ({ page }) => {
  const res = await page.goto("/no-such-page");
  expect(res?.status()).toBe(404);
  await expect(page.locator("a[href='/']").first()).toBeVisible();
});

test("internal links all resolve", async ({ page, request }) => {
  test.setTimeout(120_000);
  const seen = new Set<string>();
  for (const path of ["/", "/en"]) {
    await page.goto(path);
    const hrefs = await page.locator("a[href^='/']").evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
    for (const h of hrefs) seen.add(h.split("#")[0] || "/");
  }
  for (const h of seen) {
    const res = await request.get(h, { maxRedirects: 0 });
    expect(res.status(), h).toBeLessThan(400);
  }
});

test("security headers are set", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["referrer-policy"]).toBeTruthy();
});

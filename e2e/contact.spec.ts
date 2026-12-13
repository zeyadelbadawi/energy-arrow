import { expect, test } from "@playwright/test";

test("empty submit flags the required fields without losing the form", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "إرسال الطلب" }).click();
  await expect(page.locator(".form-alert")).toContainText("راجع الحقول");
  for (const f of ["name", "phone", "email", "message"]) {
    await expect(page.locator(`#f-${f}`)).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator(`#e-${f}`)).toBeVisible();
  }
  await expect(page.locator("#f-company")).not.toHaveAttribute("aria-invalid", "true");
});

test("values survive a rejected submit", async ({ page }) => {
  await page.goto("/en/contact");
  await page.locator("#f-name").fill("Test Person");
  await page.locator("#f-email").fill("not-an-email");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.locator(".form-alert")).toBeVisible();
  await expect(page.locator("#f-name")).toHaveValue("Test Person");
  await expect(page.locator("#f-email")).toHaveAttribute("aria-invalid", "true");
});

test("a query string preselects the topic", async ({ page }) => {
  await page.goto("/en/contact?subject=tender&division=water-sewerage");
  await expect(page.locator('input[name="subject"][value="tender"]')).toBeChecked();
  await expect(page.locator('input[name="division"]')).toHaveValue("water-sewerage");
});

test("a valid enquiry reaches the server", async ({ page }) => {
  await page.goto("/en/contact");
  await page.locator('input[name="subject"][value="project"]').check();
  await page.locator("#f-name").fill("Test Person");
  await page.locator("#f-phone").fill("+966 50 000 0000");
  await page.locator("#f-email").fill("test@example.com");
  await page.locator("#f-message").fill("A test enquiry from the end-to-end suite.");
  await page.waitForTimeout(2700); // the form ignores submissions faster than a person could type
  await page.getByRole("button", { name: "Send enquiry" }).click();
  // With RESEND_API_KEY set the visitor sees the thank-you; without it, the fallback with our address.
  const ok = page.getByRole("status").filter({ hasText: "We have your enquiry" });
  const fallback = page.locator(".form-alert").filter({ hasText: "info@energy-arrow.com" });
  await expect(ok.or(fallback)).toBeVisible();
});

test("a submit faster than a person can type is never reported as sent", async ({ page }) => {
  await page.goto("/en/contact");
  await page.locator("#f-name").fill("Test Person");
  await page.locator("#f-phone").fill("+966 50 000 0000");
  await page.locator("#f-email").fill("test@example.com");
  await page.locator("#f-message").fill("Filled at autofill speed.");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.locator(".form-alert")).toContainText("info@energy-arrow.com");
  await expect(page.locator("#f-name")).toHaveValue("Test Person");
});

import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("a guest reaches a chapter and keeps preferences and a saved work", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("heading", { name: "حيث تبدأ العوالم" })).toBeVisible();
  await page.getByRole("link", { name: "استكشف الروايات", exact: true }).click();
  await page.getByRole("heading", { name: "مدينة الأبواب" }).getByRole("link").click();
  await page.getByRole("button", { name: "احفظ الرواية" }).click();
  await page.getByRole("main").getByRole("link", { name: "ابدأ القراءة" }).click();
  await expect(page.getByRole("heading", { name: "الباب الثامن" })).toBeVisible();
  await expect(page.locator("[data-paragraph]").first()).toBeVisible();
  await page.getByRole("button", { name: "إعدادات القراءة" }).click();
  await page.getByRole("button", { name: "ورق", exact: true }).click();
  await page.getByRole("button", { name: "إغلاق" }).click();
  await expect(page.getByRole("main")).toHaveAttribute("data-palette", "paper");
  await expect(page.getByRole("button", { name: "إعدادات القراءة" })).toBeFocused();
  await page.getByRole("button", { name: "ضع علامة هنا" }).click();
  await page.reload();
  await expect(page.getByRole("main")).toHaveAttribute("data-palette", "paper");
  await page.goto("/library");
  await expect(page.getByRole("heading", { name: "الروايات المحفوظة" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "علامات القراءة" })).toBeVisible();
});

test("reading resumes near the same paragraph", async ({ page }) => {
  await page.goto("/read/city-of-doors/chapter-1");
  await page.locator("#p-7").evaluate(async (element) => {
    await document.fonts.ready;
    element.scrollIntoView({ block: "start" });
  });
  await expect.poll(() => page.evaluate(() => {
    const raw = localStorage.getItem("philoria-library-v1") ?? "{}";
    return JSON.parse(raw).progress?.["city-of-doors"]?.paragraph;
  })).toBe("p-7");
  await page.reload();
  await expect.poll(() => page.locator("#p-7").evaluate((element) => Math.round(element.getBoundingClientRect().top)))
    .toBeGreaterThan(65);
  await expect.poll(() => page.locator("#p-7").evaluate((element) => Math.round(element.getBoundingClientRect().top)))
    .toBeLessThan(150);
});

test("the reader and homepage pass automated accessibility checks", async ({ page }) => {
  for (const route of ["/", "/read/city-of-doors/chapter-1"]) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    expect(result.violations).toEqual([]);
  }
});

test("a nonexistent chapter returns 404", async ({ page }) => {
  const response = await page.goto("/read/city-of-doors/private-draft");
  expect(response?.status()).toBe(404);
});

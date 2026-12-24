import { test, expect } from "@playwright/test";

test("launch and chapter remain readable across supported widths", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Viewport sweep uses the desktop browser context.");
  for (const route of ["/", "/read/city-of-doors/chapter-1"]) {
    await page.goto(route);
    for (const width of [320, 375, 430, 768, 1280, 1440, 1920, 2560]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(() => document.fonts.ready);
      const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
      expect(fits, route + " at " + width + "px").toBe(true);
      if (width === 375 || width === 1440) {
        const image = route === "/" ? "launch" : "reader";
        await page.screenshot({ path: testInfo.outputPath(image + "-" + width + ".png"), fullPage: true, animations: "disabled" });
      }
    }
  }
});

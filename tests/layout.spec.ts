import { test, expect } from "@playwright/test";
import { pages } from "./helpers";

test.describe("Layout", () => {
  for (const path of pages.slice(0, 3)) {
    test(`no sideways scrolling on ${path}`, async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

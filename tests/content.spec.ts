import { test, expect } from "@playwright/test";
import { pages } from "./helpers";

// Writing rules for this portfolio, checked on every page.
test.describe("Content rules", () => {
  test("no em dashes and no placeholder text on any page", async ({ page }, info) => {
    test.skip(info.project.name === "mobile", "Content is the same on every device");
    for (const path of pages) {
      await page.goto(path);
      const text = await page.locator("body").innerText();
      expect(text.includes("\u2014"), `em dash on ${path}`).toBe(false);
      expect(/lorem ipsum|TODO|undefined/i.test(text), `placeholder on ${path}`).toBe(false);
    }
  });
});

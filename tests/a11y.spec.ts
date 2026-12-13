import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { open } from "./helpers";

for (const theme of ["day", "night"]) {
  test(`${theme} theme has no serious or critical axe violations`, async ({ page }, info) => {
    test.skip(info.project.name === "mobile", "Accessibility is checked once, on desktop");
    await open(page);
    const root = page.locator(".max-root");
    if ((await root.getAttribute("data-theme")) !== theme) {
      await page.locator('.dock [data-act="toggleTheme"]').click();
      await expect(root).toHaveAttribute("data-theme", theme);
    }
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${v.id}: ${v.nodes.length} element(s) e.g. ${v.nodes[0]?.target}`)).toEqual([]);
  });
}

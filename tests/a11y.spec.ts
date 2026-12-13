import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const targets = [
  { name: "home", path: "/" },
  { name: "case study", path: "/work/partpilot/" },
  { name: "game mode menu", path: "/play/", start: true },
];

test.describe("Accessibility", () => {
  for (const t of targets) {
    test(`${t.name} has no serious or critical axe violations`, async ({ page }, info) => {
      test.skip(info.project.name === "mobile", "Accessibility is checked once, on desktop");
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(t.path);
      if (t.start) await page.keyboard.press("Enter");
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(serious.map((v) => `${v.id}: ${v.nodes.length} element(s)`)).toEqual([]);
    });
  }
});

import { test, expect } from "@playwright/test";
import { pages } from "./helpers";

test.describe("Links", () => {
  test("every internal link opens a real page", async ({ page, request }, info) => {
    test.skip(info.project.name === "mobile", "Links are the same on every device");
    const seen = new Set<string>();
    for (const path of pages) {
      await page.goto(path);
      const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => (a as HTMLAnchorElement).href));
      for (const href of hrefs) {
        const url = new URL(href);
        if (url.origin !== new URL(page.url()).origin) continue;
        const target = url.pathname;
        if (seen.has(target)) continue;
        seen.add(target);
        const res = await request.get(target);
        expect(res.status(), `${target} linked from ${path}`).toBe(200);
      }
    }
    expect(seen.size).toBeGreaterThan(5);
  });

  test("external links open in a new tab safely", async ({ page }) => {
    for (const path of ["/", "/play/"]) {
      await page.goto(path);
      const bad = await page.$$eval('a[href^="http"]', (as) =>
        as
          .filter((a) => !a.href.startsWith(location.origin))
          .filter((a) => a.getAttribute("target") !== "_blank" || !(a.getAttribute("rel") ?? "").includes("noopener"))
          .map((a) => a.href),
      );
      expect(bad, `on ${path}`).toEqual([]);
    }
  });
});

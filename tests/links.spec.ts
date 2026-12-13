import { test, expect } from "@playwright/test";
import { open } from "./helpers";

test("every in-page link points at a section that exists", async ({ page }) => {
  await open(page);
  const missing = await page.evaluate(() =>
    Array.from(document.querySelectorAll('a[href^="#"]'))
      .map((a) => a.getAttribute("href")!)
      .filter((h) => h.length > 1 && !h.startsWith("#case-") && !document.getElementById(h.slice(1)))
  );
  expect(missing).toEqual([]);
});

test("links that open a new tab are safe", async ({ page }) => {
  await open(page);
  const unsafe = await page.evaluate(() =>
    Array.from(document.querySelectorAll('a[target="_blank"]')).filter((a) => !(a.getAttribute("rel") || "").includes("noopener")).length
  );
  expect(unsafe).toBe(0);
});

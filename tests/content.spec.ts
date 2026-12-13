import { test, expect } from "@playwright/test";
import { open } from "./helpers";

test.describe("Content rules", () => {
  test("only the public email is shown, no phone number", async ({ page }) => {
    await open(page);
    const html = await page.content();
    expect(html).toContain("mailto:azzizghofur@gmail.com");
    expect(html).not.toMatch(/0851\s?7339|\+62\s?851/);
    expect(html).not.toContain("afrisdavid");
  });

  test("the XLSMART internship is not called MBKM", async ({ page }) => {
    await open(page);
    expect(await page.content()).not.toMatch(/MBKM/i);
  });

  test("game mode and dropped entries are gone", async ({ page }) => {
    await open(page);
    const html = await page.content();
    expect(html).not.toMatch(/Game mode|href="#play"|\/play\//);
    expect(html).not.toContain("Bagi Adil");
  });

  test("competition run lists 9 entries", async ({ page }) => {
    await open(page);
    await expect(page.locator("#competitions .hz-track > article")).toHaveCount(9);
    await expect(page.locator("#competitions")).toContainText("9 entries. 5 placed, 2 still running.");
  });

  test("certificates link to Coursera verification", async ({ page }) => {
    await open(page);
    const hrefs = await page.locator("#certs a.gc").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    expect(hrefs).toHaveLength(4);
    for (const h of hrefs) expect(h).toMatch(/^https:\/\/coursera\.org\/verify\//);
  });
});

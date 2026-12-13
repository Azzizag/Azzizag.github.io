import { test, expect } from "@playwright/test";
import { open } from "./helpers";

test.describe("Interactions", () => {
  test("menu opens and closes with Escape", async ({ page }) => {
    await open(page);
    const btn = page.locator(".menubtn");
    await btn.click();
    await expect(btn).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(".fmenu")).toHaveClass(/open/);
    await page.keyboard.press("Escape");
    await expect(btn).toHaveAttribute("aria-expanded", "false");
  });

  test("a case study opens, moves to the next one and closes", async ({ page }) => {
    await open(page);
    await page.locator('.sc[data-case="0"]').click();
    const cover = page.locator(".cover:not([hidden])");
    await expect(cover).toHaveAttribute("data-cover", "0");
    await expect(cover.locator(".ctitle-big")).toHaveText("PartPilot");
    await cover.locator('[data-act="nextCase"]').click();
    await expect(page.locator(".cover:not([hidden])")).toHaveAttribute("data-cover", "1");
    await page.keyboard.press("Escape");
    await expect(page.locator(".cover:not([hidden])")).toHaveCount(0);
  });

  test("quick answers switch with the chips", async ({ page }) => {
    await open(page);
    await page.locator('#ask [data-act="pick"][data-q="2"]:visible').click();
    await expect(page.locator("#ask .ans:visible")).toContainText("Payment Switch Board");
  });

  test("theme switch flips day and night", async ({ page }) => {
    await open(page);
    const root = page.locator(".max-root");
    const before = await root.getAttribute("data-theme");
    await page.locator('.dock [data-act="toggleTheme"]').click();
    await expect(root).not.toHaveAttribute("data-theme", before!);
  });

  test("bug hunt shows the banner and counts fixes", async ({ page }) => {
    await open(page);
    await page.locator('[data-act="toggleBug"]').click();
    await expect(page.getByText("BUG HUNT ON")).toBeVisible();
    await page.locator('[data-act="fix0"]').click();
    await expect(page.locator("[data-found]")).toHaveText("1");
    await page.locator('[data-act="toggleBug"]').click();
    await expect(page.getByText("BUG HUNT ON")).toBeHidden();
  });
});

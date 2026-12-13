import { test, expect } from "@playwright/test";
import { open, visibleText } from "./helpers";

test("page loads with title, heading and no script errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await open(page, { motion: true });
  await expect(page).toHaveTitle("Azziz Abdul Ghofur, AI engineer");
  await expect(page.locator("h1")).toContainText("I build AI");
  await page.waitForTimeout(3000);
  expect(errors).toEqual([]);
});

test("opening animation runs once and can be skipped", async ({ page }) => {
  await page.goto("/");
  const intro = page.locator(".intro");
  await expect(intro).toBeVisible();
  await intro.click();
  await expect(intro).toBeHidden();
  await page.reload();
  await expect(intro).toBeHidden();
});

test("every image loads", async ({ page }) => {
  await open(page);
  const broken = await page.evaluate(async () => {
    const imgs = Array.from(document.images);
    await Promise.all(imgs.map((i) => { i.loading = "eager"; return i.decode().catch(() => null); }));
    return imgs.filter((i) => !i.naturalWidth).map((i) => i.getAttribute("src"));
  });
  expect(broken).toEqual([]);
});

test("no em dashes in the text", async ({ page }) => {
  await open(page);
  expect(await visibleText(page)).not.toContain("—");
  expect(await page.content()).not.toContain("—");
});

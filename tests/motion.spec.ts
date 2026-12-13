import { test, expect } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";

// These run with motion ON, the way most visitors see the page.
async function openMoving(page) {
  await page.addInitScript(() => { try { sessionStorage.setItem("azziz-intro2", "1"); } catch (e) {} });
  await page.goto("/");
  await page.waitForTimeout(500);
}

test("built CSS keeps animation-timeline out of the animation shorthand", () => {
  const dir = "dist/_astro";
  const css = readdirSync(dir).filter((f) => f.endsWith(".css")).map((f) => readFileSync(`${dir}/${f}`, "utf8")).join("\n");
  expect(css).toContain("animation-timeline");
  expect(css).not.toMatch(/animation:[^;}]*(view\(\)|scroll\(\)|--hz)/);
});

test("page scrolls with the mouse wheel after the opening animation", async ({ page }, info) => {
  test.skip(info.project.name === "mobile", "Wheel is a desktop input");
  await page.goto("/");
  await page.waitForTimeout(3200);
  await page.mouse.wheel(0, 900);
  await page.waitForTimeout(400);
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(500);
});

test("competition strip moves sideways and shows the last entry", async ({ page }, info) => {
  await openMoving(page);
  const last = page.locator(".hz-track > article").last();
  if (info.project.name === "mobile") {
    await page.locator(".hz-in").evaluate((el) => { el.scrollLeft = el.scrollWidth; });
  } else {
    const end = await page.evaluate(() => {
      const s = document.querySelector("#competitions") as HTMLElement;
      return s.getBoundingClientRect().top + scrollY + s.offsetHeight - innerHeight;
    });
    await page.evaluate((y) => window.scrollTo(0, y), end);
  }
  await page.waitForTimeout(600);
  const box = await last.boundingBox();
  const vw = page.viewportSize()!.width;
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(vw + 1);
});

test("sections fade in once they are scrolled into view", async ({ page }) => {
  await openMoving(page);
  for (const sel of ["#work h2", "#competitions h2", "#exp h2", "#certs .gc-grid", "#contact h2"]) {
    const el = page.locator(sel).first();
    await el.evaluate((e) => e.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(500);
    const op = await el.evaluate((e) => parseFloat(getComputedStyle(e).opacity));
    expect(op, sel).toBeGreaterThan(0.9);
  }
});

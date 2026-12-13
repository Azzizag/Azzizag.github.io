import type { Page } from "@playwright/test";

// Skip the opening animation so tests start on the page itself.
export async function open(page: Page, opts: { motion?: boolean } = {}) {
  if (!opts.motion) await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => { try { sessionStorage.setItem("azziz-intro2", "1"); } catch (e) {} });
  await page.goto("/");
}

export const visibleText = (page: Page) => page.evaluate(() => document.body.innerText);

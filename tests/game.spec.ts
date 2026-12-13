import { test, expect } from "@playwright/test";
import { projects, quests } from "./helpers";

test.describe("Game mode", () => {
  test("keyboard: start, move, open a screen and go back", async ({ page }, info) => {
    test.skip(info.project.name === "mobile", "Keyboard flow is checked on desktop");
    await page.goto("/play/");
    await page.keyboard.press("Enter");
    const focused = () => page.evaluate(() => (document.activeElement as HTMLElement)?.dataset.item);
    await expect.poll(focused).toBe("missions");
    await page.keyboard.press("ArrowDown");
    await expect.poll(focused).toBe("quests");
    await page.keyboard.press("Enter");
    await expect(page.locator("[data-game]")).toHaveAttribute("data-screen", "quests");
    await expect(page.locator(".quests .q-row")).toHaveCount(quests.length);
    await page.keyboard.press("Escape");
    await expect(page.locator("[data-game]")).toHaveAttribute("data-screen", "menu");
    await expect.poll(focused).toBe("quests");
  });

  test("missions list shows the detail of the selected project", async ({ page }, info) => {
    test.skip(info.project.name === "mobile", "Keyboard flow is checked on desktop");
    await page.goto("/play/");
    await page.keyboard.press("Enter");
    await page.locator('.m-item[data-item="missions"]').click();
    await expect(page.locator("[data-game]")).toHaveAttribute("data-screen", "missions");
    await page.keyboard.press("ArrowDown");
    await expect(page.locator(`[data-detail="1"]`)).toBeVisible();
    await expect(page.locator(`[data-detail="1"] .mi-title`)).toHaveText(projects[1].name);
  });

  test("touch: tap through start, menu and back", async ({ page }, info) => {
    test.skip(info.project.name !== "mobile", "Touch flow is checked on mobile");
    await page.goto("/play/");
    await page.locator("[data-start]").tap();
    await expect(page.locator("[data-game]")).toHaveAttribute("data-screen", "menu");
    await page.locator('.m-item[data-item="contact"]').tap();
    await expect(page.locator("[data-game]")).toHaveAttribute("data-screen", "contact");
    await page.locator('[data-screen-id="contact"] [data-back]').tap();
    await expect(page.locator("[data-game]")).toHaveAttribute("data-screen", "menu");
  });
});

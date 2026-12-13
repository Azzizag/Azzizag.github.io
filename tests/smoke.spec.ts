import { test, expect } from "@playwright/test";
import { projects } from "./helpers";

test.describe("Professional view", () => {
  test("home shows identity and every main section", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Ghofur");
    for (const id of ["work", "competitions", "about", "experience", "research", "contact"]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
    expect(errors).toEqual([]);
  });

  test("grid and list toggle switch the project layout", async ({ page }, info) => {
    test.skip(info.project.name === "mobile", "Layout toggle is checked on desktop");
    await page.goto("/");
    const works = page.locator("[data-works]");
    await page.getByRole("button", { name: "List" }).click();
    await expect(works).toHaveAttribute("data-view", "list");
    await page.getByRole("button", { name: "Grid" }).click();
    await expect(works).toHaveAttribute("data-view", "grid");
  });

  for (const p of projects) {
    test(`case study for ${p.name} loads`, async ({ page }) => {
      await page.goto(`/work/${p.id}/`);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(p.name);
      if (p.outcome) await expect(page.locator(".outcome")).toContainText(p.outcome.slice(0, 20));
      await expect(page.locator(".next")).toHaveAttribute("href", /\/work\//);
    });
  }
});

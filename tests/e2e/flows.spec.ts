import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("root redirects to a locale home page", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/(en|th)\/$/);
});

test("locale switch keeps the current page", async ({ page }) => {
  await page.goto("/en/projects/");
  await page.locator('header a[hreflang="th"]').click();
  await expect(page).toHaveURL(/\/th\/projects\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "th");
});

test("project filter shows only the chosen domain and can be reset", async ({ page }) => {
  await page.goto("/en/projects/");
  const filters = page.getByRole("group").getByRole("button");
  const cards = page.getByTestId("project-results").locator(":scope > li");
  const total = await cards.count();
  const domainFilter = filters.nth(1);
  const expected = Number((await domainFilter.innerText()).match(/\((\d+)\)/)?.[1]);

  await domainFilter.click();
  await expect(domainFilter).toHaveAttribute("aria-pressed", "true");
  await expect(cards).toHaveCount(expected);
  await expect(page.getByRole("status")).toHaveText(`Showing ${expected} of ${total} projects`);

  await filters.first().click();
  await expect(cards).toHaveCount(total);
});

test("contact page links to every downloadable document", async ({ page, request }) => {
  await page.goto("/en/contact/");
  const links = page.locator('a[href^="/downloads/"]');
  expect(await links.count()).toBeGreaterThan(0);
  for (const href of await links.evaluateAll((els) => els.map((e) => e.getAttribute("href") ?? ""))) {
    const response = await request.get(href);
    expect(response.status(), href).toBe(200);
  }
});

test("unknown pages return an accessible bilingual 404", async ({ page }) => {
  const response = await page.goto("/en/does-not-exist/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Go to the English site" })).toHaveAttribute("href", "/en/");
  await expect(page.getByRole("link", { name: "ไปยังเว็บไซต์ภาษาไทย" })).toHaveAttribute("href", "/th/");
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});

test("keyboard users can skip to the main content", async ({ page }) => {
  await page.goto("/en/");
  await page.keyboard.press("Tab");
  const focused = page.locator(":focus");
  await expect(focused).toHaveAttribute("href", "#main");
});

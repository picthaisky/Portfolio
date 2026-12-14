import { expect, test } from "@playwright/test";

for (const locale of ["th", "en"]) {
  test(`${locale} project diagrams open, download and return focus`, async ({ page }) => {
    await page.goto(`/${locale}/projects/`);
    const cards = page.getByTestId("project-results").locator("article");
    const triggers = cards.locator('button[aria-haspopup="dialog"]');
    await expect(triggers).toHaveCount(await cards.count());
    await expect(triggers.locator("img")).toHaveCount(await cards.count());

    // Case studies appear before the catalogue.
    for (const trigger of [triggers.first(), triggers.last()]) {
      await trigger.scrollIntoViewIfNeeded();
      await expect.poll(() => trigger.locator("img").evaluate(el => (el as HTMLImageElement).naturalWidth)).toBe(840);
      await trigger.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible();
      await expect(dialog.locator("figure h3").first()).toBeVisible();
      expect(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
      const link = dialog.locator("a[download]");
      await expect(link).toHaveAttribute("href", new RegExp(`/diagrams/${locale}/[a-z0-9-]+[.]svg$`));
      const image = dialog.locator("figure img");
      await expect(image).toHaveAttribute("src", (await link.getAttribute("href"))!);
      await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBe(1920);
      await expect(image.locator("..")).toHaveAttribute("target", "_blank");
      const download = page.waitForEvent("download");
      await link.click();
      expect((await download).suggestedFilename()).toMatch(/[.]svg$/);
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(trigger).toBeFocused();
    }
  });
}

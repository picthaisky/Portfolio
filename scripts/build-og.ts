/**
 * Renders the Open Graph / social-preview images (1200×630, one per locale) into public/og/.
 * Run with `npm run og` after changing the profile name, headline or tagline; the PNGs are committed.
 */
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { LOCALES, type Locale } from "../src/content/types";
import { profile } from "../src/content/profile";
import { portfolioStats } from "../src/content/stats";
import { t } from "../src/lib/locale";

const OUT_DIR = join(process.cwd(), "public", "og");
const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);

function cardHtml(locale: Locale): string {
  const stats = portfolioStats
    .slice(0, 3)
    .map((s) => `<div class="stat"><b>${escapeHtml(s.value)}</b><span>${escapeHtml(t(s.label, locale))}</span></div>`)
    .join("");
  return `<!DOCTYPE html><html lang="${locale}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;600;700&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;font-family:"IBM Plex Sans Thai",sans-serif;background:#0b1120;color:#e5e7eb;
 display:flex;flex-direction:column;justify-content:space-between;padding:72px 80px;border-top:16px solid #2dd4bf}
.eyebrow{color:#2dd4bf;font-weight:600;font-size:26px;letter-spacing:.02em}
h1{font-size:76px;line-height:1.05;margin-top:18px;font-weight:700;color:#fff}
p{font-size:30px;line-height:1.35;color:#cbd5e1;margin-top:22px;max-width:980px}
.stats{display:flex;gap:56px}.stat b{display:block;font-size:44px;color:#2dd4bf}.stat span{font-size:20px;color:#94a3b8}
</style></head><body>
<div><div class="eyebrow">${escapeHtml(t(profile.headline, locale))}</div>
<h1>${escapeHtml(t(profile.name, locale))}</h1>
<p>${escapeHtml(t(profile.tagline, locale))}</p></div>
<div class="stats">${stats}</div>
</body></html>`;
}

async function main(): Promise<void> {
  mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    for (const locale of LOCALES) {
      await page.setContent(cardHtml(locale), { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const file = join(OUT_DIR, `og-${locale}.png`);
      await page.screenshot({ path: file, type: "png" });
      console.log(`wrote ${file}`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});

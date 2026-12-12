import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai } from "next/font/google";
import "./globals.css";
import { faviconPath } from "@/lib/seo";
import { withBasePath } from "@/lib/site";

// Rendered for any unmatched URL, outside the [locale] layout, so it carries both languages itself.
const plexThai = IBM_Plex_Sans_Thai({
  variable: "--font-plex-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "404 — Page not found · ไม่พบหน้านี้",
  icons: { icon: faviconPath },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${plexThai.variable} h-full antialiased`}>
      <body className="flex min-h-full items-center font-sans">
        <main className="mx-auto max-w-xl px-6 py-24">
          <p className="font-mono text-sm text-accent">404</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Page not found</h1>
          <p className="mt-3 text-muted">The page you are looking for does not exist or has moved.</p>
          <p lang="th" className="mt-6 text-xl font-semibold">
            ไม่พบหน้าที่คุณต้องการ
          </p>
          <p lang="th" className="mt-1 text-muted">
            หน้านี้อาจถูกย้ายหรือไม่มีอยู่แล้ว
          </p>
          <ul className="mt-8 flex gap-3">
            <li>
              <a href={withBasePath("/en/")} className="inline-flex rounded-lg bg-accent px-4 py-2 font-medium text-on-accent hover:opacity-90">
                Go to the English site
              </a>
            </li>
            <li>
              <a
                href={withBasePath("/th/")}
                lang="th"
                className="inline-flex rounded-lg border border-border px-4 py-2 font-medium hover:border-accent hover:text-accent"
              >
                ไปยังเว็บไซต์ภาษาไทย
              </a>
            </li>
          </ul>
        </main>
      </body>
    </html>
  );
}

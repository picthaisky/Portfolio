/** Public origin used for canonical, hreflang, Open Graph and sitemap URLs. Set NEXT_PUBLIC_SITE_URL at build time. */
export const SITE_ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com").replace(/\/+$/, "");

/**
 * Sub-path the site is served from, e.g. "/portfolio" for a GitHub Pages project site; "" when served from the root.
 * Read by next.config.ts too, so links built by next/link and raw <a> tags stay in sync.
 */
export const BASE_PATH = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);

/** Absolute public URL of the site root, including the base path. */
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;

export function normalizeBasePath(raw: string | undefined): string {
  const trimmed = (raw ?? "").trim().replace(/^\/+|\/+$/g, "");
  if (!trimmed) return "";
  if (!/^[A-Za-z0-9._~\-/]+$/.test(trimmed)) {
    throw new Error(`Invalid NEXT_PUBLIC_BASE_PATH "${raw}": use a URL path such as /portfolio.`);
  }
  return `/${trimmed}`;
}

/** Prefixes a site-relative path for raw <a>/<link> tags; next/link applies the base path by itself. */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) throw new Error(`Expected a site-relative path starting with "/", got "${path}".`);
  return `${BASE_PATH}${path}`;
}

/** Absolute URL for a site-relative path. */
export function absoluteUrl(path: string): string {
  return `${SITE_ORIGIN}${withBasePath(path)}`;
}

// Keep the current origin until a new domain is configured at build time.
export const siteOrigin = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://gnanadhan.com"
).origin;

export function siteUrl(path: string) {
  return new URL(path, siteOrigin).href;
}

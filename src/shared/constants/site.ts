// Keep the current origin until a new domain is configured at build time.
export const siteOrigin = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://gnanadhan.com"
).origin;

export function siteUrl(path: string) {
  return new URL(path, siteOrigin).href;
}

// Update only after the replacement mailboxes are receiving messages.
export const contactEmails = {
  general: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "gnanadhanhub@gmail.com",
  privacy: process.env.NEXT_PUBLIC_PRIVACY_EMAIL || "privacy@gnanadhan.com",
  legal: process.env.NEXT_PUBLIC_LEGAL_EMAIL || "legal@gnanadhan.com",
  security: process.env.NEXT_PUBLIC_SECURITY_EMAIL || "security@gnanadhan.com",
} as const;

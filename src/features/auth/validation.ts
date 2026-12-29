export const passwordHint = "Use at least 15 characters. A few unrelated words work well.";

export function passwordIssue(value: string) {
  if (!value.trim() || Array.from(value).length < 15) return "Use at least 15 characters.";
  if (new TextEncoder().encode(value).length > 72) {
    return "Use at most 72 bytes. Emoji and some letters take more than one byte.";
  }
}

export function emailIssue(value: string) {
  const email = value.trim().toLowerCase();
  if (email.length > 255 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
    return "Enter a valid email address, like you@example.com.";
  }
}

export function actionToken(location: Pick<Location, "hash" | "search">) {
  // Older email links used a query parameter. New links keep tokens in the browser fragment.
  const token = new URLSearchParams(location.hash.slice(1)).get("token")
    ?? new URLSearchParams(location.search).get("token");
  return token && /^[A-Za-z0-9_-]{32,128}$/.test(token) ? token : "";
}

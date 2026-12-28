export function loginDestination(
  redirect: string | null,
  role?: string,
  onboardingCompleted?: boolean
) {
  if (role === "user" && onboardingCompleted === false) {
    return "/onboarding";
  }
  const fallback = role === "superadmin" ? "/superadmin" : role === "admin" ? "/admin" : "/dashboard";
  if (!redirect || !/^\/(?!\/)/.test(redirect) || /[\\\u0000-\u001f]/.test(redirect)) return fallback;
  try {
    const target = new URL(redirect, "https://local.invalid");
    if (target.origin !== "https://local.invalid" || target.pathname.startsWith("//") ||
        /^\/(login|register)(\/|$)/.test(target.pathname)) return fallback;
    return target.pathname + target.search + target.hash;
  } catch {
    return fallback;
  }
}

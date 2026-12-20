import { NextResponse, type NextRequest } from "next/server";

// A refresh cookie may restore a session. Actual authorization happens on the API.
export function proxy(request: NextRequest) {
  if (!request.cookies.get("accessToken")?.value && !request.cookies.get("refreshToken")?.value) {
    const login = new URL("/login", request.url);
    login.searchParams.set("redirect", request.nextUrl.pathname + request.nextUrl.search);
    return NextResponse.redirect(login);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*", "/quizzes/:path*", "/my-articles/:path*",
    "/interview-prep/:path*", "/admin/:path*", "/superadmin/:path*", "/users/:path*", "/analytics/:path*", "/content/:path*"],
};

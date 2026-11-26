import { NextResponse, type NextRequest } from "next/server";
import { accessCookie, hasAccess, requiresSiteAccess, siteDestination } from "./lib/site-access";

export function proxy(request: NextRequest) {
  if (!requiresSiteAccess()) return NextResponse.next();
  const { pathname, search } = request.nextUrl;
  if (pathname === "/login" || pathname.startsWith("/api/staff/")) return NextResponse.next();

  if (hasAccess(request.cookies.get(accessCookie)?.value)) {
    const response = NextResponse.next();
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Sign in to continue." }, { status: 401 });
  }
  const login = new URL("/login", request.url);
  login.searchParams.set("next", siteDestination(pathname + search));
  return NextResponse.redirect(login, 303);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|images/|brands/|favicon.ico).*)"],
};

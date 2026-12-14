import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";

import { routing } from "@/i18n/routing";
import { isValidMockToken } from "@/lib/mockAuth";

const handleI18nRouting = createMiddleware(routing);

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // All locales share unprefixed URLs. Strip an optional legacy locale
  // prefix only to make sure old prefixed admin URLs stay protected.
  const firstSegment = pathname.split("/")[1];

  const pathnameWithoutLocale = routing.locales.includes(
    firstSegment as (typeof routing.locales)[number],
  )
    ? `/${pathname.split("/").slice(2).join("/")}`
    : pathname;

  // Check whether the requested route belongs to admin
  const isAdminRoute =
    pathnameWithoutLocale === "/admin" ||
    pathnameWithoutLocale.startsWith("/admin/");

  // Protect admin routes
  if (isAdminRoute) {
    const token = request.cookies.get("auth-token")?.value;

    if (!isValidMockToken(token)) {
      // The login route is unprefixed for every locale.
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  // Handle internationalized routing
  return handleI18nRouting(request);
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};

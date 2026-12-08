import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";

import { routing } from "@/i18n/routing";
import { isValidMockToken } from "@/lib/mockAuth";

const handleI18nRouting = createMiddleware(routing);

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Detect the active locale from the URL
  const firstSegment = pathname.split("/")[1];

  const locale =
    routing.locales.find((item) => item === firstSegment) ??
    routing.defaultLocale;

  // Remove locale prefix to check the actual route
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
      const loginPath =
        locale === routing.defaultLocale ? "/login" : `/${locale}/login`;

      return NextResponse.redirect(new URL(loginPath, request.url));
    }
  }

  // Handle internationalized routing
  return handleI18nRouting(request);
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};

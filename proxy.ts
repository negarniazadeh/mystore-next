import { NextRequest, NextResponse } from "next/server";
import { isValidMockToken } from "@/lib/mockAuth";

export function proxy(request: NextRequest) {
  const token = request.cookies.get("auth-token")?.value;

  if (!isValidMockToken(token)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};

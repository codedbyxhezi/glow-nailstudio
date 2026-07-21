import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSession,
} from "./lib/admin-auth";

const publicAdminPaths = new Set([
  "/admin/login",
  "/api/admin/login",
  "/api/admin/logout",
]);

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const token = request.cookies.get(
    ADMIN_SESSION_COOKIE,
  )?.value;

  const session = verifyAdminSession(token);

  if (pathname === "/admin/login") {
    if (session) {
      return NextResponse.redirect(
        new URL("/admin", request.url),
      );
    }

    return NextResponse.next();
  }

  if (publicAdminPaths.has(pathname)) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/admin")) {
    if (!session) {
      return NextResponse.json(
        {
          message: "Nicht autorisiert.",
        },
        {
          status: 401,
          headers: {
            "Cache-Control": "no-store",
          },
        },
      );
    }

    return NextResponse.next();
  }

  if (pathname.startsWith("/admin") && !session) {
    const loginUrl = new URL(
      "/admin/login",
      request.url,
    );

    loginUrl.searchParams.set("next", pathname);

    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/api/admin/:path*",
  ],
};
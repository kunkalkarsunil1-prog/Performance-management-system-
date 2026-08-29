import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { SESSION_ROLE } from "@/lib/session";

const HR_PREFIXES = [
  "/hr-dashboard",
  "/people",
  "/goals",
  "/appraisals",
  "/hr",
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const role = request.cookies.get(SESSION_ROLE)?.value;

  if (pathname === "/" || pathname === "/login") {
    if (role === "HR" || role === "Admin") {
      return NextResponse.redirect(new URL("/hr-dashboard", request.url));
    }
    if (role === "Employee") {
      return NextResponse.redirect(new URL("/employee-dashboard", request.url));
    }
    return NextResponse.next();
  }

  const needsAuth =
    HR_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
    pathname.startsWith("/employee-dashboard");

  if (needsAuth && !role) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (
    role === "Employee" &&
    HR_PREFIXES.some((prefix) => pathname.startsWith(prefix))
  ) {
    return NextResponse.redirect(new URL("/employee-dashboard", request.url));
  }

  if (
    (role === "HR" || role === "Admin") &&
    pathname.startsWith("/employee-dashboard")
  ) {
    return NextResponse.redirect(new URL("/hr-dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/login",
    "/hr-dashboard/:path*",
    "/employee-dashboard/:path*",
    "/people/:path*",
    "/goals/:path*",
    "/appraisals/:path*",
    "/hr/:path*",
  ],
};

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose/jwt/verify";

const SECRET_KEY = new TextEncoder().encode(
  process.env.AUTH_SECRET || "development-secret-key-32-chars-long-minimum-secure"
);

const SESSION_COOKIE_NAME = "ots_session_token";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionToken = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  let isAuthenticated = false;
  let sessionRole: string | undefined = undefined;

  if (sessionToken) {
    try {
      const { payload } = await jwtVerify(sessionToken, SECRET_KEY, {
        algorithms: ["HS256"],
      });
      sessionRole = payload.role as string;
      isAuthenticated = true;
    } catch {
      isAuthenticated = false;
    }
  }

  // 1. Klasifikasi Rute
  const isStaffRoute = pathname.startsWith("/dashboard");
  const isMemberRoute = pathname.startsWith("/member");
  const isAuthRoute = pathname === "/login";

  // 2. Jika belum login dan mencoba membuka rute terproteksi
  if ((isStaffRoute || isMemberRoute) && !isAuthenticated) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 3. Jika sudah login dan membuka halaman /login
  if (isAuthRoute && isAuthenticated) {
    const targetUrl = sessionRole === "MEMBER" ? "/member" : "/dashboard";
    return NextResponse.redirect(new URL(targetUrl, request.url));
  }

  // 4. Role Guard: Member dilarang mengakses /dashboard staf
  if (isStaffRoute && isAuthenticated && sessionRole === "MEMBER") {
    return NextResponse.redirect(new URL("/member", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/member/:path*", "/login"],
};

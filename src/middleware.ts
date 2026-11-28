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
  if (sessionToken) {
    try {
      await jwtVerify(sessionToken, SECRET_KEY, { algorithms: ["HS256"] });
      isAuthenticated = true;
    } catch {
      isAuthenticated = false;
    }
  }

  // 1. Rute yang wajib login
  const isProtectedRoute = pathname.startsWith("/dashboard");

  // 2. Rute login/autentikasi
  const isAuthRoute = pathname === "/login";

  // Redirect jika belum login tapi mencoba akses rute terproteksi
  if (isProtectedRoute && !isAuthenticated) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Redirect jika sudah login tapi mencoba membuka halaman login kembali
  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};

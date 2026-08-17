import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

export const config = {
  matcher: ["/dashboard/:path*"],
};

export default async function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  if (!token) {
    console.log("No token found, redirecting to login page");
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = `redirect=${encodeURIComponent(request.nextUrl.pathname)}`;
    return NextResponse.redirect(url);
  }
  try {
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      console.error("JWT_SECRET is not defined");
      return NextResponse.redirect(new URL("/login", request.url));
    }
    await jwtVerify(token, new TextEncoder().encode(jwtSecret));
  } catch (error) {
    console.error("Invalid token", error);
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;


  if (pathname.startsWith("/old-blog/")) {
    const slug = pathname.replace("/old-blog/", "");
    return NextResponse.rewrite(new URL(`/blog/${slug}`, req.url));
  }


  if (pathname.startsWith("/dashboard")) {
    const hasAuth = req.cookies.get("auth")?.value === "1";
    if (!hasAuth) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/old-blog/:path*"],
};

import { auth } from "@/auth";

export default auth((req) => {
  const path = req.nextUrl.pathname;
  const isProtected =
    path.startsWith("/dashboard") ||
    path.startsWith("/admin") ||
    path.startsWith("/community");

  if (!isProtected) return;

  if (!req.auth) {
    const url = new URL("/login", req.url);
    url.searchParams.set("callbackUrl", path);
    return Response.redirect(url);
  }

  if (path.startsWith("/admin") && req.auth.user?.role !== "ADMIN") {
    return Response.redirect(new URL("/dashboard", req.url));
  }
});

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/community/:path*"],
};

/** App routes — single list for Navbar, Footer, and active-state logic. */

export const MAIN_NAV = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const FOOTER_NAV = MAIN_NAV.filter((item) => item.href !== "/");

export function isActiveNavPath(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

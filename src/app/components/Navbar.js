"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSiteData } from "./SiteProvider";
import { MAIN_NAV, isActiveNavPath } from "@/lib/routes";
import AuthNav from "./AuthNav";
import EnrollIcon from "./ui/EnrollIcon";
import { formatPhoneDisplayFromTel, telHref } from "@/lib/phone";
import { IMG_SANKALP_LOGO } from "@/lib/brand-images";
export default function Navbar() {
  const { site } = useSiteData();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="bg-[#c23b2a] px-4 py-2 text-center text-[11px] font-semibold leading-snug tracking-[0.03em] text-white sm:px-6 sm:text-xs">
        <span className="block sm:inline">{formatPhoneDisplayFromTel(site.phoneTel)}</span>
        <span className="mx-0 hidden sm:inline"> | </span>
        <span className="mt-0.5 block opacity-95 sm:mt-0 sm:inline">
          {site.topBarText || "JEE & CBSE 2025-26 admissions open"}
        </span>
      </div>
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-3 leading-tight"
          aria-label={`${site.name} — home`}
        >
          <div className="relative h-10 w-10 overflow-hidden rounded-md ring-1 ring-slate-200">
            <Image
              src={IMG_SANKALP_LOGO}
              alt="Sankalp Academy logo"
              fill
              className="object-cover"
              sizes="40px"
            />
          </div>
          <div className="flex min-w-0 flex-col">
            <motion.span
              className="font-display text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            >
              {site.name}
            </motion.span>
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500 sm:text-xs">
              {site.subtitle}
            </span>
          </div>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {MAIN_NAV.map(({ href, label }) => {
            const active = isActiveNavPath(pathname, href);
            return (
              <li key={href}>
                <Link href={href} className="relative px-3 py-2">
                  <span
                    className={`text-sm font-medium transition-colors duration-200 ${
                      active ? "text-[#b23626]" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {label}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-lg bg-red-50 ring-1 ring-red-200/70"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <AuthNav />
          <motion.a
            href="/contact"
            className="hidden items-center gap-1.5 rounded-lg bg-[#c23b2a] px-3 py-2 text-xs font-bold text-white shadow-md shadow-red-500/25 transition hover:bg-[#a63224] sm:inline-flex"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            aria-label="Enroll"
          >
            <EnrollIcon className="h-4 w-4 shrink-0 text-white" />
            Enroll
          </motion.a>
          <motion.a
            href={telHref(site.phoneTel)}
            className="hidden rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold tracking-[0.04em] text-slate-700 transition-colors hover:border-red-200 hover:text-[#b23626] lg:inline-block lg:text-sm"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            {formatPhoneDisplayFromTel(site.phoneTel)}
          </motion.a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-900 ring-1 ring-slate-200 md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">Menu</span>
            <div className="flex h-5 w-5 flex-col justify-center gap-[5px]">
              <span
                className={`block h-0.5 w-5 origin-center rounded-full bg-slate-700 transition-all duration-300 ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 rounded-full bg-slate-700 transition-opacity duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 origin-center rounded-full bg-slate-700 transition-all duration-300 ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-200 bg-white md:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 py-4">
              {MAIN_NAV.map(({ href, label }, i) => {
                const active = isActiveNavPath(pathname, href);
                return (
                  <motion.li
                    key={href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      className={`block rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                        active
                          ? "bg-red-50 text-[#b23626]"
                          : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      {label}
                    </Link>
                  </motion.li>
                );
              })}
              <li>
                <a
                  href="/contact"
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#c23b2a] px-4 py-3 text-center text-sm font-bold text-white shadow-lg shadow-red-500/25"
                  onClick={() => setOpen(false)}
                >
                  <EnrollIcon className="h-5 w-5 shrink-0 text-white" />
                  Enroll now
                </a>
              </li>
              <li>
                <a
                  href={telHref(site.phoneTel)}
                  className="mt-2 block rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-bold tracking-[0.05em] text-slate-700"
                  onClick={() => setOpen(false)}
                >
                  Call {formatPhoneDisplayFromTel(site.phoneTel)}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

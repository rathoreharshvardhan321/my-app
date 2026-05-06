"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { motion } from "framer-motion";

export default function AuthNav() {
  const { data: session, status } = useSession();
  const pathname = usePathname();

  if (status === "loading") {
    return (
      <span className="text-xs text-slate-500" aria-hidden>
        …
      </span>
    );
  }

  if (!session?.user) {
    return (
      <Link
        href={`/login?callbackUrl=${encodeURIComponent(pathname || "/dashboard")}`}
        className="whitespace-nowrap rounded-lg px-2 py-2 text-xs font-semibold text-violet-300 ring-1 ring-violet-500/30 transition hover:bg-violet-500/10 sm:px-3 sm:text-sm"
      >
        Login
      </Link>
    );
  }

  const isAdmin = session.user.role === "ADMIN";

  return (
    <div className="flex max-w-[52vw] flex-wrap items-center justify-end gap-1 sm:max-w-none sm:gap-2">
      {isAdmin ? (
        <Link
          href="/admin"
          className="whitespace-nowrap rounded-lg px-2 py-1.5 text-[10px] font-semibold text-amber-400 ring-1 ring-amber-500/30 sm:text-xs"
        >
          Admin
        </Link>
      ) : null}
      <Link
        href="/community"
        title="Live community board"
        className="whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold text-cyan-300/90 ring-1 ring-cyan-500/25"
      >
        Board
      </Link>
      <Link
        href="/dashboard"
        title="Dashboard"
        className="whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-300 ring-1 ring-white/10"
      >
        Dashboard
      </Link>
      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        onClick={() => signOut({ callbackUrl: "/" })}
        className="whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-400 transition hover:bg-white/5 hover:text-white"
      >
        Sign out
      </motion.button>
    </div>
  );
}

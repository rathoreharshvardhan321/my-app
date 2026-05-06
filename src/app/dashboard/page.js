import Link from "next/link";
import { auth } from "@/auth";
import { GradientLink } from "../components/ui/GradientLink";

export const metadata = {
  title: "Dashboard",
  description: "Your Sankalp Academy student hub.",
};

export default async function DashboardPage() {
  const session = await auth();

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="font-display text-3xl font-bold text-white">Dashboard</h1>
      <p className="mt-3 text-slate-400">
        Signed in as <span className="text-slate-200">{session?.user?.email}</span>
        {session?.user?.role === "ADMIN" ? (
          <span className="ml-2 rounded-md bg-amber-500/20 px-2 py-0.5 text-xs font-semibold text-amber-300">
            Admin
          </span>
        ) : null}
      </p>
      <ul className="mt-10 space-y-4 text-sm">
        <li>
          <Link href="/community" className="font-semibold text-cyan-400 hover:text-cyan-300">
            Live community board →
          </Link>
          <p className="text-slate-500">Real-time or near real-time messages with your batch.</p>
        </li>
        <li>
          <Link href="/courses" className="font-semibold text-cyan-400 hover:text-cyan-300">
            Browse programs →
          </Link>
        </li>
        <li>
          <Link href="/contact" className="font-semibold text-cyan-400 hover:text-cyan-300">
            Contact centre →
          </Link>
        </li>
        {session?.user?.role === "ADMIN" ? (
          <li>
            <Link href="/admin" className="font-semibold text-amber-400 hover:text-amber-300">
              Admin panel →
            </Link>
          </li>
        ) : null}
      </ul>
      <div className="mt-12">
        <GradientLink href="/">Back to website</GradientLink>
      </div>
    </div>
  );
}

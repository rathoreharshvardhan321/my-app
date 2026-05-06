import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import LoginForm from "./LoginForm";
import Link from "next/link";

export const metadata = {
  title: "Login",
  description: "Sign in to Sankalp Academy student dashboard and live community board.",
};

export default async function LoginPage() {
  const session = await auth();
  if (session?.user) redirect("/dashboard");

  return (
    <div className="relative mx-auto max-w-md px-4 py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.15),transparent_50%)]" />
      <div className="relative">
        <Link
          href="/"
          className="text-sm font-semibold text-slate-700 transition hover:text-[#b23626]"
        >
          ← Home
        </Link>
        <h1 className="font-display mt-6 text-3xl font-bold tracking-tight text-slate-900">
          Sign in
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Demo:{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-medium text-slate-800">
            student@sankalp.local
          </code>{" "}
          /{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-medium text-slate-800">
            student123
          </code>
        </p>
        <div className="mt-8">
          <Suspense fallback={<div className="h-48 animate-pulse rounded-2xl bg-white/5" />}>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

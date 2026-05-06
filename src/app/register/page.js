import { redirect } from "next/navigation";
import { auth } from "@/auth";
import RegisterForm from "./RegisterForm";
import Link from "next/link";

export const metadata = {
  title: "Register",
  description: "Create a Sankalp Academy account for dashboard and community access.",
};

export default async function RegisterPage() {
  const session = await auth();
  if (session?.user) redirect("/dashboard");

  return (
    <div className="relative mx-auto max-w-md px-4 py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.1),transparent_50%)]" />
      <div className="relative">
        <Link href="/" className="text-sm font-semibold text-cyan-400 hover:text-cyan-300">
          ← Home
        </Link>
        <h1 className="font-display mt-6 text-3xl font-bold text-white">Create account</h1>
        <p className="mt-2 text-sm text-slate-400">Students — join to use the live community board.</p>
        <div className="mt-8">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}

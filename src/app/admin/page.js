import Link from "next/link";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import AdminSiteEditor from "./AdminSiteEditor";
import EnquiriesManager from "./EnquiriesManager";

export const metadata = {
  title: "Admin",
  description: "Sankalp Academy — internal stats.",
};

export default async function AdminPage() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  const [userCount, messageCount, enquiryCount, recentUsers] = await Promise.all([
    prisma.user.count(),
    prisma.message.count(),
    prisma.enquiry.count(),
    prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      take: 8,
      select: { email: true, name: true, role: true, createdAt: true },
    }),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
      <Link href="/dashboard" className="text-sm font-semibold text-[#b23626] hover:text-[#8f2b1f]">
        ← Dashboard
      </Link>
      <h1 className="font-display mt-6 text-3xl font-bold text-slate-900">Admin</h1>
      <p className="mt-2 text-sm text-slate-600">Database overview and content controls.</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Users</p>
          <p className="font-display mt-2 text-4xl font-bold text-slate-900">{userCount}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Messages</p>
          <p className="font-display mt-2 text-4xl font-bold text-slate-900">{messageCount}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Enquiries</p>
          <p className="font-display mt-2 text-4xl font-bold text-slate-900">{enquiryCount}</p>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="font-display text-lg font-semibold text-slate-900">Recent sign-ups</h2>
        <ul className="mt-4 space-y-2 text-sm text-slate-700">
          {recentUsers.map((u) => (
            <li
              key={u.email}
              className="flex flex-wrap justify-between gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3"
            >
              <span>{u.name || u.email}</span>
              <span className="text-slate-500">
                {u.role} · {new Date(u.createdAt).toLocaleDateString()}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <AdminSiteEditor />
      <EnquiriesManager />
    </div>
  );
}

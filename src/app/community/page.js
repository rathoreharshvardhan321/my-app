import Link from "next/link";
import { auth } from "@/auth";
import PageHeader from "../components/ui/PageHeader";
import CommunityLive from "../components/CommunityLive";

export const metadata = {
  title: "Live board",
  description: "Community messages — real-time when Pusher is configured, otherwise smart polling.",
};

export default async function CommunityPage() {
  await auth();

  return (
    <div className="relative mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.08),transparent_55%)]" />
      <div className="relative">
        <PageHeader
          crumbs={[
            { href: "/", label: "Home" },
            { href: "/dashboard", label: "Dashboard" },
            { href: "/community", label: "Live board" },
          ]}
          eyebrow="Community"
          title={
            <>
              Live <span className="text-gradient">board</span>
            </>
          }
          description="Post updates and doubts. Messages are stored in the database; optional Pusher pushes new posts instantly to everyone online."
        />
        <div className="mt-10">
          <CommunityLive />
        </div>
        <p className="mt-8 text-center text-sm text-slate-500">
          <Link href="/dashboard" className="text-cyan-500 hover:text-cyan-400">
            ← Dashboard
          </Link>
        </p>
      </div>
    </div>
  );
}

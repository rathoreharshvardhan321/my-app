import CourseListClient from "../components/CourseListClient";
import PageHeader from "../components/ui/PageHeader";
import { getSiteData } from "@/lib/get-site-data";
import { formatPhoneDisplayFromTel, telHref } from "@/lib/phone";

export async function generateMetadata() {
  const { site } = await getSiteData();
  return {
    title: "Courses",
    description: `${site.name} — Classes 1–10, 11–12 Science, JEE Main/Advanced. Fees and batches in Delhi Kirari.`,
  };
}

export default async function CoursesPage() {
  const { site } = await getSiteData();

  return (
    <div className="relative overflow-hidden bg-[#f8fafc]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(34,211,238,0.08),transparent)]" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <PageHeader
          crumbs={[
            { href: "/", label: "Home" },
            { href: "/courses", label: "Courses" },
          ]}
          eyebrow="Programs & fees"
          variant="light"
          title={
            <>
              All <span className="text-gradient">programs</span>
            </>
          }
          description={
            <>
              Transparent fee highlights below — tap a card for the full program overview.
              For batch timing and scholarships, call{" "}
              <a
                href={telHref(site.phoneTel)}
                className="font-semibold tracking-[0.05em] text-[#b23626] hover:text-[#8f2b1f]"
              >
                {formatPhoneDisplayFromTel(site.phoneTel)}
              </a>
              .
            </>
          }
        />
        <CourseListClient />
      </div>
    </div>
  );
}

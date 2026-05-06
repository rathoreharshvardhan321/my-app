import { notFound } from "next/navigation";
import { getSiteData } from "@/lib/get-site-data";
import { formatPhoneDisplayFromTel } from "@/lib/phone";
import { getCourseById, formatCourseFeeSummary } from "@/lib/site-helpers";
import { GradientLink } from "@/app/components/ui/GradientLink";
import PageHeader from "@/app/components/ui/PageHeader";
import PricingPill from "@/app/components/ui/PricingPill";

/** Allow new course slugs from `site.json` without redeploying static paths only. */
export const dynamicParams = true;

export async function generateStaticParams() {
  const { courses } = await getSiteData();
  return courses.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { site, courses } = await getSiteData();
  const course = getCourseById(courses, slug);
  if (!course) return { title: "Course" };
  return {
    title: course.title,
    description: `${course.blurb} Fee: ${formatCourseFeeSummary(course)}. ${site.name} ${site.subtitle}.`,
  };
}

export default async function CourseDetailPage({ params }) {
  const { slug } = await params;
  const { site, courses } = await getSiteData();
  const course = getCourseById(courses, slug);
  if (!course) notFound();

  const crumbTitle =
    course.title.length > 48 ? `${course.title.slice(0, 45)}…` : course.title;

  return (
    <article className="relative mx-auto max-w-3xl bg-white px-4 py-16 sm:px-6 sm:py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[120%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.15),transparent_55%)]" />
      <div className="relative">
        <PageHeader
          crumbs={[
            { href: "/", label: "Home" },
            { href: "/courses", label: "Courses" },
            { href: `/courses/${course.id}`, label: crumbTitle },
          ]}
          eyebrow={course.duration}
          variant="light"
          title={course.title}
        />
        <div className="mt-8">
          <PricingPill
            size="lg"
            accent={course.accent}
            badge={course.pricing.badge}
            suffix={course.pricing.suffix}
          />
        </div>
        <p className="mt-6 text-lg leading-relaxed text-slate-700">{course.blurb}</p>
        <div className="shadow-card mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-semibold text-[#c23b2a]">Fee note</p>
          <p className="mt-2 text-slate-600">{course.pricing.note}</p>
        </div>
        <p className="mt-8 text-slate-600">
          Questions about batches, scholarships, or hybrid attendance? We&apos;re one call
          away.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <GradientLink href="/contact">Enquire now</GradientLink>
          <GradientLink href="/courses" variant="secondary">
            More programs
          </GradientLink>
        </div>
        <p className="mt-12 text-xs text-slate-600">
          Ref: <code className="text-slate-500">{course.id}</code> · {site.name} ·{" "}
          {formatPhoneDisplayFromTel(site.phoneTel)}
        </p>
      </div>
    </article>
  );
}

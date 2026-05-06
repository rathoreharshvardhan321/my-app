import About from "../components/About";
import PageHeader from "../components/ui/PageHeader";
import { getSiteData } from "@/lib/get-site-data";

export async function generateMetadata() {
  const { site } = await getSiteData();
  return {
    title: "About",
    description: `Learn about ${site.name} — teaching approach, smart classrooms, and mentoring.`,
  };
}

export default async function AboutPage() {
  const { site } = await getSiteData();

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_40%_at_50%_0%,rgba(124,58,237,0.08),transparent)]" />
      <div className="relative mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20">
        <PageHeader
          crumbs={[
            { href: "/", label: "Home" },
            { href: "/about", label: "About" },
          ]}
          eyebrow="Our institute"
          variant="light"
          title={
            <>
              About <span className="text-gradient">us</span>
            </>
          }
          description={`Smart classrooms, hybrid batches, and mentors with decades of experience — ${site.subtitle}.`}
        />
      </div>
      <About />
    </div>
  );
}

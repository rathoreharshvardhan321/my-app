import Hero from "./components/Hero";
import Courses from "./components/Courses";
import About from "./components/About";
import Faculty from "./components/Faculty";
import CourseFaculty from "./components/CourseFaculty";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import VisitUs from "./components/VisitUs";
import LibraryClub from "./components/LibraryClub";
import Contact from "./components/Contact";
import { getSiteData } from "@/lib/get-site-data";

export async function generateMetadata() {
  const { site } = await getSiteData();
  return {
    description: site.description,
    openGraph: {
      title: `${site.name} — ${site.subtitle}`,
      description: site.description,
    },
  };
}

export default function Home() {
  return (
    <>
      <Hero />
      <Courses />
      <About />
      <Faculty />
      <CourseFaculty />
      <Testimonials />
      <FAQ />
      <VisitUs />
      <LibraryClub />
      <Contact />
    </>
  );
}

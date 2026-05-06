import { getSiteData } from "@/lib/get-site-data";
import { getStaticRoutes } from "@/lib/site-helpers";

export default async function sitemap() {
  const { site, courses } = await getSiteData();
  const base = site.canonicalUrl.replace(/\/$/, "");

  return getStaticRoutes(courses).map((path) => ({
    url: path === "" ? `${base}/` : `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path.startsWith("/courses/") ? "monthly" : "weekly",
    priority: path === "" ? 1 : path === "/courses" ? 0.95 : 0.85,
  }));
}

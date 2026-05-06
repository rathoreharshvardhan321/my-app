import { getSiteData } from "@/lib/get-site-data";

export default async function robots() {
  const { site } = await getSiteData();
  const base = site.canonicalUrl.replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${base}/sitemap.xml`,
  };
}

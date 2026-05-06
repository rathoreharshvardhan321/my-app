import { getSiteData } from "@/lib/get-site-data";

export default async function manifest() {
  const { site } = await getSiteData();
  return {
    name: `${site.name} — ${site.subtitle}`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#050810",
    theme_color: "#4c1d95",
  };
}

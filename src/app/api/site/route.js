import { getSiteData } from "@/lib/get-site-data";

/** Public read of institute config — useful for future admin UI or integrations. */
export async function GET() {
  const data = await getSiteData();
  return Response.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
    },
  });
}

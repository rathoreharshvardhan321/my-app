import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

/**
 * On-demand cache bust after editing site.json (e.g. from CI or a small admin tool).
 * curl -X POST -H "Authorization: Bearer YOUR_SECRET" https://yoursite.com/api/revalidate
 */
export async function POST(request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: "REVALIDATE_SECRET is not configured" },
      { status: 503 }
    );
  }
  const auth = request.headers.get("authorization");
  if (auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  revalidateTag("site-data");
  return NextResponse.json({ revalidated: true, tag: "site-data" });
}

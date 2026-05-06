import { auth } from "@/auth";
import { revalidateTag } from "next/cache";
import { readFile, writeFile } from "fs/promises";
import path from "path";

const CONTENT_FILE = path.join(process.cwd(), "src", "content", "site.json");

async function requireAdmin() {
  const session = await auth();
  return Boolean(session?.user && session.user.role === "ADMIN");
}

export async function GET() {
  if (!(await requireAdmin())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const raw = await readFile(CONTENT_FILE, "utf-8");
  const data = JSON.parse(raw);
  return Response.json(data);
}

export async function PUT(request) {
  if (!(await requireAdmin())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body?.site || !Array.isArray(body?.courses)) {
      return Response.json(
        { error: "Invalid schema: expected { site, courses[] } at minimum" },
        { status: 400 }
      );
    }

    await writeFile(CONTENT_FILE, `${JSON.stringify(body, null, 2)}\n`, "utf-8");
    revalidateTag("site-data");
    return Response.json({ ok: true });
  } catch (error) {
    console.error("[admin.site.PUT]", error);
    return Response.json({ error: "Failed to save site config" }, { status: 500 });
  }
}

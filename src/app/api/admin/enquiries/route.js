import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const ALLOWED_STATUS = new Set(["NEW", "CALLED", "ENROLLED"]);

async function requireAdmin() {
  const session = await auth();
  return Boolean(session?.user && session.user.role === "ADMIN");
}

export async function GET() {
  if (!(await requireAdmin())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const enquiries = await prisma.enquiry.findMany({
    orderBy: { createdAt: "desc" },
    take: 500,
  });

  return Response.json({ enquiries });
}

export async function PATCH(request) {
  if (!(await requireAdmin())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const id = String(body.id || "");
    const status = String(body.status || "").toUpperCase();
    const notes = body.notes == null ? null : String(body.notes);

    if (!id) {
      return Response.json({ error: "Missing enquiry id" }, { status: 400 });
    }
    if (!ALLOWED_STATUS.has(status)) {
      return Response.json({ error: "Invalid status" }, { status: 400 });
    }

    const enquiry = await prisma.enquiry.update({
      where: { id },
      data: {
        status,
        notes: notes?.trim() ? notes.trim() : null,
      },
    });

    return Response.json({ ok: true, enquiry });
  } catch (error) {
    console.error("[admin.enquiries.PATCH]", error);
    return Response.json({ error: "Failed to update enquiry" }, { status: 500 });
  }
}

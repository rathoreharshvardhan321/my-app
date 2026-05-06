import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

async function requireAdmin() {
  const session = await auth();
  return Boolean(session?.user && session.user.role === "ADMIN");
}

function csvEscape(value) {
  const s = String(value ?? "");
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export async function GET() {
  if (!(await requireAdmin())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const enquiries = await prisma.enquiry.findMany({
    orderBy: { createdAt: "desc" },
    take: 5000,
  });

  const header = [
    "id",
    "name",
    "phone",
    "course",
    "area",
    "message",
    "status",
    "notes",
    "createdAt",
    "updatedAt",
  ];
  const rows = enquiries.map((e) =>
    [
      e.id,
      e.name,
      e.phone,
      e.course || "",
      e.area || "",
      e.message || "",
      e.status || "",
      e.notes || "",
      e.createdAt.toISOString(),
      e.updatedAt.toISOString(),
    ]
      .map(csvEscape)
      .join(",")
  );
  const csv = [header.join(","), ...rows].join("\n");

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}

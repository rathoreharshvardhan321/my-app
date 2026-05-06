import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { getPusherServer } from "@/lib/pusher-server";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const messages = await prisma.message.findMany({
    orderBy: { createdAt: "desc" },
    take: 80,
    include: { user: { select: { name: true, email: true } } },
  });
  return NextResponse.json({ messages: messages.reverse() });
}

export async function POST(request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const text = String(body.body ?? "").trim();
  if (text.length < 1 || text.length > 2000) {
    return NextResponse.json({ error: "Message length invalid" }, { status: 400 });
  }

  const message = await prisma.message.create({
    data: { body: text, userId: session.user.id },
    include: { user: { select: { name: true, email: true } } },
  });

  const pusher = getPusherServer();
  if (pusher) {
    try {
      await pusher.trigger("community", "new-message", { message });
    } catch (err) {
      console.error("[messages.POST] Pusher trigger failed (message saved)", err);
    }
  }

  return NextResponse.json({ message });
}

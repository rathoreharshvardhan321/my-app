import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { notifyEnquiryCreated } from "@/lib/enquiry-email";

function onlyDigits(value) {
  return String(value || "").replace(/\D/g, "");
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const phone = onlyDigits(body.phone);
    const course = String(body.course || "").trim() || null;
    const area = String(body.area || "").trim() || null;
    const message = String(body.message || "").trim() || null;

    if (!name || name.length < 2) {
      return NextResponse.json({ error: "Please enter a valid name" }, { status: 400 });
    }
    if (phone.length < 10) {
      return NextResponse.json({ error: "Please enter a valid phone number" }, { status: 400 });
    }

    const enquiry = await prisma.enquiry.create({
      data: { name, phone, course, area, message },
      select: { id: true, createdAt: true },
    });

    await notifyEnquiryCreated({
      id: enquiry.id,
      createdAt: enquiry.createdAt,
      name,
      phone,
      course,
      area,
      message,
    });

    return NextResponse.json({ ok: true, enquiry });
  } catch (error) {
    console.error("[enquiries.POST]", error);
    return NextResponse.json({ error: "Could not submit enquiry" }, { status: 500 });
  }
}

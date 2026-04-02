import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Inquiry from "@/lib/models/Inquiry";

export async function POST(request: Request) {
  try {
    await connectDB();
    const data = await request.json();
    const requiredFields = ["name", "email", "phone", "message"] as const;
    const missingField = requiredFields.find((field) => {
      const value = data?.[field];
      return typeof value !== "string" || value.trim().length === 0;
    });

    if (missingField) {
      return NextResponse.json(
        { error: `Missing or invalid field: ${missingField}` },
        { status: 400 }
      );
    }

    const inquiry = await Inquiry.create(data);
    return NextResponse.json(inquiry, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to submit inquiry";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectDB();
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    return NextResponse.json(inquiries);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch inquiries";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

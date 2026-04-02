import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Inquiry from "@/lib/models/Inquiry";

export async function POST(request: Request) {
  try {
    await connectDB();
    const data = await request.json();
    const inquiry = await Inquiry.create(data);
    return NextResponse.json(inquiry, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to submit inquiry" }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectDB();
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    return NextResponse.json(inquiries);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch inquiries" }, { status: 500 });
  }
}

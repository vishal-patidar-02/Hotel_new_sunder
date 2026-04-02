import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Room from "@/lib/models/Room";

export async function GET() {
  try {
    await connectDB();
    const rooms = await Room.find({ isAvailable: true });
    return NextResponse.json(rooms);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch rooms" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();
    const data = await request.json();
    const room = await Room.create(data);
    return NextResponse.json(room, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create room" }, { status: 500 });
  }
}

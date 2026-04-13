import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import DigitalItems from "@/models/DigitalItems";

export async function GET() {
  await connectDB();

  const items = await DigitalItems.find();

  return NextResponse.json(items);
}

export async function POST(req: Request) {
  await connectDB();

  const body = await req.json();

  const newItem = await DigitalItems.create({
    title: body.title,
    description: body.description,
  });

  return NextResponse.json(newItem);
}
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import DigitalItems from "@/models/DigitalItems";
import {
  createDigitalItem,
  getDigitalItems,
} from "@/services/digitalItems.service";

export async function GET() {
  await connectDB();

  const items = await getDigitalItems();

  return NextResponse.json(items);
}

export async function POST(req: Request) {
  await connectDB();

  const body = await req.json();

  const newItem = await createDigitalItem(body.title, body.description);

  return NextResponse.json(newItem);
}

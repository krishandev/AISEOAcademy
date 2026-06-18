import { NextResponse } from "next/server";
import Topic from "@/models/Topic";
import { connectDB } from "@/lib/mongodb";

export async function GET() {
  await connectDB();

  const topics = await Topic.find();

  return NextResponse.json(topics);
}
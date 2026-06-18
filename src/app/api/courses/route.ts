import { NextResponse } from "next/server";
import Course from "@/models/Course";
import { connectDB } from "@/lib/mongodb";

export async function GET() {
  await connectDB();

  const courses = await Course.find();

  return NextResponse.json(courses);
}
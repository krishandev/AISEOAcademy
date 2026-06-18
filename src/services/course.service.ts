import Course from "@/models/Course";
import { connectDB } from "@/lib/mongodb";

export async function createCourse(data: any) {
  await connectDB();

  return Course.create(data);
}

export async function getCourses() {
  await connectDB();

  return Course.find()
    .sort({ createdAt: -1 });
}

export async function getCourseBySlug(
  slug: string
) {
  await connectDB();

  return Course.findOne({ slug });
}

export async function updateCourse(
  id: string,
  data: any
) {
  await connectDB();

  return Course.findByIdAndUpdate(
    id,
    data,
    {
      new: true,
    }
  );
}

export async function deleteCourse(
  id: string
) {
  await connectDB();

  return Course.findByIdAndDelete(id);
}

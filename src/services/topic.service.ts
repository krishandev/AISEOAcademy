import Topic from "@/models/Topic";
import { connectDB } from "@/lib/mongodb";

export async function createTopic(
  data: any
) {
  await connectDB();

  return Topic.create(data);
}

export async function getTopicsByCourse(
  courseId: string
) {
  await connectDB();

  return Topic.find({
    courseId,
  }).sort({
    orderNumber: 1,
  });
}

export async function getTopic(
  courseId: string,
  slug: string
) {
  await connectDB();

  return Topic.findOne({
    courseId,
    slug,
  });
}

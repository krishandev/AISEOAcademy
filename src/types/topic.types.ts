import { Document, Types } from "mongoose";

export type TopicStatus =
  | "Draft"
  | "Published";

export interface ITopic extends Document {
  courseId: Types.ObjectId;

  title: string;

  slug: string;

  content: string;

  excerpt?: string;

  videoUrl?: string;

  featuredImage?: string;

  orderNumber: number;

  estimatedReadTime?: number;

  seoTitle?: string;

  seoDescription?: string;

  status: TopicStatus;

  createdAt: Date;
  updatedAt: Date;
}

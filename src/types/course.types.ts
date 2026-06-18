import { Document } from "mongoose";

export type CourseLevel =
  | "Beginner"
  | "Intermediate"
  | "Advanced";

export type CourseStatus =
  | "Draft"
  | "Published";

export interface ICourse extends Document {
  title: string;
  slug: string;
  description?: string;
  shortDescription?: string;
  thumbnail?: string;
  category?: string;

  level: CourseLevel;

  estimatedDuration?: string;

  totalTopics: number;

  featured: boolean;

  status: CourseStatus;

  metaTitle?: string;
  metaDescription?: string;

  createdAt: Date;
  updatedAt: Date;
}

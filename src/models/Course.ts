import mongoose, {
  Schema,
  model,
  models,
} from "mongoose";

const CourseSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    description: {
      type: String,
    },

    shortDescription: {
      type: String,
      maxlength: 300,
    },

    thumbnail: String,

    category: String,

    level: {
      type: String,
      enum: [
        "Beginner",
        "Intermediate",
        "Advanced",
      ],
      default: "Beginner",
    },

    estimatedDuration: String,

    totalTopics: {
      type: Number,
      default: 0,
    },

    featured: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: ["Draft", "Published"],
      default: "Draft",
      index: true,
    },

    metaTitle: String,

    metaDescription: String,
  },
  {
    timestamps: true,
  }
);

CourseSchema.index({
  slug: 1,
});

const Course =
  models.Course ||
  model("Course", CourseSchema);

export default Course;

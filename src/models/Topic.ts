import mongoose, {
  Schema,
  model,
  models,
} from "mongoose";

const TopicSchema = new Schema(
  {
    courseId: {
      type: Schema.Types.ObjectId,
      ref: "Course",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true,
    },

    content: {
      type: String,
      required: true,
    },

    excerpt: String,

    videoUrl: String,

    featuredImage: String,

    orderNumber: {
      type: Number,
      required: true,
    },

    estimatedReadTime: Number,

    seoTitle: String,

    seoDescription: String,

    status: {
      type: String,
      enum: ["Draft", "Published"],
      default: "Draft",
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

TopicSchema.index({
  courseId: 1,
  orderNumber: 1,
});

TopicSchema.index({
  courseId: 1,
  slug: 1,
});

const Topic =
  models.Topic ||
  model("Topic", TopicSchema);

export default Topic;


import mongoose, { Schema, models, model } from "mongoose";

const BlogSchema = new Schema(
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
      trim: true,
    },
    excerpt: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    featuredImage: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      default: "Technology",
    },
    tags: {
      type: [String],
      default: [],
    },
    metaTitle: String,
    metaDescription: String,
    featured: {
      type: Boolean,
      default: false,
    },
    author: {
      type: String,
      default: "Mayi's Creative Hub",
    },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
  },
  {
    timestamps: true,
  }
);
const Blog =
  (mongoose.models.Blog as mongoose.Model<any>) ||
  mongoose.model("Blog", BlogSchema);

export default Blog;


import mongoose, { Schema, Model } from "mongoose";

export interface IProduct {
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  category:
    | "ebooks"
    | "canva-templates"
    | "digital-planners"
    | "learning-resources";
  price: number;
  compareAtPrice?: number;
  previewImage: string;
  previewImages: string[];
  fileUrl: string;
  fileType: string;
  status: "draft" | "published" | "archived";
  featured: boolean;
  tags: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: { type: String, required: true },
    shortDescription: { type: String, default: "" },
    category: {
      type: String,
      required: true,
      enum: [
        "ebooks",
        "canva-templates",
        "digital-planners",
        "learning-resources",
      ],
    },
    price: { type: Number, required: true, min: 0 },
    compareAtPrice: { type: Number, min: 0 },
    previewImage: { type: String, required: true },
    previewImages: { type: [String], default: [] },
    fileUrl: { type: String, default: "" },
    fileType: { type: String, default: "PDF" },
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
    },
    featured: { type: Boolean, default: false },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

ProductSchema.index({ category: 1, status: 1 });
ProductSchema.index({
  name: "text",
  description: "text",
  tags: "text",
});

const Product: Model<IProduct> =
  mongoose.models.Product ||
  mongoose.model<IProduct>("Product", ProductSchema);

export default Product;


import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import { verifyAdmin, unauthorizedResponse } from "@/lib/adminAuth";

type RouteContext = {
  params: Promise<{ id: string }>;
};

// GET: Fetch one product for admin
export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    if (!verifyAdmin(request)) {
      return unauthorizedResponse();
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid product ID" },
        { status: 400 }
      );
    }

    await connectDB();

    const product = await Product.findById(id).lean();

    if (!product) {
      return NextResponse.json(
        { success: false, message: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      product,
    });
  } catch (error) {
    console.error("Admin product GET error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch product" },
      { status: 500 }
    );
  }
}

// PATCH: Update an existing product
export async function PATCH(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    if (!verifyAdmin(request)) {
      return unauthorizedResponse();
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid product ID" },
        { status: 400 }
      );
    }

    const body = await request.json();

    const allowedFields = [
      "name",
      "slug",
      "description",
      "shortDescription",
      "category",
      "price",
      "compareAtPrice",
      "previewImage",
      "previewImages",
      "status",
      "featured",
      "tags",
    ];

    const updates: Record<string, unknown> = {};

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updates[field] = body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { success: false, message: "No valid fields provided" },
        { status: 400 }
      );
    }

    const categories = [
      "ebooks",
      "canva-templates",
      "digital-planners",
      "learning-resources",
    ];

    if (
      updates.category !== undefined &&
      !categories.includes(updates.category as string)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid product category" },
        { status: 400 }
      );
    }

    if (
      updates.price !== undefined &&
      (!Number.isFinite(Number(updates.price)) ||
        Number(updates.price) < 0)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid product price" },
        { status: 400 }
      );
    }

    if (
      updates.compareAtPrice !== undefined &&
      updates.compareAtPrice !== null &&
      (!Number.isFinite(Number(updates.compareAtPrice)) ||
        Number(updates.compareAtPrice) < 0)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid comparison price" },
        { status: 400 }
      );
    }

    if (
      updates.status !== undefined &&
      !["draft", "published", "archived"].includes(
        updates.status as string
      )
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid product status" },
        { status: 400 }
      );
    }

    if (updates.name !== undefined) {
      if (typeof updates.name !== "string" || !updates.name.trim()) {
        return NextResponse.json(
          { success: false, message: "Product name is required" },
          { status: 400 }
        );
      }
      updates.name = updates.name.trim();
    }

    if (updates.slug !== undefined) {
      if (typeof updates.slug !== "string" || !updates.slug.trim()) {
        return NextResponse.json(
          { success: false, message: "Product slug is required" },
          { status: 400 }
        );
      }

      updates.slug = updates.slug
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    }

    await connectDB();

    if (updates.slug) {
      const existingProduct = await Product.findOne({
        slug: updates.slug,
        _id: { $ne: id },
      });

      if (existingProduct) {
        return NextResponse.json(
          { success: false, message: "This product slug already exists" },
          { status: 409 }
        );
      }
    }

    const product = await Product.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select("-fileUrl");

    if (!product) {
      return NextResponse.json(
        { success: false, message: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.error("Admin product PATCH error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to update product" },
      { status: 500 }
    );
  }
}

// DELETE: Delete a product
export async function DELETE(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    if (!verifyAdmin(request)) {
      return unauthorizedResponse();
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid product ID" },
        { status: 400 }
      );
    }

    await connectDB();

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return NextResponse.json(
        { success: false, message: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error("Admin product DELETE error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete product" },
      { status: 500 }
    );
  }
}

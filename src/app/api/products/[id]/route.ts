
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import {
  verifyAdmin,
  unauthorizedResponse,
} from "@/lib/adminAuth";

type RouteContext = {
  params: Promise<{ id: string }>;
};

// GET: Fetch one published product by MongoDB ID.
export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    await connectDB();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid product ID" },
        { status: 400 }
      );
    }

    const product = await Product.findOne({
      _id: id,
      status: "published",
    })
      .select("-fileUrl")
      .lean();

    if (!product) {
      return NextResponse.json(
        { success: false, message: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, product });
  } catch (error) {
    console.error("GET product error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to fetch product" },
      { status: 500 }
    );
  }
}

// PATCH: Update a product. Admin only.
export async function PATCH(
  request: NextRequest,
  { params }: RouteContext
) {
  if (!verifyAdmin(request)) {
    return unauthorizedResponse();
  }

  try {
    await connectDB();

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
      "description",
      "shortDescription",
      "category",
      "price",
      "compareAtPrice",
      "previewImage",
      "previewImages",
      "fileType",
      "status",
      "featured",
      "tags",
      "slug",
    ];

    const updates: Record<string, unknown> = {};

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updates[field] = body[field];
      }
    }

    if (typeof updates.name === "string") {
      updates.name = updates.name.trim();
    }

    if (typeof updates.slug === "string") {
      const slug = updates.slug
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

      if (!slug) {
        return NextResponse.json(
          { success: false, message: "Invalid product slug" },
          { status: 400 }
        );
      }

      const duplicate = await Product.findOne({
        slug,
        _id: { $ne: id },
      });

      if (duplicate) {
        return NextResponse.json(
          { success: false, message: "Product slug already exists" },
          { status: 409 }
        );
      }

      updates.slug = slug;
    }

    if (
      updates.price !== undefined &&
      (!Number.isFinite(Number(updates.price)) ||
        Number(updates.price) < 0)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid price" },
        { status: 400 }
      );
    }

    if (
      updates.category !== undefined &&
      ![
        "ebooks",
        "canva-templates",
        "digital-planners",
        "learning-resources",
      ].includes(String(updates.category))
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid category" },
        { status: 400 }
      );
    }

    // File URLs must be managed through a separate protected
    // upload workflow, not arbitrary client-supplied URLs.
    const product = await Product.findByIdAndUpdate(
      id,
      updates,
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
    console.error("PATCH product error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to update product" },
      { status: 500 }
    );
  }
}

// DELETE: Delete a product. Admin only.
export async function DELETE(
  request: NextRequest,
  { params }: RouteContext
) {
  if (!verifyAdmin(request)) {
    return unauthorizedResponse();
  }

  try {
    await connectDB();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid product ID" },
        { status: 400 }
      );
    }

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
    console.error("DELETE product error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to delete product" },
      { status: 500 }
    );
  }
}

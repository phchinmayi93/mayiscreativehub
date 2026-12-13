
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import Blog from "../../../models/Blog";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

// ==========================================
// GET: Fetch single blog (Draft + Published)
// ==========================================

export async function GET(
  _request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid blog ID" },
        { status: 400 }
      );
    }

    await connectDB();

    // Admin must be able to fetch drafts also
    const blog = await Blog.findById(id).lean();

    if (!blog) {
      return NextResponse.json(
        { success: false, message: "Blog not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      blog,
    });

  } catch (error) {
    console.error("GET Blog Error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to fetch blog" },
      { status: 500 }
    );
  }
}

// ==========================================
// PUT: Update existing blog
// ==========================================

export async function PUT(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid blog ID" },
        { status: 400 }
      );
    }

    const body = await request.json();

    await connectDB();

    const allowedFields = [
      "title",
      "slug",
      "excerpt",
      "content",
      "featuredImage",
      "category",
      "tags",
      "metaTitle",
      "metaDescription",
      "featured",
      "status",
    ];

    const updateData: Record<string, unknown> = {};

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updateData[field] = body[field];
      }
    }

    if (
      updateData.status !== undefined &&
      !["draft", "published"].includes(
        updateData.status as string
      )
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid blog status" },
        { status: 400 }
      );
    }

    const blog = await Blog.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!blog) {
      return NextResponse.json(
        { success: false, message: "Blog not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Blog updated successfully",
      blog,
    });

  } catch (error) {
    console.error("PUT Blog Error:", error);

    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === 11000
    ) {
      return NextResponse.json(
        { success: false, message: "This URL slug already exists" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { success: false, message: "Unable to update blog" },
      { status: 500 }
    );
  }
}

// ==========================================
// DELETE: Delete existing blog
// ==========================================

export async function DELETE(
  _request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid blog ID" },
        { status: 400 }
      );
    }

    await connectDB();

    const blog = await Blog.findByIdAndDelete(id);

    if (!blog) {
      return NextResponse.json(
        { success: false, message: "Blog not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Blog deleted successfully",
    });

  } catch (error) {
    console.error("DELETE Blog Error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to delete blog" },
      { status: 500 }
    );
  }
}

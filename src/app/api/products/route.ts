
import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import {
  verifyAdmin,
  unauthorizedResponse,
} from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

// GET: Publicly fetch published products.
// Authenticated admins can fetch all products using ?admin=true.
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const featured = searchParams.get("featured");
    const adminView = searchParams.get("admin") === "true";

    if (adminView && !verifyAdmin(request)) {
      return unauthorizedResponse();
    }

    const filter: Record<string, unknown> = {};

    if (!adminView) {
      filter.status = "published";
    }

    if (category && category !== "all") {
      filter.category = category;
    }

    if (featured === "true") {
      filter.featured = true;
    }

    if (search?.trim()) {
      filter.$text = { $search: search.trim() };
    }

    const products = await Product.find(filter)
      .select("-fileUrl")
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      products,
      total: products.length,
    });
  } catch (error) {
    console.error("GET products error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to fetch products" },
      { status: 500 }
    );
  }
}

// POST: Create a product. Admin only.
export async function POST(request: NextRequest) {
  if (!verifyAdmin(request)) {
    return unauthorizedResponse();
  }

  try {
    await connectDB();

    const body = await request.json();

    const {
      name,
      slug,
      description,
      shortDescription,
      category,
      price,
      compareAtPrice,
      previewImage,
      previewImages,
      fileUrl,
      fileType,
      status,
      featured,
      tags,
    } = body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof slug !== "string" ||
      !slug.trim() ||
      typeof description !== "string" ||
      !description.trim() ||
      !category ||
      price === undefined ||
      typeof previewImage !== "string" ||
      !previewImage.trim()
    ) {
      return NextResponse.json(
        { success: false, message: "Please provide all required fields" },
        { status: 400 }
      );
    }

    const allowedCategories = [
      "ebooks",
      "canva-templates",
      "digital-planners",
      "learning-resources",
    ];

    if (!allowedCategories.includes(category)) {
      return NextResponse.json(
        { success: false, message: "Invalid product category" },
        { status: 400 }
      );
    }

    if (!Number.isFinite(Number(price)) || Number(price) < 0) {
      return NextResponse.json(
        { success: false, message: "Invalid product price" },
        { status: 400 }
      );
    }

    if (
      compareAtPrice !== undefined &&
      compareAtPrice !== "" &&
      (!Number.isFinite(Number(compareAtPrice)) ||
        Number(compareAtPrice) < 0)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid comparison price" },
        { status: 400 }
      );
    }

    const normalizedSlug = slug
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    if (!normalizedSlug) {
      return NextResponse.json(
        { success: false, message: "Invalid product slug" },
        { status: 400 }
      );
    }

    const existingProduct = await Product.findOne({
      slug: normalizedSlug,
    });

    if (existingProduct) {
      return NextResponse.json(
        { success: false, message: "Product slug already exists" },
        { status: 409 }
      );
    }

    const product = await Product.create({
      name: name.trim(),
      slug: normalizedSlug,
      description: description.trim(),
      shortDescription: shortDescription || "",
      category,
      price: Number(price),
      compareAtPrice:
        compareAtPrice === undefined || compareAtPrice === ""
          ? undefined
          : Number(compareAtPrice),
      previewImage: previewImage.trim(),
      previewImages: Array.isArray(previewImages)
        ? previewImages
        : [],
      fileUrl: fileUrl || "",
      fileType: fileType || "PDF",
      status: status || "draft",
      featured: Boolean(featured),
      tags: Array.isArray(tags) ? tags : [],
    });

    const safeProduct = await Product.findById(product._id)
      .select("-fileUrl")
      .lean();

    return NextResponse.json(
      {
        success: true,
        message: "Product created successfully",
        product: safeProduct,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST product error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to create product" },
      { status: 500 }
    );
  }
}

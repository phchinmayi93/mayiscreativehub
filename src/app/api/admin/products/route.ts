
import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import {
  verifyAdmin,
  unauthorizedResponse,
} from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

const categories = [
  "ebooks",
  "canva-templates",
  "digital-planners",
  "learning-resources",
] as const;

type ProductCategory = (typeof categories)[number];

// GET: Fetch all products for admin.
export async function GET(request: NextRequest) {
  if (!verifyAdmin(request)) {
    return unauthorizedResponse();
  }

  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    const category = searchParams.get("category");
    const status = searchParams.get("status");

    const filter: Record<string, unknown> = {};

    if (
      category &&
      category !== "all" &&
      categories.includes(category as ProductCategory)
    ) {
      filter.category = category;
    }

    if (
      status &&
      ["draft", "published", "archived"].includes(status)
    ) {
      filter.status = status;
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
    console.error("Admin GET products error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load products",
      },
      { status: 500 }
    );
  }
}

// POST: Create a product for admin.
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

    // Validate required fields.
    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof description !== "string" ||
      !description.trim() ||
      typeof category !== "string" ||
      typeof previewImage !== "string" ||
      !previewImage.trim() ||
      price === undefined
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill all required fields",
        },
        { status: 400 }
      );
    }

    // Validate and narrow category type.
    const validCategory = categories.find(
      (item) => item === category
    );

    if (!validCategory) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid product category",
        },
        { status: 400 }
      );
    }

    // Validate price.
    const numericPrice = Number(price);

    if (
      !Number.isFinite(numericPrice) ||
      numericPrice < 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid product price",
        },
        { status: 400 }
      );
    }

    // Validate comparison price.
    const numericComparePrice =
      compareAtPrice === undefined ||
      compareAtPrice === ""
        ? undefined
        : Number(compareAtPrice);

    if (
      numericComparePrice !== undefined &&
      (!Number.isFinite(numericComparePrice) ||
        numericComparePrice < 0)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid comparison price",
        },
        { status: 400 }
      );
    }

    // Generate product slug.
    const generatedSlug =
      typeof slug === "string" && slug.trim()
        ? slug
        : name;

    const normalizedSlug = generatedSlug
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    if (!normalizedSlug) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid product slug",
        },
        { status: 400 }
      );
    }

    // Check duplicate slug.
    const existingProduct = await Product.findOne({
      slug: normalizedSlug,
    });

    if (existingProduct) {
      return NextResponse.json(
        {
          success: false,
          message: "Product already exists",
        },
        { status: 409 }
      );
    }

    // Validate status.
    const validStatuses = [
      "draft",
      "published",
      "archived",
    ] as const;

    const validStatus = validStatuses.includes(status)
      ? status
      : "draft";

    // Create product.
    const product = await Product.create({
      name: name.trim(),
      slug: normalizedSlug,
      description: description.trim(),

      shortDescription:
        typeof shortDescription === "string"
          ? shortDescription.trim()
          : "",

      category: validCategory,

      price: numericPrice,

      compareAtPrice: numericComparePrice,

      previewImage: previewImage.trim(),

      previewImages: Array.isArray(previewImages)
        ? previewImages.filter(
            (image: unknown): image is string =>
              typeof image === "string"
          )
        : [],

      fileUrl:
        typeof fileUrl === "string"
          ? fileUrl
          : "",

      fileType:
        typeof fileType === "string"
          ? fileType
          : "PDF",

      status: validStatus,

      featured: Boolean(featured),

      tags: Array.isArray(tags)
        ? tags.filter(
            (tag: unknown): tag is string =>
              typeof tag === "string"
          )
        : [],
    });

    // Never expose the private digital product file URL.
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
    console.error("Admin POST product error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to create product",
      },
      { status: 500 }
    );
  }
}

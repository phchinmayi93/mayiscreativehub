
import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Blog from "../../models/Blog";

export const dynamic = "force-dynamic";

// GET: Fetch published blog summaries or one complete blog by slug.
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);

    const slug = searchParams.get("slug");

    // ==========================================
    // SINGLE BLOG: RETURN FULL CONTENT
    // ==========================================

    if (slug) {
      const blog = await Blog.findOne({
        slug,
        status: "published",
      })
        .select("+content")
        .lean();

      if (!blog) {
        return NextResponse.json(
          {
            success: false,
            message: "Published blog not found.",
          },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        blog,
      });
    }

    // ==========================================
    // BLOG LIST: RETURN SUMMARIES ONLY
    // ==========================================

    const page = Math.max(
      1,
      Number(searchParams.get("page")) || 1
    );

    const limit = Math.min(
      50,
      Math.max(
        1,
        Number(searchParams.get("limit")) || 9
      )
    );

    const category = searchParams.get("category");
    const search = searchParams.get("search");

    const filter: Record<string, any> = {
      status: "published",
    };

    if (category && category !== "All") {
      filter.category = category;
    }

    if (search) {
      const safeSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.$or = [
        {
          title: {
            $regex: safeSearch,
            $options: "i",
          },
        },
        {
          excerpt: {
            $regex: safeSearch,
            $options: "i",
          },
        },
        {
          tags: {
            $in: [new RegExp(safeSearch, "i")],
          },
        },
      ];
    }

    const [blogs, total] = await Promise.all([
      Blog.find(filter)
        .select("-content")
        .sort({
          publishedAt: -1,
          createdAt: -1,
        })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      Blog.countDocuments(filter),
    ]);

    return NextResponse.json({
      success: true,
      blogs,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });

  } catch (error) {
    console.error("Blog API GET error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch blogs.",
      },
      { status: 500 }
    );
  }
}

// POST: Create a new blog
export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();

    const {
      title,
      slug,
      excerpt,
      content,
      featuredImage,
      category,
      tags,
      author,
      status,
      featured,
      metaTitle,
      metaDescription,
    } = body;

    // Validate required fields
    if (
      !title?.trim() ||
      !slug?.trim() ||
      !content?.trim() ||
      !featuredImage
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Title, slug, content and featured image are required.",
        },
        { status: 400 }
      );
    }

    // Check duplicate slug
    const cleanSlug = slug.trim();

    const existingBlog = await Blog.findOne({
      slug: cleanSlug,
    });

    if (existingBlog) {
      return NextResponse.json(
        {
          success: false,
          message:
            "This blog URL already exists. Change the slug.",
        },
        { status: 409 }
      );
    }

    const isPublished = status === "published";

    // Create blog
    const blog = await Blog.create({
      title: title.trim(),
      slug: cleanSlug,
      excerpt: excerpt || "",
      content,
      featuredImage,
      category: category || "Technology",
      tags: Array.isArray(tags) ? tags : [],
      author: author || "Mayi's Creative Hub",
      status: isPublished ? "published" : "draft",
      featured: Boolean(featured),
      metaTitle: metaTitle || title,
      metaDescription: metaDescription || excerpt || "",
      publishedAt: isPublished ? new Date() : null,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Blog created successfully!",
        blog,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Create blog error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create blog.",
      },
      { status: 500 }
    );
  }
}

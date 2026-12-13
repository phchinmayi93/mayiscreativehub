
"use client";

import { useEffect, useState, FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";

interface Blog {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  category: string;
  tags: string[];
  metaTitle?: string;
  metaDescription?: string;
  featured: boolean;
  status: "draft" | "published";
}

export default function EditBlogPage() {
  const params = useParams();
  const router = useRouter();

  const id = params.id as string;

  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // =====================================
  // FETCH BLOG
  // =====================================

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();

    async function fetchBlog() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`/api/blogs/${id}`, {
          cache: "no-store",
          signal: controller.signal,
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch blog");
        }

        setBlog({
          ...data.blog,
          tags: Array.isArray(data.blog.tags)
            ? data.blog.tags
            : [],
          featured: Boolean(data.blog.featured),
          status: data.blog.status || "draft",
        });
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(
          err instanceof Error ? err.message : "Failed to load blog"
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBlog();

    return () => controller.abort();
  }, [id]);

  // =====================================
  // UPDATE FORM FIELDS
  // =====================================

  function updateField<K extends keyof Blog>(
    field: K,
    value: Blog[K]
  ) {
    setBlog((previous) =>
      previous ? { ...previous, [field]: value } : previous
    );
  }

  // =====================================
  // UPDATE BLOG
  // =====================================

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!blog || saving) return;

    setError("");
    setSuccess("");

    if (!blog.title.trim()) {
      setError("Please enter a blog title.");
      return;
    }

    if (!blog.slug.trim()) {
      setError("Please enter a URL slug.");
      return;
    }

    if (!blog.excerpt.trim()) {
      setError("Please enter a short description.");
      return;
    }

    if (!blog.content.trim()) {
      setError("Please enter blog content.");
      return;
    }

    if (!blog.featuredImage.trim()) {
      setError("Please provide a featured image URL.");
      return;
    }

    try {
      setSaving(true);

      const response = await fetch(`/api/blogs/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: blog.title.trim(),
          slug: blog.slug.trim(),
          excerpt: blog.excerpt.trim(),
          content: blog.content,
          featuredImage: blog.featuredImage.trim(),
          category: blog.category,
          tags: blog.tags.filter((tag) => tag.trim()),
          metaTitle: blog.metaTitle || "",
          metaDescription: blog.metaDescription || "",
          featured: blog.featured,
          status: blog.status,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Blog update failed.");
      }

      setSuccess("Blog updated successfully!");

      setTimeout(() => {
        router.push("/admin/blogs");
        router.refresh();
      }, 1000);

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to update blog."
      );
    } finally {
      setSaving(false);
    }
  }

  // =====================================
  // LOADING
  // =====================================

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          <p className="font-medium text-slate-700">
            Loading blog details...
          </p>
        </div>
      </main>
    );
  }

  // =====================================
  // ERROR
  // =====================================

  if (!blog) {
    return (
      <main className="min-h-screen bg-slate-50 p-10">
        <div className="mx-auto max-w-xl rounded-xl bg-white p-8 text-center shadow">
          <h2 className="mb-3 text-xl font-bold text-slate-900">
            Blog Not Found
          </h2>

          <p className="mb-6 text-red-600">
            {error || "Unable to load this blog."}
          </p>

          <button
            onClick={() => router.push("/admin/blogs")}
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white"
          >
            Back to Blogs
          </button>
        </div>
      </main>
    );
  }

  // =====================================
  // MAIN EDIT FORM
  // =====================================

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">

      <div className="mx-auto max-w-4xl">

        {/* HEADER */}

        <button
          type="button"
          onClick={() => router.push("/admin/blogs")}
          className="mb-6 font-medium text-blue-600 hover:text-blue-800"
        >
          ← Back to Blogs
        </button>

        <div className="mb-8">
          <p className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-600">
            MAYI'S CREATIVE HUB
          </p>

          <h1 className="text-3xl font-bold text-slate-900">
            Edit Blog
          </h1>

          <p className="mt-2 text-slate-600">
            Update your article, featured image and SEO settings.
          </p>
        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="space-y-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
        >

          {/* NOTIFICATIONS */}

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
              {success}
            </div>
          )}

          {/* 1. BLOG INFORMATION */}

          <section className="space-y-5">

            <h2 className="border-b border-slate-200 pb-3 text-xl font-bold text-slate-900">
              1. Blog Information
            </h2>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-800">
                Blog Title *
              </label>

              <input
                required
                value={blog.title}
                onChange={(e) => updateField("title", e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="Enter blog title"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-800">
                URL Slug *
              </label>

              <input
                required
                value={blog.slug}
                onChange={(e) =>
                  updateField(
                    "slug",
                    e.target.value
                      .toLowerCase()
                      .trim()
                      .replace(/\s+/g, "-")
                      .replace(/[^a-z0-9-]/g, "")
                  )
                }
                className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="blog-url-slug"
              />

              <p className="mt-2 text-xs text-slate-500">
                URL: /blog/{blog.slug}
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-800">
                Short Description / Excerpt *
              </label>

              <textarea
                required
                rows={4}
                value={blog.excerpt}
                onChange={(e) =>
                  updateField("excerpt", e.target.value)
                }
                className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="Write a short introduction..."
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Category
                </label>

                <input
                  value={blog.category}
                  onChange={(e) =>
                    updateField("category", e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-blue-500"
                  placeholder="Technology"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Tags
                </label>

                <input
                  value={blog.tags.join(", ")}
                  onChange={(e) =>
                    updateField(
                      "tags",
                      e.target.value
                        .split(",")
                        .map((tag) => tag.trim())
                        .filter(Boolean)
                    )
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-blue-500"
                  placeholder="AI, Technology, Education"
                />
              </div>

            </div>
          </section>

          {/* 2. FEATURED IMAGE */}

          <section className="space-y-4">

            <h2 className="border-b border-slate-200 pb-3 text-xl font-bold text-slate-900">
              2. Featured Image
            </h2>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-800">
                Featured Image URL *
              </label>

              <input
                required
                value={blog.featuredImage}
                onChange={(e) =>
                  updateField("featuredImage", e.target.value)
                }
                className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-blue-500"
                placeholder="Enter Cloudinary image URL"
              />
            </div>

            {blog.featuredImage && (
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-3">

                <p className="mb-3 text-sm font-semibold text-slate-700">
                  Current Image Preview
                </p>

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={blog.featuredImage}
                  alt="Featured blog preview"
                  className="h-64 w-full rounded-lg object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

              </div>
            )}

          </section>

          {/* 3. BLOG CONTENT */}

          <section className="space-y-4">

            <h2 className="border-b border-slate-200 pb-3 text-xl font-bold text-slate-900">
              3. Blog Content
            </h2>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-800">
                Article Content *
              </label>

              <textarea
                required
                rows={18}
                value={blog.content}
                onChange={(e) =>
                  updateField("content", e.target.value)
                }
                className="w-full rounded-lg border border-slate-300 bg-white p-4 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="Write your complete blog article..."
              />

              <p className="mt-2 text-xs text-slate-500">
                {blog.content.length} characters
              </p>
            </div>

          </section>

          {/* 4. SEO SETTINGS */}

          <section className="space-y-4">

            <h2 className="border-b border-slate-200 pb-3 text-xl font-bold text-slate-900">
              4. SEO Settings
            </h2>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-800">
                Meta Title
              </label>

              <input
                value={blog.metaTitle || ""}
                onChange={(e) =>
                  updateField("metaTitle", e.target.value)
                }
                className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-blue-500"
                placeholder="SEO title"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-800">
                Meta Description
              </label>

              <textarea
                rows={3}
                value={blog.metaDescription || ""}
                onChange={(e) =>
                  updateField("metaDescription", e.target.value)
                }
                className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-blue-500"
                placeholder="Write SEO description..."
              />
            </div>

          </section>

          {/* 5. PUBLISHING SETTINGS */}

          <section className="space-y-4">

            <h2 className="border-b border-slate-200 pb-3 text-xl font-bold text-slate-900">
              5. Publishing Settings
            </h2>

            <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 p-4">
              <input
                type="checkbox"
                checked={blog.featured}
                onChange={(e) =>
                  updateField("featured", e.target.checked)
                }
                className="h-5 w-5 accent-blue-600"
              />

              <span className="font-medium text-slate-800">
                Mark as Featured Blog
              </span>
            </label>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-800">
                Publication Status
              </label>

              <select
                value={blog.status}
                onChange={(e) =>
                  updateField(
                    "status",
                    e.target.value as "draft" | "published"
                  )
                }
                className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-blue-500"
              >
                <option value="draft">Save as Draft</option>
                <option value="published">Published</option>
              </select>
            </div>

          </section>

          {/* ACTION BUTTONS */}

          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-end">

            <button
              type="button"
              onClick={() => router.push("/admin/blogs")}
              disabled={saving}
              className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white shadow-sm hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Updating Blog..." : "Update Blog"}
            </button>

          </div>

        </form>

      </div>

    </main>
  );
}

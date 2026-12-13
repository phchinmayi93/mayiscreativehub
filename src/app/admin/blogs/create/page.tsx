
"use client";

import { useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import DOMPurify from "dompurify";

import BlogEditor from "@/app/components/blog/BlogEditor";

const inputClass =
  "w-full border border-slate-300 rounded-lg p-3 bg-white text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500";

const labelClass =
  "block font-semibold text-sm mb-2 text-slate-700";

interface BlogForm {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  category: string;
  tags: string;
  metaTitle: string;
  metaDescription: string;
  featured: boolean;
}

export default function CreateBlogPage() {
  const router = useRouter();

  // =====================================
  // FORM STATE
  // =====================================

  const [form, setForm] = useState<BlogForm>({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    featuredImage: "",
    category: "Technology",
    tags: "",
    metaTitle: "",
    metaDescription: "",
    featured: false,
  });

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [previewOpen, setPreviewOpen] = useState(false);

  const [message, setMessage] = useState("");

  const [messageType, setMessageType] = useState<
    "success" | "error" | ""
  >("");

  // =====================================
  // GENERATE SEO FRIENDLY SLUG
  // =====================================

  const generateSlug = (value: string) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  // =====================================
  // HANDLE INPUT CHANGES
  // =====================================

  const handleChange = (
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,

      ...(name === "title"
        ? {
            slug: generateSlug(value),
            metaTitle: prev.metaTitle
              ? prev.metaTitle
              : value,
          }
        : {}),
    }));
  };

  // =====================================
  // UPLOAD FEATURED IMAGE TO CLOUDINARY
  // =====================================

  const handleImageUpload = async (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setMessage("Please select a JPG, PNG or WEBP image.");
      setMessageType("error");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be below 5MB.");
      setMessageType("error");
      e.target.value = "";
      return;
    }

    try {
      setUploading(true);
      setMessage("");
      setMessageType("");

      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        "/api/cloudinary/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success || !result.imageUrl) {
        throw new Error(
          result.message || "Image upload failed."
        );
      }

      setForm((prev) => ({
        ...prev,
        featuredImage: result.imageUrl,
      }));

      setMessage("Featured image uploaded successfully!");
      setMessageType("success");

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Image upload failed."
      );

      setMessageType("error");

    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  // =====================================
  // REMOVE FEATURED IMAGE
  // =====================================

  const removeImage = () => {
    setForm((prev) => ({
      ...prev,
      featuredImage: "",
    }));
  };

  // =====================================
  // SAVE BLOG AS DRAFT OR PUBLISH
  // =====================================

  const handleSubmit = async (
    status: "draft" | "published"
  ) => {
    if (saving || uploading) return;

    setMessage("");
    setMessageType("");

    if (!form.title.trim()) {
      setMessage("Please enter a blog title.");
      setMessageType("error");
      return;
    }

    if (!generateSlug(form.slug)) {
      setMessage("Please enter a valid URL slug.");
      setMessageType("error");
      return;
    }

    if (!form.excerpt.trim()) {
      setMessage("Please enter a short description.");
      setMessageType("error");
      return;
    }

    if (
      !form.content.trim() ||
      form.content === "<p></p>"
    ) {
      setMessage("Please enter your blog content.");
      setMessageType("error");
      return;
    }

    if (!form.featuredImage) {
      setMessage("Please upload a featured image.");
      setMessageType("error");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        ...form,

        slug: generateSlug(form.slug),

        tags: form.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),

        author: "Mayi's Creative Hub",

        status,
      };

      const response = await fetch("/api/blogs", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to save blog."
        );
      }

      setMessage(
        status === "published"
          ? "Blog published successfully!"
          : "Blog saved as draft successfully!"
      );

      setMessageType("success");

      router.push("/admin/blogs");
      router.refresh();

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );

      setMessageType("error");

    } finally {
      setSaving(false);
    }
  };

  // =====================================
  // SANITIZED BLOG PREVIEW CONTENT
  // =====================================

  const previewContent = () => {
    if (typeof window === "undefined") return "";

    return DOMPurify.sanitize(form.content, {
      USE_PROFILES: {
        html: true,
      },
    });
  };

  // =====================================
  // MAIN PAGE
  // =====================================

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-4 md:p-8">

      <div className="max-w-6xl mx-auto">

        {/* PAGE HEADER */}

        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">

          <div>
            <p className="text-sm text-blue-600 font-semibold">
              MAYI'S CREATIVE HUB
            </p>

            <h1 className="text-3xl font-bold text-slate-900 mt-2">
              Create New Blog
            </h1>

            <p className="text-slate-500 mt-2">
              Write, manage and publish your blog articles.
            </p>
          </div>

          <Link
            href="/admin/blogs"
            className="px-5 py-3 bg-white border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100"
          >
            ← Back to Blogs
          </Link>

        </div>

        <div className="space-y-7">

          {/* 1. BLOG INFORMATION */}

          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

            <h2 className="text-xl font-bold text-slate-900 mb-6">
              1. Blog Information
            </h2>

            <div className="space-y-5">

              {/* BLOG TITLE */}

              <div>
                <label className={labelClass}>
                  Blog Title *
                </label>

                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Enter your blog title"
                  className={inputClass}
                />
              </div>

              {/* URL SLUG */}

              <div>
                <label className={labelClass}>
                  URL Slug *
                </label>

                <input
                  type="text"
                  name="slug"
                  value={form.slug}
                  onChange={handleChange}
                  placeholder="your-blog-url"
                  className={inputClass}
                />

                <p className="text-sm text-slate-500 mt-2">
                  URL: /blog/{form.slug || "your-blog-url"}
                </p>
              </div>

              {/* EXCERPT */}

              <div>
                <label className={labelClass}>
                  Short Description / Excerpt *
                </label>

                <textarea
                  name="excerpt"
                  value={form.excerpt}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Write a short introduction..."
                  className={`${inputClass} resize-y`}
                />
              </div>

              {/* CATEGORY AND TAGS */}

              <div className="grid md:grid-cols-2 gap-5">

                <div>
                  <label className={labelClass}>
                    Category
                  </label>

                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="Technology">
                      Technology
                    </option>

                    <option value="Artificial Intelligence">
                      Artificial Intelligence
                    </option>

                    <option value="Web Development">
                      Web Development
                    </option>

                    <option value="Digital Marketing">
                      Digital Marketing
                    </option>

                    <option value="Graphic Design">
                      Graphic Design
                    </option>

                    <option value="Education">
                      Education
                    </option>

                    <option value="Creative Ideas">
                      Creative Ideas
                    </option>

                    <option value="Canva Tutorials">
                      Canva Tutorials
                    </option>

                    <option value="Business">
                      Business
                    </option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>
                    Tags
                  </label>

                  <input
                    type="text"
                    name="tags"
                    value={form.tags}
                    onChange={handleChange}
                    placeholder="AI, Technology, Students"
                    className={inputClass}
                  />

                  <p className="text-xs text-slate-500 mt-2">
                    Separate tags using commas.
                  </p>
                </div>

              </div>

            </div>

          </section>

          {/* 2. FEATURED IMAGE */}

          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

            <h2 className="text-xl font-bold text-slate-900 mb-5">
              2. Featured Image
            </h2>

            <label className={labelClass}>
              Upload Blog Thumbnail *
            </label>

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageUpload}
              disabled={uploading}
              className="w-full border border-dashed border-slate-400 rounded-xl p-5 bg-slate-50 text-slate-700 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-white file:font-semibold hover:file:bg-blue-700"
            />

            <p className="text-xs text-slate-500 mt-2">
              Supported formats: JPG, PNG, WEBP. Maximum size: 5MB.
            </p>

            {uploading && (
              <p className="text-blue-600 mt-4 font-medium">
                Uploading image to Cloudinary...
              </p>
            )}

            {form.featuredImage && (
              <div className="mt-5 max-w-xl">

                <img
                  src={form.featuredImage}
                  alt="Featured blog preview"
                  className="w-full h-64 object-cover rounded-xl border border-slate-200"
                />

                <button
                  type="button"
                  onClick={removeImage}
                  className="mt-3 text-red-600 font-semibold text-sm hover:text-red-800"
                >
                  Remove Image
                </button>

              </div>
            )}

          </section>

          {/* 3. BLOG CONTENT */}

          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

            <div className="mb-5">
              <h2 className="text-xl font-bold text-slate-900">
                3. Blog Content
              </h2>

              <p className="text-sm text-slate-500 mt-2">
                Write your article using the rich text editor.
                You can insert multiple images through Cloudinary
                using the editor toolbar.
              </p>
            </div>

            <BlogEditor
              content={form.content}
              onChange={(content: string) =>
                setForm((prev) => ({
                  ...prev,
                  content,
                }))
              }
            />

          </section>

          {/* 4. SEO SETTINGS */}

          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

            <h2 className="text-xl font-bold text-slate-900 mb-5">
              4. SEO Settings
            </h2>

            <div className="space-y-5">

              <div>
                <label className={labelClass}>
                  SEO Meta Title
                </label>

                <input
                  type="text"
                  name="metaTitle"
                  value={form.metaTitle}
                  onChange={handleChange}
                  placeholder="Enter SEO title"
                  className={inputClass}
                />

                <p className="text-xs text-slate-500 mt-2">
                  Recommended: around 50–60 characters.
                </p>
              </div>

              <div>
                <label className={labelClass}>
                  SEO Meta Description
                </label>

                <textarea
                  name="metaDescription"
                  value={form.metaDescription}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Write your SEO description..."
                  className={`${inputClass} resize-y`}
                />

                <p className="text-xs text-slate-500 mt-2">
                  Recommended: around 150–160 characters.
                </p>
              </div>

              <label className="flex items-center gap-3 cursor-pointer text-slate-700">

                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      featured: e.target.checked,
                    }))
                  }
                  className="w-4 h-4 accent-blue-600"
                />

                <span className="font-medium text-sm">
                  Mark this as a Featured Blog
                </span>

              </label>

            </div>

          </section>

          {/* STATUS MESSAGE */}

          {message && (
            <div
              role="status"
              className={`p-4 rounded-lg border ${
                messageType === "success"
                  ? "bg-green-50 text-green-700 border-green-200"
                  : "bg-red-50 text-red-700 border-red-200"
              }`}
            >
              {message}
            </div>
          )}

          {/* ACTION BUTTONS */}

          <div className="flex flex-wrap justify-end gap-4 pb-10">

            {/* PREVIEW */}

            <button
              type="button"
              disabled={saving || uploading}
              onClick={() => setPreviewOpen(true)}
              className="px-6 py-3 rounded-lg border border-blue-600 bg-white text-blue-600 font-semibold hover:bg-blue-50 disabled:opacity-50"
            >
              Preview Blog
            </button>

            {/* SAVE DRAFT */}

            <button
              type="button"
              disabled={saving || uploading}
              onClick={() => handleSubmit("draft")}
              className="px-6 py-3 rounded-lg border border-slate-300 bg-white text-slate-700 font-semibold hover:bg-slate-100 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save as Draft"}
            </button>

            {/* PUBLISH */}

            <button
              type="button"
              disabled={saving || uploading}
              onClick={() => handleSubmit("published")}
              className="px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50"
            >
              {saving ? "Processing..." : "Publish Blog"}
            </button>

          </div>

        </div>

      </div>

      {/* =====================================
          BLOG PREVIEW MODAL
      ===================================== */}

      {previewOpen && (

        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-black/70 p-3 sm:p-6"
          onClick={() => setPreviewOpen(false)}
        >

          <div
            className="mx-auto my-5 max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* PREVIEW HEADER */}

            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white p-5">

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  MAYI'S CREATIVE HUB
                </p>

                <h2 className="mt-1 text-xl font-bold text-slate-900">
                  Blog Preview
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="rounded-lg bg-slate-100 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-200"
              >
                ✕ Close
              </button>

            </div>

            {/* PREVIEW ARTICLE */}

            <article className="mx-auto max-w-4xl p-5 sm:p-10">

              {/* CATEGORY */}

              <p className="mb-4 text-sm font-bold uppercase tracking-wider text-blue-600">
                {form.category}
              </p>

              {/* TITLE */}

              <h1 className="mb-5 text-3xl font-bold leading-tight text-slate-900 sm:text-5xl">
                {form.title || "Your Blog Title"}
              </h1>

              {/* EXCERPT */}

              <p className="mb-8 text-lg leading-relaxed text-slate-600">
                {form.excerpt || "Your blog introduction will appear here."}
              </p>

              {/* FEATURED IMAGE */}

              {form.featuredImage ? (
                <img
                  src={form.featuredImage}
                  alt={form.title || "Featured blog image"}
                  className="mb-10 max-h-[550px] w-full rounded-2xl object-cover"
                />
              ) : (
                <div className="mb-10 flex h-64 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                  Featured image preview
                </div>
              )}

              {/* ARTICLE CONTENT */}

              <div
                className="prose prose-lg max-w-none break-words text-slate-800
                prose-headings:font-bold
                prose-headings:text-slate-900
                prose-p:leading-8
                prose-img:my-8
                prose-img:h-auto
                prose-img:max-w-full
                prose-img:rounded-xl
                prose-a:text-blue-600
                prose-blockquote:border-blue-500
                prose-li:my-1"
                dangerouslySetInnerHTML={{
                  __html: previewContent(),
                }}
              />

              {/* TAGS */}

              {form.tags.trim() && (
                <div className="mt-12 border-t border-slate-200 pt-7">

                  <h3 className="mb-4 font-bold text-slate-900">
                    Related Tags
                  </h3>

                  <div className="flex flex-wrap gap-2">

                    {form.tags
                      .split(",")
                      .map((tag) => tag.trim())
                      .filter(Boolean)
                      .map((tag, index) => (
                        <span
                          key={`${tag}-${index}`}
                          className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
                        >
                          #{tag}
                        </span>
                      ))}

                  </div>

                </div>
              )}

              {/* SEO INFORMATION */}

              <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-5">

                <h3 className="mb-3 font-bold text-slate-900">
                  SEO Preview
                </h3>

                <p className="font-semibold text-blue-700">
                  {form.metaTitle || form.title || "SEO Title"}
                </p>

                <p className="mt-2 text-sm text-slate-600">
                  {form.metaDescription || form.excerpt || "SEO description"}
                </p>

                <p className="mt-2 text-xs text-slate-400">
                  /blog/{form.slug || "your-blog-url"}
                </p>

              </div>

            </article>

            {/* PREVIEW FOOTER */}

            <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 bg-white p-5">

              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Continue Editing
              </button>

              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Done
              </button>

            </div>

          </div>

        </div>

      )}

    </main>
  );
}

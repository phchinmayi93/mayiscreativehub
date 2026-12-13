
"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";

interface Blog {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  featuredImage: string;
  category: string;
  status: "draft" | "published";
  createdAt: string;
}

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [notification, setNotification] = useState("");

  // Fetch blogs
  const fetchBlogs = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/blogs", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load blogs");
      }

      setBlogs(data.blogs || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  // Dashboard statistics
  const published = blogs.filter(
    (blog) => blog.status === "published"
  ).length;

  const drafts = blogs.filter(
    (blog) => blog.status === "draft"
  ).length;

  // Delete blog
  async function deleteBlog(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this blog? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setNotification("");

      const response = await fetch(`/api/blogs/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete blog");
      }

      setBlogs((previous) =>
        previous.filter((blog) => blog._id !== id)
      );

      setNotification("Blog deleted successfully!");

    } catch (err) {
      setNotification(
        err instanceof Error
          ? err.message
          : "Failed to delete blog"
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 text-slate-900 md:px-10">

      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-5">

          <div>
            <p className="font-semibold tracking-wide text-blue-600">
              MAYI'S CREATIVE HUB
            </p>

            <h1 className="mt-2 text-3xl font-bold md:text-4xl">
              Blog Management
            </h1>

            <p className="mt-3 text-slate-500">
              Manage your articles, drafts and published blogs.
            </p>
          </div>

          <Link
            href="/admin/blogs/create"
            className="rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            + Create New Blog
          </Link>

        </div>

        {/* Notification */}
        {notification && (
          <div
            role="status"
            className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4 text-blue-700"
          >
            {notification}
            <button
              onClick={() => setNotification("")}
              className="float-right font-bold"
              aria-label="Dismiss notification"
            >
              ×
            </button>
          </div>
        )}

        {/* Statistics */}
        <div className="mb-10 grid gap-6 md:grid-cols-3">

          {[
            {
              label: "Total Blogs",
              value: blogs.length,
              icon: "📝",
            },
            {
              label: "Published",
              value: published,
              icon: "🌐",
            },
            {
              label: "Drafts",
              value: drafts,
              icon: "📄",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-lg text-slate-500">
                  {item.label}
                </p>
                <span className="text-2xl">{item.icon}</span>
              </div>

              <p className="mt-4 text-4xl font-bold text-slate-900">
                {item.value}
              </p>
            </div>
          ))}

        </div>

        {/* Blog Table */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

            <div>
              <h2 className="text-2xl font-bold">
                Your Blog Articles
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                View, edit and manage your blog posts.
              </p>
            </div>

            <button
              onClick={fetchBlogs}
              disabled={loading}
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium transition hover:bg-slate-100 disabled:opacity-50"
            >
              {loading ? "Refreshing..." : "↻ Refresh"}
            </button>

          </div>

          {/* Loading */}
          {loading ? (
            <div className="py-16 text-center">
              <p className="text-slate-500">
                Loading your blogs...
              </p>
            </div>

          ) : error ? (

            <div className="py-12 text-center">
              <p className="mb-4 text-red-600">{error}</p>

              <button
                onClick={fetchBlogs}
                className="rounded-lg bg-blue-600 px-6 py-3 text-white"
              >
                Try Again
              </button>
            </div>

          ) : blogs.length === 0 ? (

            <div className="py-16 text-center">

              <div className="mb-4 text-5xl">📝</div>

              <h3 className="text-xl font-bold">
                No blogs found
              </h3>

              <p className="mt-3 text-slate-500">
                Create your first blog to get started.
              </p>

              <Link
                href="/admin/blogs/create"
                className="mt-6 inline-block rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Create Your First Blog
              </Link>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[850px] text-left">

                <thead>
                  <tr className="border-b bg-slate-50 text-sm text-slate-500">

                    <th className="p-4">Image</th>
                    <th className="p-4">Blog Title</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Actions</th>

                  </tr>
                </thead>

                <tbody>

                  {blogs.map((blog) => (

                    <tr
                      key={blog._id}
                      className="border-b transition hover:bg-slate-50"
                    >

                      {/* Image */}
                      <td className="p-4">

                        {blog.featuredImage ? (
                          <img
                            src={blog.featuredImage}
                            alt={blog.title}
                            className="h-16 w-24 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="flex h-16 w-24 items-center justify-center rounded-lg bg-slate-100 text-xs text-slate-400">
                            No Image
                          </div>
                        )}

                      </td>

                      {/* Title */}
                      <td className="max-w-xs p-4">

                        <p className="font-semibold text-slate-900">
                          {blog.title}
                        </p>

                        <p className="mt-1 truncate text-xs text-slate-400">
                          /blog/{blog.slug}
                        </p>

                      </td>

                      {/* Category */}
                      <td className="p-4 text-slate-600">
                        {blog.category}
                      </td>

                      {/* Status */}
                      <td className="p-4">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            blog.status === "published"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {blog.status}
                        </span>

                      </td>

                      {/* Date */}
                      <td className="whitespace-nowrap p-4 text-sm text-slate-500">
                        {new Date(blog.createdAt).toLocaleDateString("en-IN")}
                      </td>

                      {/* Actions */}
                      <td className="p-4">

                        <div className="flex items-center gap-4">

                          <Link
                            href={`/admin/blogs/edit/${blog._id}`}
                            className="font-medium text-blue-600 hover:underline"
                          >
                            Edit
                          </Link>

                          <button
                            onClick={() => deleteBlog(blog._id)}
                            disabled={deletingId !== null}
                            className="font-medium text-red-600 hover:underline disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {deletingId === blog._id
                              ? "Deleting..."
                              : "Delete"}
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </div>

    </main>
  );
}

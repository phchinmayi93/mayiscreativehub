"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type ProductForm = {
  name: string;
  description: string;
  shortDescription: string;
  category: string;
  price: string;
  compareAtPrice: string;
  previewImage: string;
  status: string;
  featured: boolean;
};

const initialForm: ProductForm = {
  name: "",
  description: "",
  shortDescription: "",
  category: "ebooks",
  price: "",
  compareAtPrice: "",
  previewImage: "",
  status: "draft",
  featured: false,
};

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await fetch(`/api/admin/products/${id}`);
        const data = await response.json();

        if (!response.ok) {
          setMessage(data.message || "Unable to load product.");
          return;
        }

        const product = data.product;

        setForm({
          name: product.name || "",
          description: product.description || "",
          shortDescription: product.shortDescription || "",
          category: product.category || "ebooks",
          price: String(product.price ?? ""),
          compareAtPrice:
            product.compareAtPrice == null
              ? ""
              : String(product.compareAtPrice),
          previewImage: product.previewImage || "",
          status: product.status || "draft",
          featured: Boolean(product.featured),
        });
      } catch {
        setMessage("Unable to connect to the server.");
      } finally {
        setLoading(false);
      }
    }

    if (id) loadProduct();
  }, [id]);

  function updateField(field: keyof ProductForm, value: string | boolean) {
    setForm((previous) => ({ ...previous, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch(`/api/admin/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          compareAtPrice: form.compareAtPrice
            ? Number(form.compareAtPrice)
            : undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Unable to update product.");
        return;
      }

      router.push("/admin/products");
      router.refresh();
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#080E1C] p-10 text-white">
        Loading product...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080E1C] p-6 text-white md:p-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold">Edit Product</h1>
        <p className="mt-2 text-gray-400">
          Update your digital product details.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6 rounded-2xl border border-white/10 bg-[#171B2B] p-6 md:p-8"
        >
          <div>
            <label className="mb-2 block text-sm">Product Name</label>
            <input
              required
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#080E1C] p-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Short Description</label>
            <input
              value={form.shortDescription}
              onChange={(e) => updateField("shortDescription", e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#080E1C] p-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Full Description</label>
            <textarea
              required
              rows={5}
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#080E1C] p-3"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm">Category</label>
              <select
                value={form.category}
                onChange={(e) => updateField("category", e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#080E1C] p-3"
              >
                <option value="ebooks">eBooks</option>
                <option value="canva-templates">Canva Templates</option>
                <option value="digital-planners">Digital Planners</option>
                <option value="learning-resources">Learning Resources</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm">Status</label>
              <select
                value={form.status}
                onChange={(e) => updateField("status", e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#080E1C] p-3"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm">Price (₹)</label>
              <input
                required
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(e) => updateField("price", e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#080E1C] p-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm">Compare-at Price (₹)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.compareAtPrice}
                onChange={(e) => updateField("compareAtPrice", e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#080E1C] p-3"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm">Preview Image URL</label>
            <input
              required
              type="url"
              value={form.previewImage}
              onChange={(e) => updateField("previewImage", e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#080E1C] p-3"
            />
          </div>

          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => updateField("featured", e.target.checked)}
            />
            Featured Product
          </label>

          {message && (
            <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
              {message}
            </p>
          )}

          <div className="flex flex-wrap gap-4">
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-[#1746D1] px-7 py-3 font-semibold hover:bg-[#3975FF] disabled:opacity-50"
            >
              {saving ? "Updating..." : "Update Product"}
            </button>

            <button
              type="button"
              onClick={() => router.push("/admin/products")}
              className="rounded-lg border border-white/20 px-7 py-3"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

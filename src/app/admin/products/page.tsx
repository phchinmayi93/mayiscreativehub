"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

type Product = {
  _id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  status: string;
  featured: boolean;
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const loadProducts = useCallback(async () => {
    setLoading(true);

    try {
      const response = await fetch("/api/admin/products");
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Unable to load products.");
        return;
      }

      setProducts(data.products || []);
      setMessage("");
    } catch {
      setMessage("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  async function deleteProduct(id: string) {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/products/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Unable to delete product.");
        return;
      }

      await loadProducts();
    } catch {
      setMessage("Unable to delete product.");
    }
  }

  return (
    <main className="min-h-screen bg-[#080E1C] p-6 text-white md:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Products Management</h1>
            <p className="mt-2 text-gray-400">
              Manage your digital products and store listings.
            </p>
          </div>

          <Link
            href="/admin/products/create"
            className="rounded-lg bg-[#1746D1] px-6 py-3 font-semibold hover:bg-[#3975FF]"
          >
            + Add New Product
          </Link>
        </div>

        <div className="mt-8 rounded-xl border border-white/10 bg-[#171B2B] p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              All Products ({products.length})
            </h2>

            <button
              onClick={loadProducts}
              className="rounded-lg border border-white/20 px-4 py-2 text-sm hover:bg-white/10"
            >
              Refresh
            </button>
          </div>

          {message && (
            <p className="mb-5 rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
              {message}
            </p>
          )}

          {loading ? (
            <p className="py-10 text-center text-gray-400">
              Loading products...
            </p>
          ) : products.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-gray-400">No products found.</p>
              <Link
                href="/admin/products/create"
                className="mt-4 inline-block text-[#35DDF5] hover:underline"
              >
                Create your first product
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-gray-400">
                    <th className="p-4">Product</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr
                      key={product._id}
                      className="border-b border-white/5 hover:bg-white/[0.03]"
                    >
                      <td className="p-4 font-medium">
                        {product.name}
                        {product.featured && (
                          <span className="ml-2 text-xs text-[#35DDF5]">
                            Featured
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-gray-400">
                        {product.category}
                      </td>
                      <td className="p-4">
                        ₹{Number(product.price).toLocaleString("en-IN")}
                      </td>
                      <td className="p-4">
                        <span className="rounded-full bg-white/10 px-3 py-1 text-xs">
                          {product.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex gap-3">
                          <Link
                            href={`/admin/products/edit/${product._id}`}
                            className="text-[#35DDF5] hover:underline"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => deleteProduct(product._id)}
                            className="text-red-400 hover:underline"
                          >
                            Delete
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

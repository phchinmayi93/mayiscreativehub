import Link from "next/link";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  await connectDB();

  const products = await Product.find({
    status: "published",
  })
    .select("-fileUrl")
    .sort({ createdAt: -1 })
    .lean();

  const categories = [
    { label: "All Products", value: "all" },
    { label: "eBooks", value: "ebooks" },
    { label: "Canva Templates", value: "canva-templates" },
    { label: "Digital Planners", value: "digital-planners" },
    { label: "Learning Resources", value: "learning-resources" },
  ];

  return (
    <main className="min-h-screen bg-[#080E1C] px-6 py-16 text-white">
      <section className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#35DDF5]">
            Mayi&apos;s Creative Hub
          </p>

          <h1 className="text-4xl font-bold md:text-6xl">
            Explore Digital Products
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Discover creative resources, digital planners, eBooks,
            Canva templates and learning materials.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <Link
              key={category.value}
              href={
                category.value === "all"
                  ? "/products"
                  : `/products?category=${category.value}`
              }
              className="rounded-full border border-white/10 bg-[#171B2B] px-5 py-3 text-sm transition hover:border-[#35DDF5] hover:text-[#35DDF5]"
            >
              {category.label}
            </Link>
          ))}
        </div>

        {products.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#171B2B] p-12 text-center">
            <h2 className="text-2xl font-semibold">
              Products Coming Soon
            </h2>
            <p className="mt-3 text-gray-400">
              We are preparing creative digital products for you.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <article
                key={String(product._id)}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#171B2B] transition hover:-translate-y-1 hover:border-[#35DDF5]/50"
              >
                <Link href={`/products/${product.slug}`}>
                  <div className="aspect-square overflow-hidden bg-[#20283D]">
                    {product.previewImage ? (
                      <div
                        className="h-full w-full bg-contain bg-center bg-no-repeat transition duration-500 group-hover:scale-105"
                        style={{
                          backgroundImage: `url("${product.previewImage}")`,
                        }}
                        role="img"
                        aria-label={product.name}
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-gray-500">
                        No Preview Available
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <p className="text-xs uppercase tracking-wider text-[#35DDF5]">
                      {product.category.replaceAll("-", " ")}
                    </p>

                    <h2 className="mt-3 text-lg font-semibold transition group-hover:text-[#35DDF5]">
                      {product.name}
                    </h2>

                    <p className="mt-2 line-clamp-2 text-sm text-gray-400">
                      {product.shortDescription || product.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-xl font-bold text-[#35DDF5]">
                        ₹{Number(product.price).toLocaleString("en-IN")}
                      </span>

                      <span className="text-sm text-gray-300">
                        View Product →
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

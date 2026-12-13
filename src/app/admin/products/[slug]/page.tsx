
import Link from "next/link";
import { notFound } from "next/navigation";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductDetailsPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;

  await connectDB();

  const product = await Product.findOne({
    slug,
    status: "published",
  })
    .select("-fileUrl")
    .lean();

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#080E1C] px-6 py-16 text-white">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        {/* Product Preview */}
        <div
          className="min-h-[350px] rounded-2xl border border-white/10 bg-[#171B2B] bg-contain bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("${product.previewImage}")`,
          }}
          role="img"
          aria-label={product.name}
        />

        {/* Product Information */}
        <div className="flex flex-col justify-center">
          <p className="text-sm uppercase tracking-widest text-[#35DDF5]">
            {product.category.replaceAll("-", " ")}
          </p>

          <h1 className="mt-4 text-4xl font-bold">
            {product.name}
          </h1>

          <p className="mt-5 leading-7 text-gray-300">
            {product.shortDescription || product.description}
          </p>

          {/* Pricing */}
          <div className="mt-7 flex items-center gap-4">
            <span className="text-3xl font-bold text-[#35DDF5]">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </span>

            {product.compareAtPrice &&
              product.compareAtPrice > product.price && (
                <span className="text-lg text-gray-500 line-through">
                  ₹
                  {Number(product.compareAtPrice).toLocaleString(
                    "en-IN"
                  )}
                </span>
              )}
          </div>

          {/* Digital Product Information */}
          <div className="mt-8 rounded-xl border border-white/10 bg-[#171B2B] p-5">
            <p className="text-sm text-gray-300">
              Digital product. Download access will be provided
              after successful payment once checkout is configured.
            </p>
          </div>

          {/* Back Navigation */}
          <Link
            href="/products"
            className="mt-8 inline-flex w-fit rounded-lg border border-white/20 px-6 py-3 transition hover:bg-white/10"
          >
            Back to Products
          </Link>
        </div>
      </div>
    </main>
  );
}

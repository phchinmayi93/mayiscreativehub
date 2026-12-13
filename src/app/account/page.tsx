
"use client";

import Link from "next/link";
import { UserRound, ShoppingBag, ArrowLeft } from "lucide-react";

export default function AccountPage() {
  return (
    <main className="min-h-screen bg-[#080E1C] text-white px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#A9BFFF] hover:text-white mb-12"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="rounded-3xl border border-white/10 bg-[#171B2B] p-8 md:p-12">
          <div className="w-16 h-16 rounded-2xl bg-[#1746D1]/20 flex items-center justify-center mb-6">
            <UserRound size={32} className="text-[#3975FF]" />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            My Account
          </h1>

          <p className="text-gray-400 mb-8">
            Manage your profile, orders and digital purchases.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <Link
              href="/orders"
              className="rounded-xl border border-white/10 p-5 hover:border-[#3975FF] transition"
            >
              <ShoppingBag className="text-[#3975FF] mb-3" />
              <h2 className="font-semibold">My Orders</h2>
              <p className="text-sm text-gray-400 mt-2">
                View your purchases and order history.
              </p>
            </Link>

            <Link
              href="/products"
              className="rounded-xl border border-white/10 p-5 hover:border-[#3975FF] transition"
            >
              <ShoppingBag className="text-[#3975FF] mb-3" />
              <h2 className="font-semibold">Explore Products</h2>
              <p className="text-sm text-gray-400 mt-2">
                Discover digital products and resources.
              </p>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

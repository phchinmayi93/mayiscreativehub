"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch {
      setCart([]);
    }
  }, []);

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  function removeItem(index: number) {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  }

  return (
    <main className="min-h-screen bg-[#080E1C] px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold">Shopping Cart</h1>
        <p className="mt-3 text-gray-400">
          Review your digital products before checkout.
        </p>

        {cart.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-white/10 bg-[#171B2B] p-12 text-center">
            <h2 className="text-2xl font-semibold">Your cart is empty</h2>
            <p className="mt-3 text-gray-400">
              Explore our digital products and find something you love.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-block rounded-lg bg-[#1746D1] px-7 py-3 font-semibold"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              {cart.map((item, index) => (
                <div
                  key={item._id || item.id || index}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#171B2B] p-6"
                >
                  <div>
                    <h2 className="font-semibold">{item.name}</h2>
                    <p className="mt-2 text-gray-400">
                      ₹{Number(item.price).toLocaleString("en-IN")}
                    </p>
                  </div>

                  <button
                    onClick={() => removeItem(index)}
                    className="text-sm text-red-400 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="h-fit rounded-xl border border-white/10 bg-[#171B2B] p-6">
              <h2 className="text-xl font-semibold">Order Summary</h2>
              <div className="mt-6 flex justify-between">
                <span className="text-gray-400">Subtotal</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
              <div className="mt-4 flex justify-between border-t border-white/10 pt-4 font-bold">
                <span>Total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>

              <Link
                href="/checkout"
                className="mt-7 block rounded-lg bg-[#1746D1] px-5 py-3 text-center font-semibold hover:bg-[#3975FF]"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

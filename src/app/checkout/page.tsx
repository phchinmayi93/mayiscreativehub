"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const router = useRouter();

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [message, setMessage] = useState("");

  function updateField(field: string, value: string) {
    setCustomer((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage(
      "Checkout is not available yet. Payment processing has not been configured."
    );
  }

  return (
    <main className="min-h-screen bg-[#080E1C] px-6 py-16 text-white">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold">Checkout</h1>
        <p className="mt-3 text-gray-400">
          Enter your details to continue with your order.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-6 rounded-2xl border border-white/10 bg-[#171B2B] p-8"
        >
          <div>
            <label className="mb-2 block text-sm">Full Name</label>
            <input
              required
              value={customer.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#080E1C] p-3"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Email Address</label>
            <input
              required
              type="email"
              value={customer.email}
              onChange={(e) => updateField("email", e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#080E1C] p-3"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Phone Number</label>
            <input
              required
              type="tel"
              value={customer.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#080E1C] p-3"
              placeholder="Your phone number"
            />
          </div>

          <div className="rounded-lg border border-white/10 bg-[#080E1C] p-4">
            <p className="text-sm text-gray-400">
              Payment gateway setup is pending. No payment will be collected
              through this form.
            </p>
          </div>

          {message && (
            <p className="rounded-lg bg-amber-500/10 p-3 text-sm text-amber-300">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-[#1746D1] p-4 font-semibold hover:bg-[#3975FF]"
          >
            Continue
          </button>

          <button
            type="button"
            onClick={() => router.push("/cart")}
            className="w-full rounded-lg border border-white/20 p-3"
          >
            Back to Cart
          </button>
        </form>
      </div>
    </main>
  );
}

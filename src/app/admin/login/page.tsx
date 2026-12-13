"use client";

import { useState } from "react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Login failed");
        return;
      }

      window.location.href = "/admin/dashboard";
    } catch {
      alert("Unable to connect to the server.");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080E1C] px-5 text-white">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md rounded-2xl border border-white/10 bg-[#171B2B] p-8 shadow-xl"
      >
        <h1 className="text-3xl font-bold">Admin Login</h1>
        <p className="mt-2 text-sm text-gray-400">
          Mayi's Creative Hub Administration
        </p>

        <label className="mt-8 block text-sm">Email Address</label>
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="mt-2 w-full rounded-lg border border-white/10 bg-[#080E1C] p-3 outline-none focus:border-[#3975FF]"
          placeholder="Admin email"
        />

        <label className="mt-5 block text-sm">Password</label>
        <input
          type="password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 w-full rounded-lg border border-white/10 bg-[#080E1C] p-3 outline-none focus:border-[#3975FF]"
          placeholder="Enter password"
        />

        <button
          type="submit"
          className="mt-7 w-full rounded-lg bg-[#1746D1] p-3 font-semibold transition hover:bg-[#3975FF]"
        >
          Sign In
        </button>
      </form>
    </main>
  );
}

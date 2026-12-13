import { NextResponse } from "next/server";

// GET: Cart API status
export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Cart API is available.",
    storage: "client",
  });
}

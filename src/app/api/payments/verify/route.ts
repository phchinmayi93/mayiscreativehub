import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      success: false,
      message: "Payment verification is not configured yet.",
    },
    { status: 501 }
  );
}

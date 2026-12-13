import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      success: false,
      message:
        "Checkout is not configured yet. Please try again later.",
    },
    { status: 501 }
  );
}

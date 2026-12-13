import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      message: "Orders API is available.",
      orders: [],
    },
    { status: 200 }
  );
}

export async function POST() {
  return NextResponse.json(
    {
      success: false,
      message: "Order creation is not configured yet.",
    },
    { status: 501 }
  );
}

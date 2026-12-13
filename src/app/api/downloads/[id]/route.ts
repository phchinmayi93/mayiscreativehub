import { NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  request: Request,
  { params }: RouteContext
) {
  const { id } = await params;

  return NextResponse.json(
    {
      success: false,
      message: "Secure downloads are not configured yet.",
      orderId: id,
    },
    { status: 501 }
  );
}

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
      message: "Course API is not implemented yet.",
      courseId: id,
    },
    { status: 501 }
  );
}

export async function PATCH(
  request: Request,
  { params }: RouteContext
) {
  const { id } = await params;

  return NextResponse.json(
    {
      success: false,
      message: "Course updates are not implemented yet.",
      courseId: id,
    },
    { status: 501 }
  );
}

export async function DELETE(
  request: Request,
  { params }: RouteContext
) {
  const { id } = await params;

  return NextResponse.json(
    {
      success: false,
      message: "Course deletion is not implemented yet.",
      courseId: id,
    },
    { status: 501 }
  );
}

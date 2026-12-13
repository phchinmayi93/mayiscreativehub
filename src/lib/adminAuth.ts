
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function verifyAdmin(request: NextRequest) {
  const token = request.cookies.get("admin_token")?.value;

  if (!token || !process.env.JWT_SECRET) {
    return false;
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET) as {
      role?: string;
    };

    return decoded.role === "admin";
  } catch {
    return false;
  }
}

export function unauthorizedResponse() {
  return NextResponse.json(
    { success: false, message: "Admin authentication required" },
    { status: 401 }
  );
}

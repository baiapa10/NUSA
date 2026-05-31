import { NextResponse } from "next/server";
import { errorHandler } from "@/server/helpers/errorHandler";

export async function POST() {
  try {
    const response = NextResponse.json({ success: true });
    response.cookies.set({
      name: "access_token",
      value: "",
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge: 0,
    });
    return response;
  } catch (err) {
    const normalized = err instanceof Error ? err : new Error("Internal Server Error");
    const { errors, status } = errorHandler(normalized);
    return NextResponse.json({ errors }, { status });
  }
}

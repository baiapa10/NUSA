import { NextResponse } from "next/server";
import { loginSchema } from "@/validators/auth";
import { getDB } from "@/lib/mongoDb";
import { UserModel } from "@/server/models";
import { comparePassword } from "@/server/helpers/bcrypt";
import { signToken } from "@/server/helpers/jwt";
import { cookies } from "next/headers";
import { errorHandler } from "@/server/helpers/errorHandler";
import { UnauthorizedError } from "@/server/helpers/customError";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.parse(body);

    getDB();

    const user = await UserModel.findByEmail(parsed.email);
    if (!user) throw new UnauthorizedError("Invalid email or password");

    const valid = comparePassword(parsed.password, user.password);
    if (!valid) throw new UnauthorizedError("Invalid email or password");

    const token = signToken({
      id: user._id.toString(),
      email: user.email,
      role: user.role,
      businessId: user.businessId?.toString() ?? null,
    });
    const safeUser = UserModel.sanitize(user);

    const cookieStore = await cookies();
    cookieStore.set({
      name: "access_token",
      value: token,
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: process.env.NODE_ENV === "production",
    });

    return NextResponse.json({ user: safeUser });
  } catch (err) {
    const normalized = err instanceof Error ? err : new Error("Internal Server Error");
    const { errors, status } = errorHandler(normalized);
    return NextResponse.json({ errors }, { status });
  }
}

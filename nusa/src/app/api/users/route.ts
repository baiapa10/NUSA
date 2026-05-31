import { NextResponse } from "next/server";
import { userSchema } from "@/validators/user";
import { getDB } from "@/lib/mongoDb";
import { UserModel } from "@/server/models";
import { hashPassword } from "@/server/helpers/bcrypt";
import { errorHandler } from "@/server/helpers/errorHandler";
import { BadRequestError } from "@/server/helpers/customError";
import { ObjectId } from "mongodb";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = userSchema.parse(body);

    getDB();

    if (!parsed.role) {
      throw new BadRequestError("role is required");
    }

    const payload = {
      name: parsed.name,
      email: parsed.email,
      password: hashPassword(parsed.password),
      role: parsed.role,
      businessId: parsed.businessId ? new ObjectId(parsed.businessId) : undefined,
      isActive: parsed.isActive ?? true,
    };

    const created = await UserModel.create(payload);
    const safeUser = UserModel.sanitize(created);
    return NextResponse.json(safeUser, { status: 201 });
  } catch (err) {
    const normalized = err instanceof Error ? err : new Error("Internal Server Error");
    const { errors, status } = errorHandler(normalized);
    return NextResponse.json({ errors }, { status });
  }
}

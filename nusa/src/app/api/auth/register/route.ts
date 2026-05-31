import { NextResponse } from "next/server";
import { userRegisterSchema } from "@/validators/user";
import { getDB } from "@/lib/mongoDb";
import { UserModel, BusinessModel } from "@/server/models";
import { hashPassword } from "@/server/helpers/bcrypt";
import type { ObjectId } from "mongodb";
import { errorHandler } from "@/server/helpers/errorHandler";
import { CustomError } from "@/server/helpers/customError";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = userRegisterSchema.parse(body);

    getDB();

    const exists = await UserModel.findByEmail(parsed.email);
    if (exists) throw new CustomError("Email already exists", 409);

    parsed.password = hashPassword(parsed.password);

    // create user first (role forced to owner on register)
    const userPayload = {
      name: parsed.name,
      email: parsed.email,
      password: parsed.password,
      role: "owner" as const,
      isActive: parsed.isActive ?? true,
    };

    const createdUser = await UserModel.create(userPayload);

    // if owner, create business and attach, return both
    let createdBusiness: Awaited<ReturnType<typeof BusinessModel.create>> | null = null;
    if (userPayload.role === "owner") {
      try {
        const businessPayload = {
          name: parsed.businessName ?? `${parsed.name}'s Business`,
          logo: "",
          phone: parsed.businessPhone ?? "",
          address: parsed.businessAddress ?? "",
          ownerId: createdUser._id as ObjectId,
        };

        createdBusiness = await BusinessModel.create(businessPayload);
        await UserModel.setBusinessId(createdUser._id, createdBusiness._id);
      } catch (bErr) {
        // rollback user if business creation failed
        await UserModel.deleteById(createdUser._id);
        const message = bErr instanceof Error ? bErr.message : "business creation failed";
        throw new CustomError(message, 500);
      }
    }

    const safeUser = UserModel.sanitize(createdUser);
    const businessOut = createdBusiness ?? null;
    return NextResponse.json({ user: safeUser, business: businessOut }, { status: 201 });
  } catch (err) {
    const normalized = err instanceof Error ? err : new Error("Internal Server Error");
    const { errors, status } = errorHandler(normalized);
    return NextResponse.json({ errors }, { status });
  }
}

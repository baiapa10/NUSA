import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { z } from "zod";
import { getDB } from "@/lib/mongoDb";
import { BusinessModel } from "@/server/models";
import { errorHandler } from "@/server/helpers/errorHandler";
import { UnauthorizedError, BadRequestError } from "@/server/helpers/customError";
import { verifyToken } from "@/server/helpers/jwt";

type TokenPayload = {
  id: string;
  email?: string;
};

const businessCreateSchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(1),
  address: z.string().min(1),
  logo: z.string().optional(),
});

export async function GET() {
  try {
    getDB();
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;
    if (!token) throw new UnauthorizedError("Unauthorized");

    const payload = verifyToken<TokenPayload>(token);
    if (!payload?.id) throw new BadRequestError("Invalid token");

    const ownerId = new ObjectId(payload.id);
    const businesses = await BusinessModel.findByOwner(ownerId);

    return NextResponse.json({ data: businesses });
  } catch (err) {
    const normalized = err instanceof Error ? err : new Error("Internal Server Error");
    const { errors, status } = errorHandler(normalized);
    return NextResponse.json({ errors }, { status });
  }
}

export async function POST(req: Request) {
  try {
    getDB();
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;
    if (!token) throw new UnauthorizedError("Unauthorized");

    const payload = verifyToken<TokenPayload>(token);
    if (!payload?.id) throw new BadRequestError("Invalid token");

    const body = await req.json();
    const parsed = businessCreateSchema.parse(body);

    const ownerId = new ObjectId(payload.id);
    const created = await BusinessModel.create({
      name: parsed.name,
      phone: parsed.phone,
      address: parsed.address,
      logo: parsed.logo ?? "",
      ownerId,
    });

    return NextResponse.json({ data: created }, { status: 201 });
  } catch (err) {
    const normalized = err instanceof Error ? err : new Error("Internal Server Error");
    const { errors, status } = errorHandler(normalized);
    return NextResponse.json({ errors }, { status });
  }
}

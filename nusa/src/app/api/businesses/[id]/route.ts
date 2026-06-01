import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { z } from "zod";
import { getDB } from "@/lib/mongoDb";
import { BusinessModel } from "@/server/models";
import { errorHandler } from "@/server/helpers/errorHandler";
import { UnauthorizedError, BadRequestError, NotFoundError } from "@/server/helpers/customError";
import { verifyToken } from "@/server/helpers/jwt";
import type { BusinessCreateInput } from "@/server/models/business";

type TokenPayload = { id: string; email?: string };

const businessUpdateSchema = z.object({
  name: z.string().min(1).optional(),
  phone: z.string().min(1).optional(),
  address: z.string().min(1).optional(),
  logo: z.string().optional(),
});

export async function GET(_: Request, { params }: { params: { id: string } }) {
  try {
    getDB();
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;
    if (!token) throw new UnauthorizedError("Unauthorized");

    const payload = verifyToken<TokenPayload>(token);
    if (!payload?.id) throw new BadRequestError("Invalid token");

    const ownerId = new ObjectId(payload.id);
    const businessId = new ObjectId(params.id);
    const business = await BusinessModel.findByIdAndOwner(businessId, ownerId);
    if (!business) throw new NotFoundError("Business not found");

    return NextResponse.json({ data: business });
  } catch (err) {
    const normalized = err instanceof Error ? err : new Error("Internal Server Error");
    const { errors, status } = errorHandler(normalized);
    return NextResponse.json({ errors }, { status });
  }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    getDB();
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;
    if (!token) throw new UnauthorizedError("Unauthorized");

    const payload = verifyToken<TokenPayload>(token);
    if (!payload?.id) throw new BadRequestError("Invalid token");

    const body = await req.json();
    const parsed = businessUpdateSchema.parse(body);

    const ownerId = new ObjectId(payload.id);
    const businessId = new ObjectId(params.id);

    const payload: Partial<BusinessCreateInput> = parsed;
    const result = await BusinessModel.updateByIdAndOwner(businessId, ownerId, payload);
    if (!result.value) throw new NotFoundError("Business not found or not owned");

    return NextResponse.json({ data: result.value });
  } catch (err) {
    const normalized = err instanceof Error ? err : new Error("Internal Server Error");
    const { errors, status } = errorHandler(normalized);
    return NextResponse.json({ errors }, { status });
  }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  try {
    getDB();
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;
    if (!token) throw new UnauthorizedError("Unauthorized");

    const payload = verifyToken<TokenPayload>(token);
    if (!payload?.id) throw new BadRequestError("Invalid token");

    const ownerId = new ObjectId(payload.id);
    const businessId = new ObjectId(params.id);

    const ok = await BusinessModel.deleteByIdAndOwner(businessId, ownerId);
    if (!ok) throw new NotFoundError("Business not found or not owned");

    return NextResponse.json({ success: true });
  } catch (err) {
    const normalized = err instanceof Error ? err : new Error("Internal Server Error");
    const { errors, status } = errorHandler(normalized);
    return NextResponse.json({ errors }, { status });
  }
}

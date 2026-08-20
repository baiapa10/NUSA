import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";
import { BranchModel, BusinessModel } from "@/server/models";
import { errorHandler } from "@/server/helpers/errorHandler";
import { BadRequestError, UnauthorizedError } from "@/server/helpers/customError";
import { verifyToken } from "@/server/helpers/jwt";
import { branchSchema } from "@/validators/others";

type TokenPayload = {
  id: string;
  email?: string;
};

export async function GET(req: Request) {
  try {
    getDB();
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;
    if (!token) throw new UnauthorizedError("Unauthorized");

    const payload = verifyToken<TokenPayload>(token);
    if (!payload?.id) throw new BadRequestError("Invalid token");

    const selectedBusinessId = cookieStore.get("business_id")?.value;
    if (!selectedBusinessId) throw new BadRequestError("No selected business");

    const businessId = new ObjectId(selectedBusinessId);
    // ensure business exists and belongs to owner (owner check optional)
    const branches = await BranchModel.getCollection().find({ businessId }).toArray();

    return NextResponse.json({ success: true, data: branches.map((b) => ({
      _id: b._id?.toString(),
      name: b.name,
      address: b.address,
      phone: b.phone,
      isActive: b.isActive ?? true,
    })) });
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
    const selectedBusinessId = cookieStore.get("business_id")?.value;
    if (!selectedBusinessId) throw new BadRequestError("No selected business");

    // validate input
    const parsed = branchSchema.parse({ ...body, businessId: selectedBusinessId });

    // ensure business owned by user
    const business = await BusinessModel.findByIdAndOwner(new ObjectId(selectedBusinessId), new ObjectId(payload.id));
    if (!business) throw new BadRequestError("Business not found or not owned");

    const created = await BranchModel.create({
      businessId: new ObjectId(selectedBusinessId),
      name: parsed.name,
      address: parsed.address,
      phone: parsed.phone,
      isActive: parsed.isActive,
    });

    const response = NextResponse.json({ success: true, data: { ...created, _id: created._id?.toString() } }, { status: 201 });
    // auto-select new branch
    response.cookies.set({
      name: "branch_id",
      value: created._id?.toString() ?? "",
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: process.env.NODE_ENV === "production",
    });

    return response;
  } catch (err) {
    const normalized = err instanceof Error ? err : new Error("Internal Server Error");
    const { errors, status } = errorHandler(normalized);
    return NextResponse.json({ errors }, { status });
  }
}

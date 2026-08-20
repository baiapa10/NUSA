import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";
import { BranchModel, BusinessModel } from "@/server/models";
import { errorHandler } from "@/server/helpers/errorHandler";
import { BadRequestError, UnauthorizedError } from "@/server/helpers/customError";
import { verifyToken } from "@/server/helpers/jwt";
import { branchSchema } from "@/validators/others";

type TokenPayload = { id: string; email?: string };

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    getDB();
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;
    if (!token) throw new UnauthorizedError("Unauthorized");

    const payload = verifyToken<TokenPayload>(token);
    if (!payload?.id) throw new BadRequestError("Invalid token");

    const id = params.id;
    const body = await req.json();

    // validate
    const parsed = branchSchema.parse({ ...body });

    const branchId = new ObjectId(id);
    const branch = await BranchModel.findById(branchId);
    if (!branch) throw new BadRequestError("Branch not found");

    // ensure owner of business
    const business = await BusinessModel.findByIdAndOwner(branch.businessId, new ObjectId(payload.id));
    if (!business) throw new BadRequestError("Not authorized");

    const result = await BranchModel.getCollection().updateOne({ _id: branchId }, { $set: { name: parsed.name, address: parsed.address, phone: parsed.phone, isActive: parsed.isActive } });

    return NextResponse.json({ success: true, data: { modified: result.modifiedCount } });
  } catch (err) {
    const normalized = err instanceof Error ? err : new Error("Internal Server Error");
    const { errors, status } = errorHandler(normalized);
    return NextResponse.json({ errors }, { status });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    getDB();
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;
    if (!token) throw new UnauthorizedError("Unauthorized");

    const payload = verifyToken<TokenPayload>(token);
    if (!payload?.id) throw new BadRequestError("Invalid token");

    const id = params.id;
    const branchId = new ObjectId(id);
    const branch = await BranchModel.findById(branchId);
    if (!branch) throw new BadRequestError("Branch not found");

    const business = await BusinessModel.findByIdAndOwner(branch.businessId, new ObjectId(payload.id));
    if (!business) throw new BadRequestError("Not authorized");

    const result = await BranchModel.getCollection().deleteOne({ _id: branchId });

    const response = NextResponse.json({ success: true, data: { deleted: result.deletedCount } });
    // if deleted branch was selected, clear cookie
    const selectedBranch = cookieStore.get("branch_id")?.value;
    if (selectedBranch && selectedBranch === id) {
      response.cookies.set({ name: "branch_id", value: "", httpOnly: true, sameSite: "lax", path: "/", secure: process.env.NODE_ENV === "production", maxAge: 0 });
    }

    return response;
  } catch (err) {
    const normalized = err instanceof Error ? err : new Error("Internal Server Error");
    const { errors, status } = errorHandler(normalized);
    return NextResponse.json({ errors }, { status });
  }
}

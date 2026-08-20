import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";
import { StockMovementModel, BranchModel } from "@/server/models";
import { errorHandler } from "@/server/helpers/errorHandler";
import { BadRequestError, UnauthorizedError } from "@/server/helpers/customError";
import { verifyToken } from "@/server/helpers/jwt";
import { stockMovementSchema } from "@/validators/others";

type TokenPayload = { id: string; email?: string };

export async function GET(req: Request) {
  try {
    getDB();
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;
    if (!token) throw new UnauthorizedError("Unauthorized");

    verifyToken<TokenPayload>(token);

    const branchId = cookieStore.get("branch_id")?.value;
    if (!branchId) throw new BadRequestError("No selected branch");

    const docs = await StockMovementModel.getCollection().find({ branchId: new ObjectId(branchId) }).sort({ createdAt: -1 }).limit(200).toArray();
    return NextResponse.json({ success: true, data: docs.map((d) => ({ ...d, _id: d._id?.toString() })) });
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

    const branchId = cookieStore.get("branch_id")?.value;
    if (!branchId) throw new BadRequestError("No selected branch");

    const body = await req.json();
    body.branchId = branchId;

    const parsed = stockMovementSchema.parse({ ...body });

    const branch = await BranchModel.findById(new ObjectId(branchId));
    if (!branch) throw new BadRequestError("Branch not found");

    const created = await StockMovementModel.create({ ...parsed, branchId: new ObjectId(branchId), createdBy: new ObjectId(payload.id) } as any);

    return NextResponse.json({ success: true, data: { ...created, _id: created._id?.toString() } }, { status: 201 });
  } catch (err) {
    const normalized = err instanceof Error ? err : new Error("Internal Server Error");
    const { errors, status } = errorHandler(normalized);
    return NextResponse.json({ errors }, { status });
  }
}

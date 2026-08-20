import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";
import { ExpenseTransactionModel, BranchModel } from "@/server/models";
import { errorHandler } from "@/server/helpers/errorHandler";
import { BadRequestError, UnauthorizedError } from "@/server/helpers/customError";
import { verifyToken } from "@/server/helpers/jwt";
import { expenseTransaction } from "@/validators/transaction";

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

    const docs = await ExpenseTransactionModel.getCollection().find({ branchId: new ObjectId(branchId) }).toArray();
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
    body.createdBy = payload.id;

    const parsed = expenseTransaction.parse({ ...body });

    const branch = await BranchModel.findById(new ObjectId(branchId));
    if (!branch) throw new BadRequestError("Branch not found");

    const created = await ExpenseTransactionModel.create({ ...parsed, branchId: new ObjectId(branchId), createdBy: new ObjectId(payload.id) } as any);

    return NextResponse.json({ success: true, data: { ...created, _id: created._id?.toString() } }, { status: 201 });
  } catch (err) {
    const normalized = err instanceof Error ? err : new Error("Internal Server Error");
    const { errors, status } = errorHandler(normalized);
    return NextResponse.json({ errors }, { status });
  }
}

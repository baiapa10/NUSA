import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";
import { BranchModel, BusinessModel } from "@/server/models";
import { errorHandler } from "@/server/helpers/errorHandler";
import { BadRequestError, UnauthorizedError } from "@/server/helpers/customError";
import { verifyToken } from "@/server/helpers/jwt";

type TokenPayload = {
  id: string;
  email?: string;
};

type Body = { branchId?: string };

export async function POST(req: Request) {
  try {
    getDB();
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;
    if (!token) throw new UnauthorizedError("Unauthorized");

    const payload = verifyToken<TokenPayload>(token);
    if (!payload?.id) throw new BadRequestError("Invalid token");

    const body = (await req.json()) as Body;
    if (!body.branchId) throw new BadRequestError("branchId is required");

    const branchId = new ObjectId(body.branchId);
    const branch = await BranchModel.findById(branchId);
    if (!branch) throw new BadRequestError("Branch not found");

    const response = NextResponse.json({ success: true, data: { branchId: branchId.toString() } });
    response.cookies.set({
      name: "branch_id",
      value: branchId.toString(),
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

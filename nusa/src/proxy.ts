import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/server/helpers/jwt";

type AuthPayload = {
	id: string;
	email?: string;
	role?: string;
	businessId?: string | null;
};

const publicPaths = ["/login", "/register", "/logout", "/api", "/_next", "/favicon.ico"];

export default function proxy(request: NextRequest) {
	const { pathname } = request.nextUrl;
	const isPublic = publicPaths.some((path) => pathname.startsWith(path));

	if (isPublic) {
		return NextResponse.next();
	}

	const token = request.cookies.get("access_token")?.value;
	if (!token) {
		return NextResponse.redirect(new URL("/login", request.url));
	}

	let payload: AuthPayload | null = null;
	try {
		payload = verifyToken<AuthPayload>(token);
	} catch {
		return NextResponse.redirect(new URL("/login", request.url));
	}

	const selectedBusinessId = request.cookies.get("business_id")?.value;
	const isSelectBusinessPage = pathname.startsWith("/select-business");
	const isSelectBranchPage = pathname.startsWith("/select-branch");
	const isDashboardRoute = pathname.startsWith("/dashboard");
	const isOwner = payload?.role === "owner";

	if (!selectedBusinessId && !isSelectBusinessPage) {
		if (isOwner) {
			return NextResponse.redirect(new URL("/select-business", request.url));
		}

		if (payload?.businessId) {
			return NextResponse.redirect(new URL(`/dashboard/${payload.businessId}`, request.url));
		}

		return NextResponse.redirect(new URL("/login", request.url));
	}
	if ((isSelectBusinessPage || isSelectBranchPage) && !isOwner) {
		if (selectedBusinessId) {
			return NextResponse.redirect(new URL(`/dashboard/${selectedBusinessId}`, request.url));
		}
		if (payload?.businessId) {
			return NextResponse.redirect(new URL(`/dashboard/${payload.businessId}`, request.url));
		}
		return NextResponse.redirect(new URL("/login", request.url));
	}

	if (selectedBusinessId && pathname === "/") {
		return NextResponse.redirect(new URL(`/dashboard/${selectedBusinessId}`, request.url));
	}

	if (isDashboardRoute && selectedBusinessId) {
		const requestedBusinessId = pathname.split("/")[2];
		if (requestedBusinessId && requestedBusinessId !== selectedBusinessId) {
			return NextResponse.redirect(new URL(`/dashboard/${selectedBusinessId}`, request.url));
		}
	}

	return NextResponse.next();
}

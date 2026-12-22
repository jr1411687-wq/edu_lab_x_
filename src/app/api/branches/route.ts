import { NextRequest, NextResponse } from "next/server";
import { listBranches } from "@/server/services/labService";
import type { ApiResponse } from "@/types/api";
import type { Branch } from "@/types/lab";

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug");
  const branches = listBranches(slug);

  const body: ApiResponse<Branch[]> = {
    ok: true,
    data: branches,
    meta: { count: branches.length },
  };

  return NextResponse.json(body);
}

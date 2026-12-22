import { NextRequest, NextResponse } from "next/server";
import { listLabs } from "@/server/services/labService";
import type { ApiResponse } from "@/types/api";
import type { LabWithBranch } from "@/types/lab";

export async function GET(request: NextRequest) {
  const branch = request.nextUrl.searchParams.get("branch");
  const query = request.nextUrl.searchParams.get("q");
  const labs = listLabs({ branch, query });

  const body: ApiResponse<LabWithBranch[]> = {
    ok: true,
    data: labs,
    meta: { count: labs.length },
  };

  return NextResponse.json(body);
}
